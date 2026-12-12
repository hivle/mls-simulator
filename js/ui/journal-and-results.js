'use strict';
let notePage = 0;
function journal() {
  backdrop();
  const w = Math.min(W - 12, 440),
    { x, y, cx } = sheet(w, 286, 'Notebook', clock());
  const c = cases[S.caseId];
  text(c.patient, x + 13, y + 44, jade);
  right('ID ' + c.mrn, x + w - 13, y + 44, mid);
  text('Next', x + 13, y + 60, rust);
  text(goalText[objective()], x + 44, y + 60, ink);
  const learned = steps()
    .slice(0, S.stage)
    .filter((k) => notes[k]);
  let lineY = y + 75;
  if (!learned.length)
    paragraph('Your notes appear here as you finish each station.', x + 13, lineY, w - 26, mid);
  // Keep each entry intact, with the most recent work on the first page.
  const pages = [[]];
  let used = 0;
  for (const id of learned.reverse()) {
    const height = wrap(notes[id], w - 37).length * 12 + 4;
    if (used + height > 136) {
      pages.push([]);
      used = 0;
    }
    pages.at(-1).push(id);
    used += height;
  }
  notePage = Math.min(notePage, pages.length - 1);
  if (pages.length > 1)
    btn(
      'Turn notes',
      cx - 43,
      y + 214,
      86,
      26,
      () => (notePage = (notePage + 1) % pages.length),
      'mint',
      1,
      'Notes ' + (notePage + 1) + '/' + pages.length + ' >',
    );
  for (const id of pages[notePage]) {
    rect(x + 14, lineY + 2, 4, 4, sea);
    lineY += paragraph(notes[id], x + 24, lineY, w - 37, ink, 1, 'left', 2) + 4;
  }
  text('Pins ' + S.pins.length + '/3', x + 13, y + 225, jade);
  if (pages.length === 1) center(S.xp + ' XP', cx, y + 225, jade);
  right('Slips ' + S.miss, x + w - 13, y + 225, rust);
  btn('Map', x + 12, y + 245, 66, 29, () => go('map'));
  btn('Back', x + 84, y + 245, 66, 29, () => go('play'));
  btn(
    'Go to task',
    x + 156,
    y + 245,
    w - 168,
    29,
    () => {
      go('play');
      walkGoal();
    },
    'mint',
  );
}
function directory() {
  backdrop();
  const w = Math.min(W - 10, 424),
    { x, y, cx } = sheet(w, 288, 'Floor map');
  const d = Math.min(8, Math.floor((w - 16) / cols)),
    a = round(cx - (cols * d) / 2),
    b = y + 40;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const k = tile(i, j);
      const col =
        k === '#'
          ? mid
          : k === '='
            ? '#9cb2b8'
            : !walkable(i, j) && 'GD'.includes(k)
              ? rust
              : j > 19
                ? '#e5cdaa'
                : j >= 15
                  ? '#e1e0d2'
                  : i > 23
                    ? '#bbdacf'
                    : '#ccdcdd';
      rect(a + i * d, b + j * d, d, d, col);
    }
  for (const [v, i, j] of [
    ['East', 38, 6],
    ['Class', 38, 12],
    ['Garden', 38, 21],
    ['Core lab', 11, 4.3],
    ['Micro', 28.5, 4.2],
    ['Blood', 28.5, 12.1],
    ['Entry', 5, 12.5],
    ['Receiving', 14, 9.4],
    ['ER', 6, 21.5],
    ['Collection', 17.5, 21.5],
    ['Staff', 28, 21.5],
  ]) {
    center(v, a + i * d, b + j * d - 3, ink);
  }
  for (const n of badges)
    if (available(n)) {
      const x0 = a + (n.x + 0.5) * d,
        y0 = b + (n.y + 0.5) * d;
      star(x0, y0, rust);
      hit('Find ' + n.label, x0 - 10, y0 - 10, 20, 20, () => {
        go('play');
        walkTo(n);
      });
    }
  const o = locate(objective());
  const gX = a + (o.x + o.w / 2) * d,
    gY = b + (o.y + 0.5) * d;
  marker(gX, gY, '!');
  hit('Map objective', gX - 12, gY - 12, 24, 24, () => {
    go('play');
    walkGoal();
  });
  oval(a + (S.x + 0.5) * d, b + (S.y + 0.5) * d, 4, 4, ink);
  oval(a + (S.x + 0.5) * d, b + (S.y + 0.5) * d, 3, 3, teal);
  center('Teal dot = you    ! = task    Tap a star to walk', cx, y + 236, mid);
  btn('Back', x + 12, y + 250, 75, 28, () => go('play'));
  btn(
    'Go to ' + o.label,
    x + 93,
    y + 250,
    w - 105,
    28,
    () => {
      go('play');
      walkGoal();
    },
    'mint',
  );
}
function endScreen() {
  outside(true);
  backdrop('#10213955');
  const c = cases[S.caseId],
    w = Math.min(390, W - 16),
    { x, y, cx } = sheet(w, 278, 'Shift complete');
  text(c.title, x + 15, y + 44, jade);
  right(S.xp + ' XP', x + w - 15, y + 44, rust);
  speakerPortrait(6 + S.caseId, x + 12, y + 63, 55, 55);
  paragraph(c.ending, x + 74, y + 68, w - 90, ink, 1, 'left', 5);
  const goals = [
    ['Case closed', true],
    ['Three pins found', S.pins.length === 3],
    ['No slips', !S.miss],
  ];
  for (let i = 0; i < 3; i++) {
    const a = x + ((i + 0.5) * w) / 3;
    star(a, y + 148, goals[i][1] ? rust : '#c2bba9', 3);
    if (goals[i][1]) star(a + 1, y + 147, gold, 2);
    center(goals[i][0], a, y + 169, mid);
  }
  center(
    S.pins.length +
      '/3 pins   ' +
      S.miss +
      ' slip' +
      (S.miss === 1 ? '' : 's') +
      '   Best ' +
      save.best[S.caseId].xp +
      ' XP',
    cx,
    y + 187,
    jade,
  );
  btn('Explore MLT careers', x + 12, y + 199, 118, 25, () => go('careers'), '', 1, 'Careers');
  btn('Answer call', x + 136, y + 199, w - 148, 25, () => openInquiry(S.caseId), 'gold');
  btn('Title', x + 12, y + 228, 60, 34, () => {
    S = null;
    go('title');
  });
  btn('Replay', x + 78, y + 228, 64, 34, () => {
    choice = S.caseId;
    selected = S.hero;
    begin();
  });
  btn(
    'Next case',
    x + 148,
    y + 228,
    w - 160,
    34,
    () => {
      choice = 1 - S.caseId;
      selected = choice;
      S = null;
      go('choose');
    },
    'mint',
    2,
  );
}
// Ontario graduate pathway, checked December 2026.
// https://www.cmlto.com/registration-requirements-for-equal-accredited-graduates/
function careers() {
  backdrop();
  const w = Math.min(410, W - 14),
    { x, y } = sheet(w, 276, 'Lab careers', 'ONTARIO');
  const parts = [
    [
      'Life as an MLT',
      'Medical laboratory technologists examine samples, check equipment and share results with the care team.',
    ],
    [
      'Explore a program',
      'Look for an accredited medical laboratory science program with a clinical placement. Check the science and math prerequisites at your school.',
    ],
    [
      'After graduation',
      'New Ontario graduates take the required CAMLPR field-of-practice exams and apply to the CMLTO for registration.',
    ],
    [
      'Learn more',
      'For current requirements, see cmlto.com. This game uses fictional cases and simplified puzzles.',
    ],
  ];
  let top = y + 43;
  for (const [label, copy] of parts) {
    text(label, x + 13, top, jade);
    top += paragraph(copy, x + 13, top + 12, w - 26, ink, 1, 'left', 3) + 19;
  }
  btn('Back to results', x + 13, y + 235, w - 26, 29, () => go('end'), 'mint');
}
