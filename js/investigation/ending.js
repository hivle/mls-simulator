'use strict';
function phaseTwo() {
  inquiry.card = { type: 'phase' };
  chime('bad');
}
function drawFinale(type) {
  rect(0, 0, W, H, '#08151c');
  const cx = round(W / 2),
    y = round((H - 284) / 2);
  for (let i = 0; i < H; i += 4) rect(0, i, W, 1, '#14303955');
  if (type === 'credits') {
    center('THE CONTROL GROUP', cx, y + 25, white, 2);
    center('Riverside General   /   Site 07', cx, y + 62, teal);
    speakerPortrait(0, cx - 85, y + 76, 80, 80, 2);
    speakerPortrait(1, cx + 5, y + 76, 80, 80, 2);
    center('Alex and Jo    /    Ren and Sam', cx, y + 171, paper);
    center('Mira, Dana and the night team', cx, y + 188, paper);
    center(
      save.clues.length + ' of ' + Object.keys(evidence).length + ' discoveries',
      cx,
      y + 211,
      gold,
    );
    btn('Back to town', cx - 123, y + 238, 118, 32, () => travel('cafe'), 'mint');
    btn('Title screen', cx + 5, y + 238, 118, 32, () => go('title'));
    return;
  }
  text('PROJECT / CONTROL GROUP', cx - 134, y + 9, teal, 2);
  for (let i = 1; i <= 7; i++) {
    text('Site 0' + i, cx - 124, y + 31 + i * 13, fog);
    right(i === 7 ? 'COMPLETE' : 'FAILED', cx + 121, y + 31 + i * 13, i === 7 ? teal : red);
  }
  rect(cx - 125, y + 132, 250, 1, jade);
  [
    'Independent reasoning',
    'Pattern recognition',
    'Ethical decision-making',
    'Cooperation',
  ].forEach((trait, i) => {
    text(trait, cx - 124, y + 144 + 13 * i, paper);
    right('PASS', cx + 121, y + 144 + 13 * i, teal);
  });
  center('Candidates approved   2', cx, y + 203, gold);
  center('Proceed to Phase II?', cx, y + 221, white);
  btn(
    'YES',
    cx - 53,
    y + 242,
    106,
    30,
    () => {
      if (!found('phase')) save.clues.push('phase');
      checkpoint();
      inquiry.card = { type: 'credits' };
      chime('win');
    },
    'mint',
  );
}
