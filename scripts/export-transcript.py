"""Export every script, tip, warning and quiz question to a Hebrew Word file for review.

    python scripts/export-transcript.py "<output.docx>"

Reads src/content/lessons.ts and quiz.ts through `npx tsx`. Keep the output outside the repo
if it carries review notes.
"""
import json
import subprocess
import sys
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
from docx.shared import Pt, RGBColor

root = Path(__file__).resolve().parent.parent
code = (
    "import { modules } from './src/content/lessons'; import { quiz } from './src/content/quiz';"
    "console.log(JSON.stringify({ modules, quiz }));"
)
data = json.loads(subprocess.run("npx tsx -e \"" + code + "\"", cwd=root, shell=True,
                                 capture_output=True, text=True, encoding="utf-8", check=True).stdout)

def shown(sid):
    """Step number as the site shows it (module + 1): file id 2.4 = שלב 3.4."""
    m, n = sid.split(".")
    return f"{int(m) + 1}.{n}"


doc = Document()
st = doc.styles["Normal"]
st.font.name = "Arial"
st.font.size = Pt(11)
st.element.rPr.rFonts.set(qn("w:cs"), "Arial")


def rtl(p):
    """Right-to-left paragraph, aligned to the right. No w:jc at all: Word reads jc logically
    in a bidi paragraph (jc="right" shows on the LEFT), and an RTL paragraph without jc starts
    at the right edge in Word, LibreOffice and Google Docs. w:bidi must precede the elements
    listed in `after` (schema order), or Word ignores it."""
    pPr = p._p.get_or_add_pPr()
    for old in pPr.findall(qn("w:jc")) + pPr.findall(qn("w:bidi")):
        pPr.remove(old)
    bidi = OxmlElement("w:bidi")
    after = [qn(t) for t in ("w:adjustRightInd", "w:snapToGrid", "w:spacing", "w:ind", "w:contextualSpacing",
                             "w:mirrorIndents", "w:suppressOverlap", "w:jc", "w:textDirection",
                             "w:textAlignment", "w:textboxTightWrap", "w:outlineLvl", "w:divId",
                             "w:cnfStyle", "w:rPr", "w:sectPr", "w:pPrChange")]
    nxt = next((c for c in pPr if c.tag in after), None)
    if nxt is None:
        pPr.append(bidi)
    else:
        nxt.addprevious(bidi)
    for r in p.runs:
        rPr = r._r.get_or_add_rPr()
        if rPr.find(qn("w:rtl")) is None:
            rPr.append(OxmlElement("w:rtl"))
        r.font.cs_size = r.font.size
        r.font.cs_bold = r.bold
    return p


def para(text, bold=False, color=None, size=None, style=None):
    p = doc.add_paragraph(style=style)
    r = p.add_run(text)
    r.bold = bold
    if color:
        r.font.color.rgb = RGBColor.from_string(color)
    if size:
        r.font.size = Pt(size)
    return rtl(p)


def heading(text, level):
    p = doc.add_heading(level=level)
    p.add_run(text)
    return rtl(p)


import re
course = re.search(r'course: "([^"]+)"', (root / "src/lib/i18n.ts").read_text(encoding="utf-8")).group(1)
heading(f"תמלול ההדרכה: {course}", 0)
para("כל מה שהמנחה אומר/ת בהדרכה, לפי הסדר. ליד כל שלב: הכותרת, הטקסט המוקרא, והטיפים והאזהרות שמופיעים על המסך. "
     "בסוף כל פרק: שאלות המבחן. סמנו תיקונים ישירות במסמך.", color="555555")

for m in data["modules"]:
    heading(f"פרק {int(m['id']) + 1}: {m['title']}", 1)
    if m.get("intro"):
        para("פתיחת הפרק:", bold=True)
        para(m["intro"])
    for s in m["steps"]:
        heading(f"שלב {shown(s['id'])} – {s['title']}", 2)
        para(s["script"])
        if s.get("tip"):
            para("💡 טיפ: " + s["tip"], color="1E7B34")
        if s.get("warning"):
            para("⚠️ שימו לב: " + s["warning"], color="B00020")
    qs = data["quiz"].get(m["id"], [])
    if qs:
        heading(f"מבחן – פרק {int(m['id']) + 1}", 2)
        for i, q in enumerate(qs, 1):
            para(f"{i}. {q['he']['q']}", bold=True)
            for j, o in enumerate(q["he"]["options"]):
                mark = "✔ " if j == q["answer"] else "○ "
                para(mark + o, color="1E7B34" if j == q["answer"] else None)
            para("הסבר: " + q["he"]["explain"], color="555555", size=10)

out = Path(sys.argv[1])
# Whole document right-to-left: section (page order, columns) and every style used.
sect = doc.sections[0]._sectPr
if sect.find(qn("w:bidi")) is None:
    pg = sect.find(qn("w:pgSz"))
    b = OxmlElement("w:bidi")
    (pg.addprevious(b) if pg is not None else sect.append(b))
doc.save(out)
print(out)
