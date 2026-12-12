'use strict';
const canvas = document.getElementById('game');
let ctx = canvas.getContext('2d', { alpha: false });
const statusLine = document.getElementById('status');
const ink = '#202b40',
  dark = '#141f34',
  mid = '#3c516b',
  edge = '#738ba1',
  fog = '#b2c7ce',
  paper = '#fff4d6',
  white = '#fffcee',
  gold = '#ffcc69',
  rust = '#b96840',
  red = '#e47c66',
  teal = '#5fc3aa',
  sea = '#307b7c',
  jade = '#2d6066',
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
  canvas.width = 2 * W;
  canvas.height = 2 * H;
  ctx.setTransform(2, 0, 0, 2, 0, 0);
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
  depth(x + 1, y + 3, w, h, '#10203771', 4);
  depth(x, y, w, h, dark, 4);
  depth(x + 1, y + 1, w - 2, h - 2, b, 3);
  depth(x + 2, y + 3, w - 4, h - 5, c, 2);
}
function sprite(rows, x, y, pal) {
  rows.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) if (pal[row[i]]) rect(x + i, y + j, 1, 1, pal[row[i]]);
  });
}
// Five-pixel lettering. Each pair of hex digits is a column, low bit at the top.
const glyphs = {
  A: '7e0909097e',
  B: '7f49494936',
  C: '3e41414122',
  D: '7f4141221c',
  E: '7f49494941',
  F: '7f09090901',
  G: '3e4141497a',
  H: '7f0808087f',
  I: '417f41',
  J: '204040403f',
  K: '7f08142241',
  L: '7f40404040',
  M: '7f020c027f',
  N: '7f0408107f',
  O: '3e4141413e',
  P: '7f09090906',
  Q: '3e4151215e',
  R: '7f09192946',
  S: '2649494932',
  T: '01017f0101',
  U: '3f4040403f',
  V: '1f2040201f',
  W: '7f2010207f',
  X: '6314081463',
  Y: '0304780403',
  Z: '6151494543',
  a: '2054545478',
  b: '7f444438',
  c: '38444444',
  d: '3844447f',
  e: '3854545418',
  f: '087e0901',
  g: '4854543c',
  h: '7f040478',
  i: '7d',
  j: '20403d',
  k: '7f102844',
  l: '3f40',
  m: '7c04780478',
  n: '7c040478',
  o: '38444438',
  p: '7c141408',
  q: '0814147c',
  r: '7c080404',
  s: '48545424',
  t: '043f4440',
  u: '3c40407c',
  v: '1c2040201c',
  w: '3c4030403c',
  x: '4428102844',
  y: '4c50503c',
  z: '4464544c44',
  0: '3e4549513e',
  1: '427f40',
  2: '624951514e',
  3: '2241494936',
  4: '1814127f10',
  5: '2745454539',
  6: '3e49494932',
  7: '0101710907',
  8: '3649494936',
  9: '264949493e',
  ' ': '000000',
  '!': '5f',
  '?': '0201510906',
  '.': '60',
  ',': '4030',
  ':': '36',
  '-': '08080808',
  '+': '08083e0808',
  '/': '6010080403',
  "'": '03',
  '(': '1c2241',
  ')': '41221c',
  '%': '6313086463',
  '>': '41221408',
  '<': '08142241',
  '&': '3649552250',
  '=': '14141414',
  '#': '147f147f14',
  '"': '030003',
  '|': '7f',
  '*': '14083e0814',
  '·': '0808',
  _: '40404040',
};
const letters = Object.fromEntries(
  Object.entries(glyphs).map(([key, str]) => {
    const dots = [];
    for (let i = 0; i < str.length; i += 2) {
      const col = parseInt(str.slice(i, i + 2), 16);
      for (let j = 0; j < 7; j++) if (col & (1 << j)) dots.push([i / 2, j]);
    }
    return [key, { w: str.length / 2 + 1, dots }];
  }),
);
const glyph = (c) => letters[c] || letters['?'];
const width = (txt, s = 1) =>
  Math.max(0, ([...String(txt)].reduce((sum, c) => sum + glyph(c).w, 0) - 1) * s);
function text(txt, x, y, c = white, s = 1, align = 'left') {
  x = round(x - (align === 'center' ? width(txt, s) / 2 : align === 'right' ? width(txt, s) : 0));
  y = round(y);
  ctx.fillStyle = c;
  for (const ch of String(txt)) {
    const g = glyph(ch);
    for (const [i, j] of g.dots) ctx.fillRect(x + i * s, y + j * s, s, s);
    x += g.w * s;
  }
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
  lines.forEach((row, i) => text(row, x, y + i * (7 * s + gap), c, s, align));
  return lines.length * (7 * s + gap);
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
