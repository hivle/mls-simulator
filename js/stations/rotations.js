'use strict';
// Practice reuses the station renderer without advancing the shift or applying penalties.
let practice = false;
function endPractice() {
  practice = false;
  activity = null;
  go('rotations');
}
function rotationsScreen() {
  backdrop();
  const { x, y, cx } = sheet(304, 272, 'Lab rotations');
  center('Practice only. Your shift score stays the same.', cx, y + 47, mid);
  const titles = {
    gear: 'PPE',
    receive: 'Receiving',
    rotor: 'Balance',
    heme: 'Hematology',
    micro: 'Microbiology',
    chem: 'Chemistry',
    blood: 'Blood bank',
    report: 'Reporting',
    wash: 'Hand hygiene',
  };
  Object.entries(titles).forEach(([id, title], i) =>
    btn(
      title,
      x + 12 + (i % 3) * 94,
      y + 72 + Math.floor(i / 3) * 46,
      90,
      40,
      () => {
        practice = true;
        openStation(id);
      },
      'mint',
    ),
  );
  btn('Back', x + 12, y + 222, 280, 33, () => go('menu'));
}
