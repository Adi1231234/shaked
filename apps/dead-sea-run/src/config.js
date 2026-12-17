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
// Set `time` and `distance` to the wave they actually run.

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

  // `photo` is a path inside public/, e.g. 'runners/shaked.jpg'. Leave it
  // null to draw the head instead. See the README for how to crop it.
  runners: [
    {
      id: 'shaked',
      name: 'שקד',
      photo: null,
      skin: '#f1c7a5',
      hair: '#3b2418',
      hairStyle: 'ponytail',
      shirt: '#ff5d73',
      shorts: '#2b2d42',
      shoes: '#ffd23f',
    },
    {
      id: 'zohar',
      name: 'זוהר',
      photo: null,
      skin: '#e9b48f',
      hair: '#b5652b',
      hairStyle: 'bun',
      shirt: '#2ec4b6',
      shorts: '#3d348b',
      shoes: '#ffffff',
    },
  ],

  from: 'עדי',
};
