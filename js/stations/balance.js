'use strict';
function balanceGame(a, { x, y, w, cx }, hint) {
  hint('Tap the opposite slot for each equal weight. Start with the first highlighted dot.');
  const bx = cx - 52,
    by = y + 140,
    r = 54;
  oval(bx, by, 70, 70, mid);
  oval(bx, by, 67, 67, steel);
  oval(bx, by, 62, 62, trim);
  const slot = (i) => [
    round(bx + Math.sin((i * Math.PI) / 4) * r),
    round(by - Math.cos((i * Math.PI) / 4) * r),
  ];
  const fixed = [a.origin, a.second].slice(0, a.done ? 2 : a.n + 1);
  for (let j = 0; j < 8; j++) {
    const [px, py] = slot(j),
      k = fixed.indexOf(j),
      m = a.chosen.indexOf(j),
      placed = k >= 0 || m >= 0;
    const h =
      !placed &&
      hit('Socket ' + (j + 1), px - 15, py - 15, 30, 30, () => {
        if (j !== (fixed[a.n] + 4) % 8)
          return feedback('Imagine a straight line through the centre.', true);
        a.chosen.push(j);
        if (++a.n === 2) solved();
        else feedback('One pair! Find the partner for the blue dot.');
      });
    oval(px, py, 13, 13, ink);
    oval(px, py, 11, 11, placed ? ((k >= 0 ? k : m) === 0 ? gold : blue) : h ? sea : mid);
    center(
      placed ? ((k >= 0 ? k : m) === 0 ? 'A' : 'B') : j + 1,
      px,
      py - 3,
      placed ? ink : white,
    );
  }
  oval(bx, by, 15, 15, mid);
  oval(bx, by, 11, 11, ink);
  const v = a.done ? anim / 170 : 0.78;
  line(
    bx - Math.sin(v) * 7,
    by + Math.cos(v) * 7,
    bx + Math.sin(v) * 7,
    by - Math.cos(v) * 7,
    teal,
    2,
  );
  text('Pairs', cx + 40, y + 98, mid);
  text(a.n + '/2', cx + 40, y + 112, ink, 2);
  text(a.done ? 'Balanced' : a.n ? 'Match B' : 'Match A', cx + 40, y + 145, jade);
}
