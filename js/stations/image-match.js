'use strict';
function field(x, y, type, r) {
  oval(x, y, r, r, mid);
  oval(x, y, r - 2, r - 2, '#f5ded0');
  for (const [dx, dy] of [
    [-0.4, -0.4],
    [0.33, -0.23],
    [-0.12, 0.4],
  ]) {
    const u = x + dx * r,
      v = y + dy * r,
      c = type === 0 || type === 3 ? '#aa546c' : '#684c82';
    if (type === 0) {
      oval(u - 3, v, 2, 3, c);
      oval(u + 3, v, 2, 3, c);
    } else if (type === 1) {
      oval(u, v - 3, 3, 2, c);
      oval(u, v + 3, 3, 2, c);
    } else if (type === 2) {
      rect(u - 4, v - 2, 9, 4, c);
      rect(u - 2, v + 3, 7, 2, c);
    } else {
      oval(u, v, 3, 3, c);
      oval(u + 5, v + 3, 1, 1, c);
    }
  }
}
function imageGame(a, { x, y, w, cx }, hint) {
  hint('Compare the archived images. Match both the shape and the colour on the alert.');
  const k = a.patterns[Math.min(a.n, 1)];
  field(cx - 78, y + 135, k, 48);
  center('Alert ' + Math.min(a.n + 1, 2) + '/2', cx - 78, y + 193, jade);
  a.order.forEach((v, i) => {
    const u = cx - 4 + (i % 2) * 66,
      b = y + 69 + Math.floor(i / 2) * 68;
    const hi = hit('Image ' + (i + 1), u, b, 62, 64, () => {
      if (k !== v) return feedback('Compare the shapes, colours and spaces between dots.', true);
      if (++a.n === 2) solved();
      else {
        a.order = mix(a.order, a.rand);
        feedback('Match confirmed. Check the second image.');
      }
    });
    depth(u, b, 62, 64, hi ? teal : steel);
    field(u + 31, b + 28, v, 24);
    center(i + 1, u + 31, b + 54, ink);
  });
}
