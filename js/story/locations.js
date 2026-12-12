'use strict';
// Hotspots are ordered from left to right, matching the stage artwork.
function task(key, lead, requirements, puzzle = false) {
  if (found(key)) return collect(key);
  if (lead !== null && inquiry.hero !== lead)
    return storyCard(
      'Other perspective',
      'Switch to ' + cast[lead][0] + ' for this part of the investigation.',
    );
  if (requirements.some((k) => !found(k))) return storyCard('A missing link', leadHint());
  if (puzzle) startPuzzle(key);
  else collect(key);
}
function witness(title, body) {
  return () =>
    storyCard(
      title,
      body,
      [],
      { Ari: 8, 'Night attendant': 13, 'The librarian': 14, Dana: 4, Ren: 2 }[title],
    );
}
const locations = {
  print: {
    name: 'Hematology',
    spots: [
      ['Slides', () => task('film', 0, ['note'], true)],
      ['Ren', () => task('note', 0, []), 2],
      ['Printer', () => collect('pin')],
    ],
  },
  quality: {
    name: 'Quality',
    spots: [
      ['Sam', () => task('hold', 1, []), 3],
      ['Terminal', () => task('audit', 1, ['hold'], true)],
      ['Vale', () => task('review', 0, ['witness'], true), 11],
    ],
  },
  market: {
    name: 'Market',
    spots: [
      ['Apples', () => task('receipt', 0, ['film'], true)],
      [
        'Ari',
        witness(
          'Ari',
          'Mira bought an apple after every checkup. The last time, she paid for two. She asked me to keep the receipt.',
        ),
        8,
      ],
      [
        'Checkout',
        witness(
          'Last sale',
          'The clerk keeps ringing up the same apple. Each time the receipt slides out he looks at the door.',
        ),
      ],
    ],
  },
  fuel: {
    name: 'Gas station',
    spots: [
      ['Pump 4', () => task('token', 0, ['receipt'])],
      ['Radio', () => collect('song')],
      [
        'Attendant',
        witness(
          'Night attendant',
          'Mira left a cassette inside the pump locker. The token turns the latch. Play the tape at home. She said the voice on it would know you.',
        ),
        13,
      ],
    ],
  },
  flat: {
    name: 'Home',
    spots: [
      ['Desk', () => task('form', 1, ['audit'])],
      [
        'Mail',
        witness(
          'Empty envelope',
          'Meridian Research. Return address scratched out. The postmark is from next door to the library.',
        ),
      ],
      ['Cassette', () => task('tape', 0, ['token'], true)],
    ],
  },
  library: {
    name: 'Library',
    spots: [
      ['Shelves', () => task('register', 1, ['form'], true)],
      [
        'Computer',
        witness(
          'Local paper',
          'Six years ago. A photo of sleeping students at a fundraiser. You recognize the ceiling tiles above the beds. Not a single face is visible.',
        ),
      ],
      [
        'Librarian',
        witness(
          'The librarian',
          'Every year Meridian buys up the old papers. We saved the bound copies in the stacks. Try the loan number.',
        ),
        14,
      ],
    ],
  },
  cafe: {
    name: 'Cafe',
    spots: [
      ['Coffee', () => collect('coffee')],
      [
        'Booth',
        () => {
          if (nextLead(0) || nextLead(1)) return storyCard('A table for two', leadHint());
          task('meet', null, ['tape', 'register']);
        },
      ],
      ['Hale', () => task('victory', null, ['escape']), 12],
    ],
  },
  archive: {
    name: '4F Archive',
    spots: [
      ['Register', () => task('ledger', 0, ['dispatch'], true)],
      ['Dispatch', () => task('dispatch', 1, ['meet'], true)],
      [
        'Dana',
        witness(
          'Dana',
          'I got approval for this review. The signed roster and dispatch book belong together. Preserve both. I will call the regulator.',
        ),
        4,
      ],
    ],
  },
  depot: {
    name: 'Rail depot',
    spots: [
      [
        'Backup',
        () =>
          found('dispatch')
            ? collect('reel')
            : storyCard('Locked crate', 'Which shipment are you looking for?'),
      ],
      ['Gate', () => task('witness', 1, ['ledger'], true)],
      ['Exit', () => task('escape', 1, ['review'], true)],
    ],
  },
};
function activeSpots() {
  if (found('victory')) {
    if (inquiry.place === 'quality')
      return [
        ['Dana', () => collect('dana'), 4],
        [
          'Terminal',
          () =>
            found('photo')
              ? phaseTwo()
              : storyCard('Night terminal', 'There is a package waiting at home.'),
        ],
        [
          'Office',
          witness(
            'New management',
            'The name has been scraped off the glass. Someone taped a patient advocate number above the lock.',
          ),
        ],
      ];
    if (inquiry.place === 'flat')
      return [
        [
          'Desk',
          witness('A fresh start', 'Two train tickets. This time you chose the destination.'),
        ],
        ['Letters', () => collect('letter')],
        [
          'Parcel',
          () =>
            found('photo')
              ? collect('photo')
              : storyCard(
                  'A package from Hale',
                  'Opening this starts the final scene. You can still come back to town afterwards.',
                  [['Open parcel', () => collect('photo')]],
                ),
        ],
      ];
    if (inquiry.place === 'cafe')
      return [
        ['Coffee', () => collect('coffee')],
        ['Mira', () => collect('reunion'), 10],
        [
          'Ren',
          witness(
            'Ren',
            found('pin')
              ? 'I see you kept the bird. I finally gave away the last one.'
              : 'Everyone we could reach has been offered an independent review.',
          ),
          2,
        ],
      ];
  }
  return locations[inquiry.place].spots;
}
