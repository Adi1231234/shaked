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

// How each of them looks, so her real head sits on a body that matches:
// Zohar has a long dark braid, Shaked long loose wavy hair, Chen dark curls
// and a grey-green cardigan over a black top. Skin, hair and
// neck width are measured from her photo just above where it is cut, so the
// photo joins the drawn neck and hair without a seam.
const LOOKS = {
  braid: {
    skin: '#ae785e',
    neck: 11.7,
    hair: '#15120f',
    hairStyle: 'braid',
    shirt: '#ffffff',
    sleeves: true,
    shorts: '#1f1f24',
    leggings: true,
  },
  wavy: {
    skin: '#c8865d',
    neck: 13.7,
    hair: '#42271a',
    hairStyle: 'long',
    shirt: '#fbf7f0',
    sleeves: false,
    shorts: '#2b2d42',
    leggings: false,
  },
  curly: {
    // her photo is from an evening under string lights: the cardigan is its
    // colour by day
    skin: '#945e3f',
    neck: 13.3,
    hair: '#241f1b',
    hairStyle: 'curly',
    shirt: '#211c19',
    cardigan: '#76806b',
    sleeves: false,
    shorts: '#3d4f73',
    leggings: true,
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

  // `photo` is a cutout of her head inside public/ (see the README); null
  // draws the face instead. `accent` colours her name tag, bib and neckline.
  runners: [
    { id: 'zohar', name: 'זוהר', photo: 'runners/zohar.webp', ...LOOKS.braid, shoes: '#2ec4b6', accent: '#2ec4b6' },
    { id: 'shaked', name: 'שקד', photo: 'runners/shaked.webp', ...LOOKS.wavy, shoes: '#ff5d73', accent: '#ff5d73' },
  ],

  // Their friend Chen: on race day only, she waits on the sand by the finish
  // gate with their two medals (see src/chen/). No bib: she is not running.
  friend: { id: 'chen', name: 'חן', photo: 'runners/chen.webp', ...LOOKS.curly, shoes: '#9b5de5', accent: '#9b5de5', bib: false },

  from: 'עדי',
};
