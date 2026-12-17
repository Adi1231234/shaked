// Everything about the race and the two runners lives here, and only here.
//
// Race date: the official site (https://deadsea.run) counts down to
// 2027-02-05, and its race-day schedule (https://deadsea.run/schedule11/)
// lists Friday 5/2 with these start times:
//   42.2 km + 50 km  06:15
//   21.1 km          06:45
//   15 km            07:15
//   10 km (A)        07:45
//   10 km (B)        09:45
// They run the half marathon, so the countdown is to 06:45.

// How each of them looks, drawn from her photo, so the photo head sits on a
// body that matches: Shaked has a long dark braid, Zohar long loose wavy hair.
const LOOKS = {
  braid: {
    skin: '#ebb995',
    hair: '#1d1718',
    hairStyle: 'braid',
    shirt: '#ffffff',
    sleeves: true,
    shorts: '#1f1f24',
    leggings: true,
  },
  wavy: {
    skin: '#f2caa8',
    hair: '#5b3926',
    hairStyle: 'long',
    shirt: '#fbf7f0',
    sleeves: false,
    shorts: '#2b2d42',
    leggings: false,
  },
};

export const config = {
  // Israel is on winter time (+02:00) for the whole journey.
  utcOffset: '+02:00',

  // Day one of the road. They start here and reach the finish on race day.
  journeyStart: '2026-12-18',

  race: {
    name: 'מירוץ ים המלח',
    date: '2027-02-05',
    time: '06:45',
    // After this hour on race day the site says they made it.
    finishBy: '12:00',
    distanceKm: 21.1,
    distance: 'חצי מרתון',
  },

  // `photo` is a tight face crop inside public/; null draws the face instead.
  // `accent` colours her name tag, photo ring, bib and neckline.
  runners: [
    { id: 'shaked', name: 'שקד', photo: 'runners/shaked.jpg', ...LOOKS.braid, shoes: '#ff5d73', accent: '#ff5d73' },
    { id: 'zohar', name: 'זוהר', photo: 'runners/zohar.jpg', ...LOOKS.wavy, shoes: '#2ec4b6', accent: '#2ec4b6' },
  ],

  from: 'עדי',
};
