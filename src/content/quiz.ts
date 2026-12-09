// Knowledge check at the end of each module (modules 1-6; the welcome module has none).
// Every answer is taken from the step scripts in lessons.ts (`source` = the step it comes from).
export interface QuizQuestion {
  source: string; // step id, e.g. "4.1"
  he: { q: string; options: string[]; explain: string };
  en: { q: string; options: string[]; explain: string };
  answer: number; // index of the correct option (same order in he and en)
}

export const quiz: Record<string, QuizQuestion[]> = {
  "1": [
    {
      source: "1.4",
      he: { q: "מה אי אפשר לעשות מהמסך המרכזי של הוועדות?", options: ["לפתוח ועדה חדשה", "לחפש ועדה לפי שם", "להוציא את הרשימה לאקסל"], explain: "מהמסך המרכזי רק צופים בוועדות שנפתחו. אי אפשר לפתוח בו ועדה חדשה." },
      en: { q: "What can't you do from the central committees screen?", options: ["Open a new committee", "Search a committee by name", "Export the list to Excel"], explain: "From the central screen you only view committees that were opened; you cannot open a new one." },
      answer: 0,
    },
    {
      source: "1.3",
      he: { q: "איך נכנסים לוועדה מתוך רשימת הוועדות?", options: ["לחיצה כפולה על השורה שלה", "לחיצה על \"EXCEL\"", "לחיצה על \"יומן ועדות\""], explain: "לחיצה כפולה על שורת הוועדה פותחת אותה." },
      en: { q: "How do you open a committee from the list?", options: ["Double-click its row", "Click EXCEL", "Click Committee Diary"], explain: "Double-clicking the committee's row opens it." },
      answer: 0,
    },
  ],
  "2": [
    {
      source: "2.2",
      he: { q: "מה עושים לכל ילד שמובא לדיון בלשונית \"ילדים\"?", options: ["לוחצים על \"הוסף לדיון\"", "לוחצים על \"הסר מדיון\"", "לא צריך לעשות כלום"], explain: "לכל ילד שמובא לדיון לוחצים על \"הוסף לדיון\", והשורה שלו מודגשת." },
      en: { q: "What do you do for each child brought to the discussion in the Children tab?", options: ["Click Add to Discussion", "Click Remove from Discussion", "Nothing"], explain: "For each child brought to the discussion you click Add to Discussion, and their row is highlighted." },
      answer: 0,
    },
    {
      source: "2.4",
      he: { q: "איך משנים את נתוני ההערכה שמוצגים בלשונית \"הערכה\"?", options: ["מתוך ההערכה בתיק הלקוח", "ישירות בלשונית", "דרך המסך המרכזי"], explain: "בלשונית ההערכה מוצגים הנתונים לצפייה בלבד. משנים אותם בהערכה שבתיק הלקוח." },
      en: { q: "How do you change the assessment data shown in the Assessment tab?", options: ["From the assessment in the client file", "Directly in the tab", "From the central screen"], explain: "The tab is view-only; you change the data in the assessment in the client file." },
      answer: 0,
    },
  ],
  "3": [
    {
      source: "3.2",
      he: { q: "כמה פעמים ממלאים את התפקוד ההורי?", options: ["פעם אחת לכל הילדים", "פעם לכל ילד", "פעם לכל הורה ולכל ילד"], explain: "השדות שייכים לכל הילדים, ולכן ממלאים אותם פעם אחת בלבד." },
      en: { q: "How many times do you fill in parental functioning?", options: ["Once for all the children", "Once per child", "Once per parent and child"], explain: "The fields belong to all the children, so you fill them in once." },
      answer: 0,
    },
    {
      source: "3.4",
      he: { q: "איך מגדירים לאילו ילדים מתייחסת סיבה לקיום הדיון?", options: ["לחיצה כפולה על שורת הסיבה", "כותבים את שמם בהערכה המסכמת", "בלשונית \"ילדים\""], explain: "לחיצה כפולה על שורת הסיבה מאפשרת לבחור את הילדים שאליהם היא מתייחסת." },
      en: { q: "How do you set which children a reason for the discussion refers to?", options: ["Double-click the reason row", "Write their names in the summary assessment", "In the Children tab"], explain: "Double-clicking the reason row lets you choose the children it refers to." },
      answer: 0,
    },
  ],
  "4": [
    {
      source: "4.3",
      he: { q: "מתי ממלאים את הלשונית \"חוק פעוטות בסיכון\" בשלב ההכנה?", options: ["כשהילד המובא לדיון הוא גם פעוט בסיכון", "בכל דיון", "רק בדיון חירום"], explain: "כשהילד הוא גם פעוט בסיכון, אפשר לקיים את ועדת הפעוטות כחלק מהדיון." },
      en: { q: "When do you fill in the Toddlers at Risk Law tab while preparing?", options: ["When the child is also a toddler at risk", "In every discussion", "Only in an emergency discussion"], explain: "When the child is also a toddler at risk, the toddlers committee can be held as part of the discussion." },
      answer: 0,
    },
    {
      source: "4.6",
      he: { q: "מה היתרון של רשימת \"החברים הקבועים בדיון\"?", options: ["מגדירים אותה פעם אחת ובוחרים בה בכל דיון", "היא שולחת זימונים לבני המשפחה", "היא קובעת את מועד הדיון"], explain: "מגדירים את הרשימה בפעם הראשונה, ואחר כך בוחרים בה בכל דיון חדש." },
      en: { q: "What is the advantage of the Permanent Members list?", options: ["You define it once and choose it every time", "It sends invitations to the family", "It sets the discussion date"], explain: "You define the list the first time and then choose it for every new discussion." },
      answer: 0,
    },
  ],
  "5": [
    {
      source: "5.6",
      he: { q: "מה קורה אחרי שהיו\"ר קובע תאריך למעקב אחרי תוכנית הטיפול?", options: ["התוכנית ננעלת, ולעו\"ס נשלחת משימת מעקב", "התוכנית נמחקת", "נפתחת ועדה חדשה"], explain: "התוכנית ננעלת לשינויים, ולעו\"ס נשלחת משימה עתידית לביצוע מעקב בעוד שלושה חודשים." },
      en: { q: "What happens after the chair sets the follow-up date?", options: ["The plan is locked and the social worker gets a follow-up task", "The plan is deleted", "A new committee opens"], explain: "The plan is locked against changes and the social worker gets a follow-up task in three months." },
      answer: 0,
    },
    {
      source: "5.1",
      he: { q: "מי אחראי להזנת הנתונים בשלב ניהול הדיון?", options: ["יו\"ר הוועדה", "בני המשפחה", "נציג החינוך"], explain: "הזנת הנתונים בשלב ניהול הדיון היא באחריות יו\"ר הוועדה." },
      en: { q: "Who is responsible for entering data in the Managing the Discussion stage?", options: ["The committee chair", "The family members", "The education representative"], explain: "Entering data in this stage is the committee chair's responsibility." },
      answer: 0,
    },
  ],
  "6": [
    {
      source: "6.1",
      he: { q: "מה מוסיף הכפתור \"גיליון טיפול\" בשלב המעקב?", options: ["שורה בגיליון הטיפול שמתעדת את השלב", "דאגה חדשה", "מוזמן חדש לדיון"], explain: "הכפתור מוסיף לגיליון הטיפול שורה שמתעדת את אותו שלב בתוכנית." },
      en: { q: "What does the Treatment Sheet button add in the follow-up stage?", options: ["A treatment-sheet row documenting the step", "A new concern", "A new invitee"], explain: "It adds a row to the treatment sheet documenting that step of the plan." },
      answer: 0,
    },
    {
      source: "6.3",
      he: { q: "מה קורה אחרי שהעו\"ס חותם על המעקב?", options: ["נשלחת למדר\"צ משימה לבדוק ולאשר את המעקב", "הוועדה נמחקת", "התוכנית נפתחת מחדש לעריכה"], explain: "אחרי חתימת העו\"ס המדר\"צ מקבל משימה לבדוק את המעקב ולאשר אותו." },
      en: { q: "What happens after the social worker signs the follow-up?", options: ["The supervisor gets a task to check and approve it", "The committee is deleted", "The plan reopens for editing"], explain: "After the social worker signs, the supervisor gets a task to check and approve the follow-up." },
      answer: 0,
    },
  ],
};
