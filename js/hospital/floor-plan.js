'use strict';
// Floor plan. One grid is shared by rendering, walking, the directory and touch hit tests.
// North is staff-only. The ER and waiting room are south of the public concourse.
// A delivery window connects the hall to receiving, never to the open benches.
const T = 24,
  cols = 44,
  rows = 24,
  mapW = T * cols,
  mapH = T * rows;
const floor = Array.from({ length: rows }, () => Array(cols).fill('.'));
function fillTiles(x, y, w, h, c) {
  for (let j = y; j < y + h; j++) floor[j].fill(c, x, x + w);
}
for (const x of [0, 33]) fillTiles(x, 0, 1, 24, '#');
for (const y of [0, 15, 19, 23]) fillTiles(0, y, 34, 1, '#');
fillTiles(23, 0, 1, 15, '#');
fillTiles(23, 8, 10, 1, '#');
fillTiles(1, 9, 9, 1, '#');
fillTiles(9, 9, 1, 6, '#');
for (const x of [12, 23]) fillTiles(x, 19, 1, 4, '#');
for (const x of [7, 16, 27]) fillTiles(x, 19, 2, 1, '.');
fillTiles(7, 15, 2, 1, 'D');
fillTiles(9, 12, 1, 2, 'G');
for (const y of [4, 12]) fillTiles(23, y, 1, 2, '+');
// The east wing connects to the public concourse only.
fillTiles(34, 0, 10, 1, '#');
fillTiles(34, 23, 10, 1, '#');
fillTiles(43, 0, 1, 24, '#');
fillTiles(33, 17, 1, 2, '.');
for (const row of [8, 15, 19]) {
  fillTiles(34, row, 9, 1, '#');
  fillTiles(38, row, 2, 1, '.');
}
const objects = [];
fixture(
  'reading',
  35,
  3,
  5,
  1,
  'Library',
  'shelf',
  'A medical library. The town archive keeps the old Meridian study catalogues.',
);
fixture(
  'practice',
  36,
  10,
  5,
  1,
  'Rotations',
  'desk',
  'Use this desk to practice any department.',
);
fixture(
  'garden',
  37,
  21,
  3,
  1,
  'Atrium',
  'plant',
  'A quiet garden where night staff take their breaks.',
);
for (const [x, y, art] of [
  [35, 17, 'plant'],
  [41, 17, 'seats'],
  [35, 5, 'desk'],
  [41, 4, 'plant'],
  [41, 13, 'plant'],
  [35, 13, 'seats'],
])
  fixture('', x, y, 1, 1, '', art);

function fixture(id, x, y, w, h, label, art, desc = '') {
  objects.push({ id, x, y, w, h, label, art, desc });
  fillTiles(x, y, w, h, '=');
}
fixture('wash', 1, 11, 2, 1, 'Sink', 'sink', 'The handwashing sink is right by the staff exit.');
fixture('gear', 4, 11, 3, 1, 'PPE', 'locker', 'This is where staff change into protective gear.');
fixture(
  'receive',
  11,
  11,
  4,
  1,
  'Receiving',
  'receive',
  'Sealed deliveries arrive at this desk. Staff check each label against its order.',
);
fixture(
  'rotor',
  15,
  11,
  3,
  1,
  'Centrifuge',
  'spin',
  'This is a centrifuge. Its spinning parts need to be balanced.',
);
fixture(
  'heme',
  3,
  2,
  5,
  1,
  'Hematology',
  'heme',
  'Here the team studies blood cells and reviews the counts from an analyzer.',
);
fixture(
  'chem',
  14,
  2,
  6,
  1,
  'Chemistry',
  'chem',
  'Chemistry instruments measure substances in samples. The team checks instrument performance throughout the shift.',
);
fixture(
  'micro',
  25,
  2,
  6,
  1,
  'Microbiology',
  'micro',
  'This lab has a separate room. The team sends its findings to the care team.',
);
fixture(
  'blood',
  25,
  10,
  6,
  1,
  'Blood bank',
  'blood',
  'Transfusion staff track every unit from storage to handoff.',
);
fixture(
  'report',
  19,
  11,
  3,
  1,
  'Reporting',
  'report',
  'The lab keeps a record of who receives an urgent call.',
);
fixture('bed', 2, 20, 2, 2, 'Patient', 'bed');
fixture(
  'draw',
  13,
  20,
  2,
  1,
  'Collection',
  'chair',
  'This collection bay is separate from the testing benches.',
);
fixture(
  'stores',
  29,
  20,
  3,
  1,
  'Staff room',
  'lounge',
  'Staff leave the lab before taking a break.',
);
for (const [x, y, w, a] of [
  [1, 2, 1, 'fridge'],
  [9, 2, 3, 'supplies'],
  [21, 2, 2, 'fridge'],
  [4, 6, 5, 'island'],
  [14, 6, 5, 'island'],
  [1, 6, 1, 'cart'],
  [10, 7, 1, 'stool'],
  [19, 6, 1, 'stool'],
  [26, 6, 4, 'island'],
  [32, 2, 1, 'fridge'],
  [1, 13, 1, 'bin'],
  [6, 10, 2, 'shelf'],
  [11, 14, 4, 'hatch'],
  [21, 14, 1, 'cart'],
  [26, 14, 2, 'supplies'],
  [32, 10, 1, 'fridge'],
  [1, 16, 1, 'plant'],
  [2, 16, 3, 'seats'],
  [19, 16, 3, 'seats'],
  [22, 16, 1, 'plant'],
  [29, 16, 3, 'seats'],
  [32, 16, 1, 'plant'],
  [1, 20, 1, 'monitor'],
  [9, 20, 2, 'desk'],
  [18, 20, 3, 'seats'],
  [21, 20, 1, 'plant'],
  [24, 20, 1, 'plant'],
  [26, 21, 1, 'stool'],
  [25, 20, 2, 'desk'],
])
  fixture('', x, y, w, 1, '', a);
for (const [x, y, w] of [
  [1, 1, 22],
  [24, 1, 9],
  [24, 9, 9],
])
  fixture('', x, y, w, 1, '', 'service');
const people = [
  {
    id: 'dana',
    x: 10,
    y: 17,
    actor: 4,
    label: 'Dana',
    desc: 'I am the lead technologist. Check your notebook if you need a reminder.',
  },
  {
    id: 'doctor',
    x: 6,
    y: 21,
    actor: 5,
    label: 'Dr. Okoye',
    desc: 'I will be here with the patient. Call the ER when the report is ready.',
  },
  {
    id: 'nurse',
    x: 16,
    y: 21,
    actor: 8,
    label: 'Ari',
    desc: 'Visitors wait out here. Only lab staff go past the changing area.',
  },
  {
    id: 'tech',
    x: 17,
    y: 7,
    actor: 9,
    label: 'Lou',
    desc: 'The core lab stays busy all night. Hematology and chemistry share this space.',
  },
].map((n) => ({ ...n, w: 1, h: 1 }));
const badges = [
  { id: 'badge0', x: 4, y: 17, label: 'Concourse pin' },
  { id: 'badge1', x: 11, y: 5, label: 'Core lab pin' },
  { id: 'badge2', x: 30, y: 17, label: 'Riverside pin' },
].map((n) => ({ ...n, w: 1, h: 1 }));
// Either side of the workstation cluster can be used.
const islands = objects
  .filter((o) => o.art === 'island')
  .map((o) => {
    const id = o.x === 4 ? 'heme' : o.x === 14 ? 'chem' : 'micro';
    return { ...objects.find((item) => item.id === id), x: o.x, y: o.y, w: o.w };
  });
const places = [...people, ...objects.filter((o) => o.id), ...badges, ...islands];
const locate = (id) => places.find((o) => o.id === id);
const tile = (x, y) => floor[y]?.[x] || '#';
function room(x, y) {
  if (x > 33) return y < 8 ? 'Library' : y < 15 ? 'Teaching' : y < 20 ? 'East wing' : 'Atrium';
  if (y >= 20) return x < 12 ? 'Emergency' : x < 23 ? 'Collection' : 'Staff room';
  if (y >= 15) return 'Concourse';
  if (x > 23) return y < 8 ? 'Microbiology' : 'Blood bank';
  if (x < 10 && y > 9) return 'Staff entry';
  if (y > 9) return x < 19 ? 'Receiving' : 'Reporting';
  return 'Core lab';
}
const trim = '#39687d',
  steel = '#7ca6b9',
  porcelain = '#e1eeec',
  glass = '#164459';
