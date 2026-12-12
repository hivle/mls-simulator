'use strict';
const canvas = document.getElementById('game');
let ctx = canvas.getContext('2d', { alpha: false });
const statusLine = document.getElementById('status');
const ink = '#112f41',
  dark = '#0b2135',
  mid = '#294e63',
  edge = '#63899b',
  fog = '#abcbda',
  paper = '#eef3ea',
  white = '#fff9eb',
  gold = '#ffc459',
  rust = '#b96840',
  red = '#e47c66',
  teal = '#52c9bc',
  sea = '#147478',
  jade = '#11565f',
  lilac = '#afa2ce',
  blue = '#74abe2';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)),
  round = Math.round;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let W = 480,
  H = 300,
  t = 0,
  anim = 0;
function resize() {
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  const scale = Math.max(0.1, Math.min(w / 320, h / 298, Math.max(w / 500, h / 485)));
  // The interface still uses logical pixels. Art has two pixels per logical unit.
  W = round(w / scale);
  H = round(h / scale);
  const density = clamp(Math.ceil(scale * (window.devicePixelRatio || 1)), 2, 4);
  canvas.width = density * W;
  canvas.height = density * H;
  ctx.setTransform(density, 0, 0, density, 0, 0);
  ctx.imageSmoothingEnabled = false;
}
function rect(x, y, w, h, c) {
  if (w > 0 && h > 0) {
    ctx.fillStyle = c;
    ctx.fillRect(round(x), round(y), round(w), round(h));
  }
}
function depth(x, y, w, h, c, r = 2) {
  if (w <= 0 || h <= 0) return;
  // Shape silhouettes on a half-unit grid, keeping flat fills and crisp steps.
  r = Math.min(r, w / 2, h / 2);
  if (r <= 0) {
    rect(x, y, w, h, c);
    return;
  }
  ctx.fillStyle = c;
  ctx.fillRect(x, y + r, w, h - 2 * r);
  for (let i = 0; i < r; i += 0.5) {
    const d = r - i - 0.25;
    const inset = round(2 * (r - Math.sqrt(r * r - d * d))) / 2;
    ctx.fillRect(x + inset, y + i, w - 2 * inset, 0.5);
    ctx.fillRect(x + inset, y + h - i - 0.5, w - 2 * inset, 0.5);
  }
}
function line(x, y, u, v, c, s = 1) {
  const n = Math.ceil(Math.max(Math.abs(u - x), Math.abs(v - y), 1) * 2);
  ctx.fillStyle = c;
  for (let i = 0; i <= n; i++)
    ctx.fillRect(
      round(2 * (x + ((u - x) * i) / n)) / 2,
      round(2 * (y + ((v - y) * i) / n)) / 2,
      s,
      s,
    );
}
function oval(x, y, rx, ry, c) {
  ctx.fillStyle = c;
  for (let i = -ry; i <= ry + 0.5; i += 0.5) {
    const d = (i - 0.25) / (ry + 0.5);
    const a = round((2 * rx + 1) * Math.sqrt(Math.max(0, 1 - d * d))) / 2;
    ctx.fillRect(x + 0.5 - a, y + i, a * 2, 0.5);
  }
}
function cross(x, y, s, c) {
  rect(x - s, y - s * 3, s * 2, s * 6, c);
  rect(x - s * 3, y - s, s * 6, s * 2, c);
}
function sparkle(x, y, c = gold, s = 2) {
  rect(x - s, y, 2 * s + 1, 1, c);
  rect(x, y - s, 1, 2 * s + 1, c);
}
function panel(x, y, w, h, c = ink, b = mid) {
  rect(x + 3, y + 4, w, h, '#0b213577');
  rect(x, y, w, h, b);
  rect(x + 2, y + 2, w - 4, h - 4, c);
}
function sprite(rows, x, y, pal) {
  rows.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) if (pal[row[i]]) rect(x + i, y + j, 1, 1, pal[row[i]]);
  });
}
// Text is drawn at display resolution, independently of the sprite grid.
function uiFont(scale) {
  const size = scale === 2 ? 17 : 11 * scale;
  return (scale >= 1.5 ? '700 ' : '600 ') + size + 'px "Segoe UI", Arial, sans-serif';
}
function width(value, s = 1) {
  ctx.font = uiFont(s);
  return Math.ceil(ctx.measureText(String(value)).width);
}
function text(value, x, y, c = white, s = 1, align = 'left', limit = 0) {
  const str = String(value);
  ctx.font = uiFont(s);
  ctx.fillStyle = c;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  const middle = y + 3.5 * s;
  if (limit > 0) ctx.fillText(str, x, middle, limit);
  else ctx.fillText(str, x, middle);
}
const center = (v, x, y, c = white, s = 1) => text(v, x, y, c, s, 'center');
const right = (v, x, y, c = white, s = 1) => text(v, x, y, c, s, 'right');
function wrap(str, w, s = 1) {
  const lines = [];
  let row = '';
  for (const word of str.split(' ')) {
    if (row && width(row + ' ' + word, s) > w) {
      lines.push(row);
      row = '';
    }
    row += (row ? ' ' : '') + word;
  }
  if (row) lines.push(row);
  return lines;
}
function paragraph(str, x, y, w, c = ink, s = 1, align = 'left', gap = 4) {
  const lines = wrap(str, w, s);
  const step = Math.ceil(11 * s) + Math.max(1, gap - 2);
  lines.forEach((row, i) => text(row, x, y + i * step, c, s, align, w));
  return lines.length * step;
}
function seed(n) {
  return () => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
    return n / 4294967296;
  };
}
function mix(list, rand) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
