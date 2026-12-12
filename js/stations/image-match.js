'use strict';
function imageGame(a, { x, y, w, cx }, hint) {
  if (!a.magnified)
    hint('Match shape, colour and arrangement. Tap the large illustration to zoom.');
  const k = a.patterns[Math.min(a.n, 1)];
  if (a.magnified) {
    const radius = Math.min(109, (w - 26) / 2);
    field(cx, y + 154, k, radius);
    hit('Close magnifier', x, y + 38, w, 235, () => {
      a.magnified = false;
    });
    btn(
      'Close zoom',
      x + w - 87,
      y + 241,
      76,
      28,
      () => {
        a.magnified = false;
      },
      'mint',
    );
    return;
  }
  field(cx - 78, y + 130, k, 55);
  hit('Magnify illustration', cx - 136, y + 72, 116, 142, () => {
    a.magnified = true;
  });
  center('Zoom  +    ' + Math.min(a.n + 1, 2) + '/2', cx - 78, y + 193, jade);
  a.order.forEach((v, i) => {
    const u = cx - 4 + (i % 2) * 66,
      b = y + 73 + Math.floor(i / 2) * 70;
    const hi = hit('Image ' + (i + 1), u, b, 62, 64, () => {
      if (k !== v) return feedback('Compare the shapes, colours and spacing.', true);
      if (++a.n === 2) solved();
      else {
        a.order = mix(a.order, a.rand);
        feedback('Match confirmed. Check the second image.');
      }
    });
    depth(u, b, 62, 64, hi ? teal : steel);
    field(u + 31, b + 27, v, 23);
    center(i + 1, u + 31, b + 55, ink);
  });
}
