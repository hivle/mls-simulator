'use strict';
// A checkpoint is the start of the current station. Leaving and retrying cannot erase slips.
const stationTitles = {
  gear: 'Gear up',
  receive: 'Label check',
  rotor: 'Balance lab',
  heme: 'Cell search',
  micro: 'Image match',
  chem: 'Quality check',
  blood: 'Trace a unit',
  report: 'Call the ER',
  wash: 'PPE removal',
};
function openStation(id) {
  const r = seed(S.seed + S.stage * 113),
    c = cases[S.caseId],
    num = (n) => Math.floor(r() * n);
  const a = (activity = { id, n: 0, done: false, msg: '', bad: false, chosen: [], rand: r });
  switch (id) {
    case 'gear':
      a.msg = 'Alcohol hand rub is an option for visibly clean hands where policy permits.';
      a.choices = mix(['Hands', 'Coat', 'Goggles', 'Gloves'], r);
      break;
    case 'receive': {
      const others = S.caseId ? ['Robyn Lee', '70538'] : ['Jorden Reed', '48216'];
      a.labels = mix(
        [
          [c.patient, c.mrn],
          [others[0], c.mrn],
          [c.patient, others[1]],
        ],
        r,
      );
      break;
    }
    case 'rotor':
      a.origin = num(8);
      a.second = (a.origin + 1 + num(3)) % 8;
      break;
    case 'heme': {
      a.msg =
        'Use the arrows to compare examples. This gallery does not show normal cell proportions.';
      a.cells = [];
      for (let j = -2; j <= 2; j++)
        for (let i = -2; i <= 2; i++) {
          if (i * i + j * j > 5) continue;
          a.cells.push({ x: i * 24, y: j * 24 });
        }
      a.white = mix(a.cells, r).slice(0, 5);
      a.platelets = mix(
        a.cells.filter((cell) => !a.white.includes(cell)),
        r,
      ).slice(0, 2);
      break;
    }
    case 'micro':
      a.patterns = mix([0, 1, 2, 3], r);
      a.order = mix([0, 1, 2, 3], r);
      break;
    case 'chem':
      a.chart = [num(6), num(6)];
      a.values = Array.from({ length: 2 }, () => Array.from({ length: 6 }, () => num(26) - 12));
      break;
    case 'blood':
      a.cards = mix(
        ['A73', 'B18', 'C04', 'D19'].flatMap((v, i) => [
          { v, i, unit: true },
          { v, i, unit: false },
        ]),
        r,
      );
      break;
    case 'report':
      a.error = 1 + num(2);
      break;
    case 'wash':
      if (!practice && !S.pins.includes('badge1'))
        a.msg = 'One pin is still in the core lab. Go back now to find it, or finish your shift.';
      break;
  }
  go('station');
}
function feedback(msg, bad = false) {
  activity.bad = bad;
  activity.msg = msg;
  announce = msg;
  focusId = '';
  if (bad && !practice) {
    S.miss++;
    S.errors++;
    checkpoint();
    chime('bad');
  } else chime(bad ? 'bad' : 'good');
}
function solved() {
  activity.done = true;
  activity.solvedAt = t;
  feedback(notes[activity.id]);
}
function station() {
  const a = activity,
    c = cases[S.caseId],
    w = Math.min(416, W - 12),
    o = sheet(w, 286, stationTitles[a.id]);
  const { x, y, cx } = o;
  if (!a.done)
    btn('Back', x + w - 61, y + 6, 53, 24, () => {
      activity = null;
      if (practice) endPractice();
      else go('play');
    });
  else right('COMPLETE', x + w - 11, y + 15, teal);
  const hint = (str) => paragraph(str, cx, y + 43, w - 26, ink, 1, 'center', 3);
  const locked = buttons.length;
  switch (a.id) {
    case 'gear':
      gearGame(a, o, hint);
      break;
    case 'receive':
      labelsGame(a, o, hint, c);
      break;
    case 'rotor':
      balanceGame(a, o, hint);
      break;
    case 'heme':
      cellsGame(a, o, hint);
      break;
    case 'micro':
      imageGame(a, o, hint);
      break;
    case 'chem':
      chemGame(a, o, hint);
      break;
    case 'blood':
      pairsGame(a, o, hint);
      break;
    case 'report':
      callGame(a, o, hint, c);
      break;
    case 'wash':
      exitGame(a, o, hint);
      break;
  }
  if (a.id === 'micro' && a.magnified) return;
  if (a.done) {
    buttons.length = locked;
    const elapsed = (t - a.solvedAt) / 850;
    if (!reduced && elapsed < 1) {
      for (let j = 0; j < 12; j++) {
        const angle = (j * Math.PI) / 6,
          r = 25 + elapsed * 94;
        sparkle(
          cx + Math.cos(angle) * r,
          y + 135 + Math.sin(angle) * r * 0.65,
          j % 2 ? gold : white,
          elapsed < 0.6 ? 3 : 1,
        );
      }
    }
    depth(x + 10, y + 211, w - 20, 65, '#c3dfc9', 3);
    paragraph(a.msg, cx, y + 218, w - 32, jade, 1, 'center', 3);
    btn(
      'Finish station',
      x + 17,
      y + 243,
      w - 34,
      27,
      complete,
      'mint',
      1,
      practice ? 'Back to rotations' : 'Continue   +' + Math.max(40, 100 - S.errors * 15) + ' XP',
    );
  } else {
    depth(x + 10, y + 224, w - 20, 50, a.bad ? '#f1c9ae' : '#c2d9df', 3);
    if (a.msg) paragraph(a.msg, cx, y + 234, w - 34, a.bad ? '#7f362c' : jade, 1, 'center', 4);
    else center('Take your time. Tap a choice or use Tab and Enter.', cx, y + 239, mid);
    if (a.bad) center('Try again', cx, y + 260, '#873f32');
  }
}
