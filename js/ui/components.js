'use strict';
let buttons = [],
  cursor = null,
  focusId = '',
  notice = '',
  noticeEnd = 0,
  announce = '',
  view = 'title';
let S = null,
  activity = null,
  dialog = null,
  choice = 0,
  selected = 0,
  quiet = false,
  pad = false,
  guideReturn = 'title';
const inside = (p, b) => p && p.x >= b.x && p.x < b.x + b.w && p.y >= b.y && p.y < b.y + b.h;
function hit(id, x, y, w, h, fn) {
  const target = { id, x, y, w, h, fn };
  buttons.push(target);
  const hover = inside(cursor, target) || focusId === id;
  if (focusId === id) {
    rect(x - 2, y - 2, w + 4, 1, white);
    rect(x - 2, y + h + 1, w + 4, 1, white);
    rect(x - 2, y - 2, 1, h + 4, white);
    rect(x + w + 1, y - 2, 1, h + 4, white);
  }
  return hover;
}
function btn(id, x, y, w, h, fn, kind = '', s = 1, title = id) {
  const hover = hit(id, x, y, w, h, fn),
    darkText = ['gold', 'mint', 'light'].includes(kind);
  const [base, hi, lo] =
    kind === 'gold'
      ? [gold, '#ffe6a4', rust]
      : kind === 'mint'
        ? [teal, '#abeaca', sea]
        : kind === 'light'
          ? [paper, white, '#c0a478']
          : kind === 'warn'
            ? ['#a84d43', red, '#6a3945']
            : [mid, '#6e8ba2', '#2b3d59'];
  rect(x, y + 2, w, h - 2, lo);
  rect(x, y, w, h - 3, hover ? hi : base);
  if (hover) rect(x, y, 3, h - 3, gold);
  text(title, x + w / 2, y + (h - 7 * s) / 2 - 1, darkText ? ink : white, s, 'center', w - 8);
}
function badgeText(txt, x, y, bg = jade, c = white) {
  depth(x, y, width(txt) + 10, 13, bg, 2);
  text(txt, x + 5, y + 3, c);
}
function notify(msg) {
  if (notice === msg && t < noticeEnd) return;
  notice = msg;
  noticeEnd = t + 2200;
  announce = msg;
}
function toast() {
  if (t > noticeEnd || !notice || view !== 'play') return;
  const w = Math.min(W - 10, width(notice) + 22);
  depth((W - w) / 2, 36, w, 21, dark, 4);
  text(notice, W / 2, 43, gold, 1, 'center', w - 12);
}
function backdrop(strength = '#101c32aa') {
  rect(0, 0, W, H, strength);
}
function sheet(w, h, head, sub = '') {
  const x = round((W - w) / 2),
    y = round((H - h) / 2);
  panel(x, y, w, h, paper, '#507f90');
  rect(x + 3, y + 3, w - 6, 31, ink);
  rect(x + 3, y + 34, w - 6, 3, sea);
  rect(x + 3, y + 34, 34, 3, teal);
  text(head, x + 13, y + 12, white, 2, 'left', w - 26 - (sub ? width(sub) + 10 : 66));
  if (sub) right(sub, x + w - 13, y + 15, gold);
  return { x, y, w, h, cx: x + w / 2 };
}
function header() {
  rect(0, 0, W, 29, ink);
  rect(0, 29, W, 2, dark);
  rect(0, 30, W, 1, '#4c717c');
  speakerPortrait(S.hero, 4, 3, 23, 23);
  text(room(S.x, S.y), 31, 5, paper);
  text(clock(), 31, 16, teal);
  const u = round(W / 2) - 33;
  text(S.xp + ' XP', u, 5, gold);
  for (let i = 0; i < 3; i++) star(u + 5 + i * 13, 20, i < S.pins.length ? gold : mid);
  if (W > 440) {
    const a = W - 213;
    for (let i = 0; i < steps().length; i++)
      rect(a + i * 8, 12, 6, 6, i < S.stage ? teal : i === S.stage ? gold : mid);
  }
  btn('Notebook', W - 117, 2, 65, 26, () => go('journal'));
  btn('Menu', W - 50, 2, 46, 26, () => go('menu'));
}
function hud() {
  header();
  const o = nearby(),
    y = H - 36,
    ww = W - 94;
  rect(0, H - 39, W, 39, ink);
  rect(0, H - 39, W, 1, edge);
  const active = hit('Follow objective', 4, y, ww, 33, walkGoal);
  depth(4, y, ww, 32, active ? mid : '#2b3c54');
  const caption = destination ? 'Stop' : o?.id === objective() ? 'Use' : 'Go';
  depth(8, y + 4, 35, 24, destination ? red : gold, 3);
  center(caption, 25, y + 12, ink);
  text('STEP ' + (S.stage + 1) + '/' + steps().length, 50, y + 4, teal);
  text(goalText[objective()], 50, y + 18, white, 1.05, 'left', ww - 52);
  btn(
    o ? o.label : 'Map',
    W - 86,
    y,
    82,
    33,
    o ? () => interact(o) : () => go('map'),
    o ? 'mint' : '',
  );
  if (pad) {
    for (const [d, u, v, sym] of [
      ['left', 0, 1, '<'],
      ['up', 1, 0, '^'],
      ['down', 1, 1, 'v'],
      ['right', 2, 1, '>'],
    ]) {
      const x = 10 + u * 31,
        yy = H - 111 + v * 31;
      const on = hit('Move ' + d, x, yy, 30, 30, () => {
        steer(d);
        held = [];
      });
      depth(x, yy, 30, 30, on ? '#446674e8' : '#253553b8', 4);
      for (let i = 0; i < 6; i++) {
        const p = 15 + (sym === '^' || sym === '<' ? -1 : 1) * (4 - i);
        if (u === 1) rect(x + 15 - i, yy + p, 2 * i + 1, 1, white);
        else rect(x + p, yy + 15 - i, 1, 2 * i + 1, white);
      }
    }
  }
  toast();
}
