// What Chen calls out to the two of them when she is tapped, one line after
// another: cheering them on until they finish, celebrating once they have.

const ON_THE_WAY = ['קדימה בנות!', 'אני רואה אתכן!', 'המדליות מחכות לכן!', 'עוד קצת, אלופות!'];
const FINISHED = ['הגעתן!!!', 'אלופות שלי!', 'איזו גאווה!', 'מדליסטיות!'];

let said = 0;

export function nextShout(finished) {
  const lines = finished ? FINISHED : ON_THE_WAY;
  return lines[said++ % lines.length];
}
