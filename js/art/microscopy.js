'use strict';
// Fictional image-matching illustrations, independent of the map's pixel grid.
// Cache a high-resolution master so the thumbnail and loupe always match.
const fields = new Map();
function fieldMaster(type) {
  if (fields.has(type)) return fields.get(type);
  const layer = document.createElement('canvas');
  layer.width = layer.height = 768;
  const brush = layer.getContext('2d'),
    random = seed(3351 + type);
  brush.setTransform(6, 0, 0, 6, 384, 384);
  function spot(x, y, w, h, angle, color) {
    brush.fillStyle = color;
    brush.beginPath();
    brush.ellipse(x, y, w, h, angle, 0, Math.PI * 2);
    brush.fill();
  }
  const wash = brush.createRadialGradient(-12, -9, 2, 0, 0, 64);
  wash.addColorStop(0, '#fff1e9');
  wash.addColorStop(1, '#eed1ce');
  spot(0, 0, 64, 64, 0, wash);
  brush.clip();
  for (let i = 0; i < 1900; i++)
    spot(
      random() * 128 - 64,
      random() * 128 - 64,
      random() * 0.75,
      0.37,
      random() * 3,
      i % 3 ? '#912b6312' : '#fff8ea70',
    );
  const violet = type === 2 || type === 1;
  const color = violet ? '#533779' : '#b23c69';
  function shape(x, y, angle, width, length) {
    brush.save();
    brush.translate(x, y);
    brush.rotate(angle);
    const outline = violet ? '#69429060' : '#bc437768';
    brush.lineCap = 'round';
    function stroke(w, c) {
      brush.strokeStyle = c;
      brush.lineWidth = w;
      brush.beginPath();
      brush.moveTo(-length / 2, 0);
      brush.lineTo(length / 2, 0);
      brush.stroke();
    }
    stroke(width + 1.5, outline);
    stroke(width, color);
    stroke(width * 0.78, violet ? '#69428d' : '#cc527a');
    for (let i = 0; i < 25; i++)
      spot(
        (random() - 0.5) * length,
        (random() - 0.5) * width * 0.67,
        0.3 + random() * 0.66,
        0.35,
        0,
        i % 2 ? '#ffbfd945' : '#32124544',
      );
    brush.restore();
  }
  const groups = [
    [-30, -28],
    [5, -42],
    [35, -19],
    [-43, 5],
    [-10, -7],
    [17, 9],
    [-18, 31],
    [6, 43],
    [42, 26],
  ];
  for (const [x, y] of groups) {
    const a = random() * Math.PI;
    if (type === 2) {
      shape(x, y, a, 4 + random(), 10 + random() * 5);
      if (random() > 0.5) shape(x - 8 * Math.sin(a), y + 8 * Math.cos(a), a + 0.17, 4.3, 9);
    } else {
      const n = [2, 4, 0, 1][type];
      for (let j = 0; j < n; j++) {
        const d = (j - (n - 1) / 2) * 7;
        shape(
          x + Math.cos(a) * d,
          y + Math.sin(a) * d,
          a + Math.PI / 2,
          6.1,
          type === 0 ? 1.5 : 0.4,
        );
      }
    }
  }
  fields.set(type, layer);
  return layer;
}
function field(x, y, type, r) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r + 2, 0, Math.PI * 2);
  ctx.fillStyle = ink;
  ctx.fill();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(fieldMaster(type), x - r, y - r, 2 * r, 2 * r);
  ctx.restore();
}
