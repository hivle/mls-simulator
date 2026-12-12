'use strict';
// Stylized mature cells seen on a stained peripheral blood film.
// Sizes are relative to a red cell with radius 5. A small lymphocyte is shown.
// These are teaching examples, not a differential count or diagnostic images.
const whiteCellGuide = [
  ['Neutrophil', 'Thin strands join the lobes. Fine pale granules.'],
  ['Lymphocyte', 'Dark round nucleus. Thin rim of blue cytoplasm.'],
  ['Monocyte', 'Folded nucleus. Abundant grey-blue cytoplasm.'],
  ['Eosinophil', 'Two nuclear lobes. Coarse orange-red granules.'],
  ['Basophil', 'Deep blue-purple granules obscure the nucleus.'],
];
function drawWhiteCell(x, y, type) {
  function oval(cx, cy, rx, ry, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  const radius = [8, 6, 10, 9, 9][type],
    nucleus = '#59366f';
  const cytoplasm = ['#f1dcdf', '#a6c7ed', '#b0c5da', '#fbd0b9', '#c9c7eb'][type];
  oval(x, y, radius, radius, '#a895c3');
  oval(x, y, radius - 0.6, radius - 0.6, cytoplasm);
  const random = seed(944 + type);
  function granules(count, size, color, avoidLobes = false) {
    for (let i = 0; i < count; i++) {
      const angle = random() * Math.PI * 2,
        rad = Math.sqrt(random()) * (radius - 1.5);
      const u = round(Math.cos(angle) * rad * 2) / 2,
        v = round(Math.sin(angle) * rad * 2) / 2;
      if (avoidLobes && Math.abs(Math.abs(u) - 3) < 2.6 && Math.abs(v) < 4) continue;
      oval(x + u, y + v, size * 0.54, size * 0.49, color);
    }
  }
  switch (type) {
    case 0:
      granules(40, 0.6, '#bb8ca3');
      line(x - 4, y - 2, x, y + 3, nucleus);
      line(x, y + 3, x + 4, y - 2, nucleus);
      for (const [dx, dy] of [
        [-4, -2],
        [0, 3.5],
        [4, -2],
      ])
        oval(x + dx, y + dy, 1.8, 2.4, nucleus);
      break;
    case 1:
      oval(x - 0.5, y - 0.5, 4, 4.4, '#432962');
      oval(x - 1, y - 1, 2.8, 3, '#50336e');
      break;
    case 2:
      oval(x - 1, y - 1, 6, 6.5, '#725685');
      oval(x + 3, y - 0.5, 4.5, 3.4, cytoplasm);
      granules(16, 0.6, '#80598455');
      break;
    case 3:
    case 4:
      line(x - 3, y - 1, x + 3, y + 1, nucleus);
      oval(x - 3, y - 1, 2.3, 3.6, nucleus);
      oval(x + 3, y + 1, 2.3, 3.6, nucleus);
      if (type === 3) {
        granules(98, 1.4, '#e36831', true);
        granules(32, 1, '#c74625', true);
      } else {
        granules(57, 2, '#49306c');
        granules(27, 1.6, '#30205c');
      }
  }
}
