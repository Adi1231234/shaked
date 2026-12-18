// Words that change with the day come in three sets: one for the road, one
// for race day until the finish, one for after it. This picks the set for a
// phase (state.js), so everyone on the page moves on to new words together.

const SET = { journey: 'journey', raceday: 'raceDay', running: 'raceDay', done: 'finished' };

/** The set in `sets` ({ journey, raceDay, finished }) that fits `phase`. */
export const byPhase = (phase, sets) => sets[SET[phase]];
