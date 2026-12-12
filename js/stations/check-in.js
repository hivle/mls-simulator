'use strict';
function equipmentView(id, x, y, gear) {
  oval(x, y, 24, 6, '#58717f');
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1.6, 1.6);
  wardActor(id, 'right', null, gear);
  ctx.restore();
}
function gearGame(a, { x, y, w, cx }, hint) {
  const list = ['Hands', 'Coat', 'Goggles', 'Gloves'];
  hint('Clean hands before PPE. Use soap and water for visible dirt. Follow local policy.');
  const px = x + round(w * 0.23);
  depth(x + 13, y + 68, round(w * 0.39), 136, '#82acc4', 4);
  depth(x + 17, y + 72, round(w * 0.39) - 8, 128, '#9ebfd6', 3);
  silhouette('#8bb0c8', x + 17, y + 140, x + 17, y + 200, x + 62, y + 200);
  oval(px, y + 188, 26, 5, mid);
  equipmentView(S.hero, px, y + 187, Math.max(0, a.n - 1));
  const l = x + round(w * 0.47),
    bw = x + w - 14 - l;
  badgeText(
    a.done ? 'All set' : a.n + 1 + '/4   ' + (a.n ? 'Put on ' + list[a.n] : 'Clean your hands'),
    l,
    y + 67,
  );
  a.choices.forEach((v, i) => {
    const yy = y + 84 + 30 * i;
    if (list.indexOf(v) < a.n) {
      depth(l, yy, bw, 26, '#c2dbc9');
      center((v === 'Hands' ? 'Hand hygiene' : v) + '   OK', l + bw / 2, yy + 9, jade);
    } else
      btn(
        v,
        l,
        yy,
        bw,
        28,
        () => {
          if (v !== list[a.n])
            return feedback('Follow the highlighted item on your checklist.', true);
          if (++a.n === 4) solved();
          else
            feedback(
              a.n === 1 ? 'Hands clean. Follow the PPE checklist.' : 'Ready for the next item.',
            );
        },
        '',
        1,
        v === 'Hands' ? 'Hand hygiene' : v,
      );
  });
}
function labelsGame(a, { x, y, w, cx }, hint, c) {
  hint('Compare the name and ID. A single different character is a mismatch.');
  const item = a.labels[Math.min(a.n, 2)];
  for (const [j, pair] of [
    [0, [c.patient, c.mrn]],
    [1, item],
  ]) {
    const bw = Math.floor((w - 34) / 2),
      u = x + 13 + j * (bw + 8);
    depth(u, y + 70, bw, 86, j ? white : '#d4e1de', 2);
    badgeText(
      j ? 'LABEL ' + Math.min(a.n + 1, 3) + '/3' : 'ORDER',
      u + 7,
      y + 76,
      j ? mid : jade,
    );
    text(pair[0], u + 9, y + 97, ink);
    text('ID ' + pair[1], u + 9, y + 113, ink);
    const r = seed(+pair[1]);
    for (let off = 10; off < bw - 10; off += 3)
      rect(u + off, y + 130, r() > 0.55 ? 1 : 2, 14, ink);
    if (j === 1 && !a.done)
      rect(u + 7, y + 130 + round((Math.sin(anim / 340) + 1) * 6), bw - 14, 1, red);
  }
  function check(agree) {
    const same = item[0] === c.patient && item[1] === c.mrn;
    if (agree !== same)
      return feedback(
        same
          ? 'Both identifiers match.'
          : item[0] !== c.patient
            ? 'Look at the spelling of the name.'
            : 'Read the last digits of the ID again.',
        true,
      );
    if (++a.n === 3) solved();
    else
      feedback(
        same ? 'Both fields match. Next label.' : 'Good catch! That label needs a second look.',
      );
  }
  btn('Mismatch', x + 13, y + 168, w / 2 - 18, 35, () => check(false));
  btn('Match', cx + 4, y + 168, w / 2 - 18, 35, () => check(true), 'mint');
}
