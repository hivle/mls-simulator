'use strict';
function pairsGame(a, { x, y, w, cx }, hint) {
  hint('Pair each unit with its tracking slip. Look for identical codes. This is a memory game.');
  if (a.until && t >= a.until) {
    a.chosen = [];
    a.until = 0;
  }
  const cw = Math.floor((w - 27) / 4);
  a.cards.forEach((card, i) => {
    const u = x + 13 + (i % 4) * cw,
      v = y + 69 + Math.floor(i / 4) * 54,
      bw = cw - 4,
      open = a.preview || card.found || a.chosen.includes(i);
    const hover =
      !open &&
      !a.until &&
      hit('Card ' + (i + 1), u, v, bw, 50, () => {
        a.chosen.push(i);
        focusId = '';
        if (a.chosen.length === 2) {
          const b = a.cards[a.chosen[0]];
          if (b.v === card.v) {
            b.found = card.found = true;
            a.chosen = [];
            if (++a.n === 4) solved();
            else feedback('Pair filed. ' + a.n + '/4 complete.');
          } else {
            a.until = t + 1050;
            feedback('Different codes. Remember those positions.');
          }
        }
      });
    depth(u, v, bw, 50, card.found ? sea : hover ? teal : mid, 3);
    if (open) {
      depth(u + 2, v + 2, bw - 4, 45, card.found ? '#b4dfc5' : card.unit ? '#f3c8b1' : '#c4d6e4');
      center(card.unit ? 'UNIT' : 'SLIP', u + bw / 2, v + 10, mid);
      center(card.v, u + bw / 2, v + 23, ink, 2);
    } else {
      cross(u + bw / 2, v + 21, 2, fog);
      center(i + 1, u + bw / 2, v + 34, white);
    }
  });
  if (a.preview)
    btn(
      'Turn cards over',
      cx - 78,
      y + 182,
      156,
      29,
      () => {
        a.preview = false;
        a.msg = 'No penalty for guessing. Find all four pairs.';
      },
      'mint',
    );
  else center(a.n + ' of 4 pairs', cx, y + 192, jade);
}
