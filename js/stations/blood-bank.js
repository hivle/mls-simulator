'use strict';
function pairsGame(a, { x, y, w, cx }, hint) {
  hint('Tap a unit and the slip with the same code. This checks tracking only.');
  if (a.until && t >= a.until) {
    a.chosen = [];
    a.until = 0;
  }
  const cw = Math.floor((w - 27) / 4);
  a.cards.forEach((card, i) => {
    const u = x + 13 + (i % 4) * cw,
      v = y + 69 + Math.floor(i / 4) * 54,
      bw = cw - 4,
      open = card.found || a.chosen.includes(i);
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
            feedback('Different codes. Match the letter and both digits.');
          }
        }
      });
    depth(u, v, bw, 50, card.found ? sea : hover ? teal : mid, 3);
    {
      depth(
        u + 2,
        v + 2,
        bw - 4,
        45,
        card.found ? '#b4dfc5' : open ? gold : card.unit ? '#f3c8b1' : '#c4d6e4',
      );
      center(card.unit ? 'UNIT' : 'SLIP', u + bw / 2, v + 10, mid);
      center(card.v, u + bw / 2, v + 23, ink, 2);
    }
  });
  center(a.n + ' of 4 pairs', cx, y + 192, jade);
}
