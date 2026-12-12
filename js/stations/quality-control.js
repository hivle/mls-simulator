'use strict';
function chemGame(a, { x, y, w, cx }, hint) {
  hint('The green band shows the expected range. Select the one check outside the band.');
  const row = Math.min(a.n, 1),
    d = (w - 44) / 6;
  depth(x + 12, y + 69, w - 24, 112, ink);
  rect(x + 15, y + 101, w - 30, 45, jade);
  for (const j of [101, 145]) rect(x + 15, y + j, w - 30, 1, teal);
  const dots = a.values[row].map((v, i) => [
    round(x + 22 + d * (i + 0.5)),
    y + 123 + (i === a.chart[row] ? (row ? 37 : -37) : v),
  ]);
  for (let i = 1; i < 6; i++) line(...dots[i - 1], ...dots[i], steel, 2);
  dots.forEach(([u, v], i) => {
    const hi = hit('Check ' + (i + 1), u - d / 2, y + 72, d, 107, () => {
      if (i !== a.chart[row])
        return feedback('That point is inside the band. Look above and below it.', true);
      if (++a.n === 2) solved();
      else feedback('Flagged. Find the unusual point on the other chart.');
    });
    oval(u, v, 5, 5, hi ? gold : white);
    oval(u, v, 2, 2, ink);
    center(i + 1, u, y + 168, hi ? gold : white);
  });
  center(
    a.done ? 'Results on hold for review' : 'Instrument ' + (row + 1) + ' of 2',
    cx,
    y + 193,
    jade,
  );
}
