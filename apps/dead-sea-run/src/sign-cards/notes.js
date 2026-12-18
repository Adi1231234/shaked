// Everything the date signs say when they are tapped. Edit freely: the words
// are shown exactly as written here.
//
// A sign they have passed opens with PASSED and that week's note. A sign still
// ahead of them stays locked and only says how many days are left to it.

/** The yellow sign at the start, at the foot of Masada. */
export const START = {
  title: 'יצאתן לדרך!',
  note: 'הצעד הראשון הוא הכי אמיץ, ואתן כבר עשיתן אותו.',
};

/** The title on every week sign they have already passed. */
export const PASSED = 'עברתן את זה!';

/** One note per week sign, in order: the first is the sign a week in. */
export const WEEKS = [
  'שבוע ראשון מאחוריכן. הרגליים כבר מכירות את הדרך.',
  'שנה חדשה ואותן רצות עקשניות. ככה ממשיכים.',
  'כמעט חצי דרך. תשתו מים ותהיו גאות בעצמכן.',
  'עברתן את האמצע. מכאן זה רק יורד אל הים.',
  'שבועיים לזינוק. הגוף חזק, והלב עוד יותר.',
  'שבוע אחרון. לנוח, לאכול טוב ולחייך. אתן מוכנות.',
];

/** What a locked sign says: how long until they get there. */
export const daysLeft = (n) => (n === 1 ? 'עוד יום אחד' : `עוד ${n} ימים`);
export const LOCKED = 'השלט הזה עוד נעול. ההודעה שלו מחכה לכן כשתגיעו אליו.';
