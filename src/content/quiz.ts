// Knowledge check at the end of each module (modules 1-8; the welcome module has none).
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
      source: "1.1",
      he: { q: "איפה פותחים ועדה חדשה?", options: ["בתיק הלקוח, בלשונית \"ועדת תכנון טיפול\"", "במסך המרכזי של הוועדות", "ביומן הוועדות"], explain: "פותחים ועדה מתוך תיק הלקוח, בלשונית \"ועדת תכנון טיפול\"." },
      en: { q: "Where do you open a new committee?", options: ["In the client file, in the Treatment Planning tab", "In the central committees screen", "In the committee diary"], explain: "A committee is opened from the client file, in the Treatment Planning tab." },
      answer: 0,
    },
    {
      source: "1.2",
      he: { q: "מה נדרש כדי לעבור לשלב הרביעי, ניהול הדיון?", options: ["שהדוח יהיה מלא ומאושר", "שיהיה דיון חירום", "שכל הילדים יגיעו לדיון"], explain: "בין שלושת השלבים הראשונים אפשר לדלג, אבל כדי לעבור לשלב הרביעי הדוח חייב להיות מלא ומאושר." },
      en: { q: "What is needed to move to the fourth stage, managing the discussion?", options: ["The report must be complete and approved", "An emergency discussion", "All the children must attend"], explain: "You can move between the first three stages, but the fourth requires a complete, approved report." },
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
      he: { q: "כמה כוחות חובה לציין ב\"כוחות מרכזיים\"?", options: ["לפחות כוח אחד לכל אחד מהמובאים לדיון", "אין חובה לציין כוחות", "כוח אחד לכל המשפחה"], explain: "חובה לציין כוח אחד לפחות לכל אחד מהמובאים לדיון." },
      en: { q: "How many strengths must be marked under Main Strengths?", options: ["At least one for everyone brought to the discussion", "None are required", "One for the whole family"], explain: "At least one strength must be marked for everyone brought to the discussion." },
      answer: 0,
    },
  ],
  "3": [
    {
      source: "3.2",
      he: { q: "כמה פעמים ממלאים את התפקוד ההורי?", options: ["פעם אחת לכל הילדים", "פעם לכל ילד", "פעם לכל הורה ולכל ילד"], explain: "השדות ממולאים רק פעם אחת עבור כלל הילדים." },
      en: { q: "How many times do you fill in parental functioning?", options: ["Once for all the children", "Once per child", "Once per parent and child"], explain: "These fields are filled in only once for all the children." },
      answer: 0,
    },
    {
      source: "3.6",
      he: { q: "מתי אפשר להציג את הדוח להורים?", options: ["רק אחרי אישור המדר\"צ והיו\"ר", "מיד בסיום איסוף המידע", "אחרי קביעת התאריך למעקב"], explain: "רק לאחר אישור הדוח ע\"י המדר\"צ והיו\"ר ניתן להציגו להורים." },
      en: { q: "When can the report be shown to the parents?", options: ["Only after the supervisor and chair approve it", "As soon as information gathering ends", "After the follow-up date is set"], explain: "Only after the supervisor and the chair approve the report can it be shown to the parents." },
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
      he: { q: "מה היתרון של רשימת \"החברים הקבועים בדיון\"?", options: ["מגדירים אותה פעם אחת ובוחרים ממנה בכל ועדה", "היא שולחת זימונים לבני המשפחה", "היא קובעת את מועד הדיון"], explain: "מגדירים את הרשימה בפעם הראשונה, ואחר כך בוחרים ממנה בכל ועדה." },
      en: { q: "What is the advantage of the Permanent Members list?", options: ["You define it once and choose from it in every committee", "It sends invitations to the family", "It sets the discussion date"], explain: "You define the list the first time and then choose from it in every committee." },
      answer: 0,
    },
  ],
  "5": [
    {
      source: "5.5",
      he: { q: "מה קורה אחרי שהיו\"ר קובע תאריך למעקב אחרי תוכנית הטיפול?", options: ["התוכנית ננעלת, ולעו\"ס נשלחת משימת מעקב", "התוכנית נמחקת", "נפתחת ועדה חדשה"], explain: "התוכנית ננעלת לשינויים, לעו\"ס נשלחת משימה עתידית למעקב בעוד שלושה חודשים, והתוכנית משודרת למשרד." },
      en: { q: "What happens after the chair sets the follow-up date?", options: ["The plan is locked and the social worker gets a follow-up task", "The plan is deleted", "A new committee opens"], explain: "The plan is locked, the social worker gets a follow-up task in three months, and the plan is transmitted to the ministry." },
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
      he: { q: "מה מאפשר הכפתור \"גיליון טיפול\" בשלב המעקב?", options: ["לתעד מלל שנוגע למענה המבוקש", "להוסיף דאגה חדשה", "להזמין מוזמן חדש לדיון"], explain: "הכפתור מאפשר לתעד מלל שנוגע למענה המבוקש." },
      en: { q: "What does the Treatment Sheet button let you do in the follow-up stage?", options: ["Document text about the requested response", "Add a new concern", "Invite a new participant"], explain: "It lets you document text about the requested response." },
      answer: 0,
    },
    {
      source: "6.3",
      he: { q: "מה קורה אחרי שהעו\"ס חותם על המעקב?", options: ["נשלחת למדר\"צ משימה לבדוק ולאשר את המעקב", "הוועדה נמחקת", "התוכנית נפתחת מחדש לעריכה"], explain: "אחרי חתימת העו\"ס המדר\"צ מקבל משימה לבדוק את המעקב ולאשר אותו." },
      en: { q: "What happens after the social worker signs the follow-up?", options: ["The supervisor gets a task to check and approve it", "The committee is deleted", "The plan reopens for editing"], explain: "After the social worker signs, the supervisor gets a task to check and approve the follow-up." },
      answer: 0,
    },
  ],
  "7": [
    {
      source: "7.6",
      he: { q: "איזו ועדה אפשר למחוק?", options: ["רק ועדה שלא שודרה למשרד", "כל ועדה", "רק ועדה שהתקיים בה דיון"], explain: "ניתן למחוק רק ועדה שלא שודרה למשרד." },
      en: { q: "Which committee can be deleted?", options: ["Only one not transmitted to the ministry", "Any committee", "Only one where a discussion took place"], explain: "Only a committee that was not transmitted to the ministry can be deleted." },
      answer: 0,
    },
    {
      source: "7.1",
      he: { q: "מה מועתק לוועדה החדשה כשפותחים דיון חדש?", options: ["כל הדוח הסוציאלי מהוועדה הנוכחית", "רק שמות המוזמנים", "שום דבר"], explain: "לוועדה החדשה מועתק כל הדוח הסוציאלי מהוועדה הנוכחית." },
      en: { q: "What is copied to the new committee when you open a new discussion?", options: ["The whole social report of the current committee", "Only the invitees' names", "Nothing"], explain: "The whole social report of the current committee is copied to the new one." },
      answer: 0,
    },
  ],
  "8": [
    {
      source: "8.3",
      he: { q: "מה אי אפשר לעשות מהמסך המרכזי של הוועדות?", options: ["לפתוח ועדה חדשה", "לחפש ועדה", "להוציא את הרשימה לאקסל"], explain: "מהמסך המרכזי רק צופים בוועדות שנפתחו. אי אפשר לפתוח בו ועדה חדשה." },
      en: { q: "What can't you do from the central committees screen?", options: ["Open a new committee", "Search for a committee", "Export the list to Excel"], explain: "From the central screen you only view committees that were opened; you cannot open a new one." },
      answer: 0,
    },
    {
      source: "8.2",
      he: { q: "איך נכנסים לוועדה מתוך רשימת הוועדות?", options: ["לחיצה כפולה על מספר הוועדה", "לחיצה על \"EXCEL\"", "לחיצה על \"יומן ועדות\""], explain: "לחיצה כפולה על מספר הוועדה הרצויה פותחת אותה." },
      en: { q: "How do you open a committee from the list?", options: ["Double-click the committee number", "Click EXCEL", "Click Committee Diary"], explain: "Double-clicking the committee number opens it." },
      answer: 0,
    },
  ],
};
