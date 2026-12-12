'use strict';
let mapImage;
// Equipment above a counter can hide the feet of someone walking behind it.
const raised = objects.filter((o) =>
  ['island', 'cart', 'sink', 'locker', 'receive', 'spin', 'report', 'hatch'].includes(o.art),
);
function foreground(x, y) {
  for (const o of raised) {
    const top = o.y * T;
    if (y < top - T || y > top || x + 11 < o.x * T || x - 11 > (o.x + o.w) * T) continue;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x - 11, top - T, 22, T + 3);
    ctx.clip();
    drawObject(o);
    detailFixtures([o]);
    ctx.restore();
  }
}
function scene() {
  if (!mapImage) {
    mapImage = document.createElement('canvas');
    mapImage.width = 2 * mapW;
    mapImage.height = 2 * mapH;
    const main = ctx;
    ctx = mapImage.getContext('2d');
    ctx.scale(2, 2);
    building();
    ctx = main;
  }
  const f = motion ? clamp((t - motion.start) / motion.duration, 0, 1) : 1;
  const X = (motion ? motion.x + (S.x - motion.x) * f : S.x) * T + T / 2,
    Y = (motion ? motion.y + (S.y - motion.y) * f : S.y) * T + 21;
  const z = Math.max(1, W / mapW, (H - 72) / mapH),
    vw = W / z,
    vh = H / z;
  // Look a little farther north near the benches to keep room signs below the HUD.
  const headroom = clamp((8 * T - Y) / 3, 0, 18);
  cam = {
    z,
    x: round(clamp(X - vw / 2, 0, Math.max(0, mapW - vw))),
    y: round(clamp(Y - 9 - headroom - vh / 2, -35 / z, mapH - vh + 39 / z)),
  };
  ctx.save();
  ctx.scale(z, z);
  ctx.translate(-cam.x, -cam.y);
  ctx.drawImage(mapImage, 0, 0, mapW, mapH);
  indicators();
  const open = S.stage >= 2 && !equipped();
  for (const j of [0, 1]) {
    const x = (7 + j) * T,
      y = 15 * T;
    if (!open) {
      rect(x, y, 24, 24, mid);
      rect(x + 1, y + 1, 22, 21, trim);
      rect(x + 4, y + 4, 16, 10, glass);
      rect(x + 4, y + 4, 16, 2, blue);
    }
    if (!open) {
      line(x + 5, y + 12, x + 11, y + 6, '#8caac2');
      rect(x + 5, y + 2, 13, 1, fog);
      rect(x + (j ? 2 : 20), y + 12, 2, 6, porcelain);
    } else for (let index = 0; index < 4; index++) rect(x, y + 4 + 4 * index, 24, 1, trim);
    rect(x, y + 19, 24, 2, open ? teal : red);
  }
  if (!equipped()) {
    rect(9 * T, 12 * T, 24, 48, mid);
    for (let j = 0; j < 2; j++) {
      rect(9 * T + 2, (12 + j) * T + 1, 20, 22, trim);
      rect(9 * T + 6, (12 + j) * T + 5, 12, 12, glass);
    }
    rect(9 * T + 3, 13 * T - 2, 18, 3, red);
  }
  avatar(S.caseId ? 7 : 6, 3 * T, 20 * T + 5, 1);
  rect(3 * T - 15, 20 * T + 23, 30, 2, '#bfdce1');
  rect(3 * T - 11, 20 * T + 23, 17, 1, '#ebf0df');
  for (const n of badges)
    if (available(n)) {
      pin(n.x * T + 12, n.y * T + 11 + round(Math.sin(anim / 400 + n.x)));
      if (anim % 1800 < 680) sparkle(n.x * T + 19, n.y * T + 4, white, 1);
    }
  let ax = S.x,
    ay = S.y;
  for (const d of path) {
    ax += directions[d][0];
    ay += directions[d][1];
    depth(ax * T + 9, ay * T + 9, 6, 6, sea, 1);
    rect(ax * T + 10, ay * T + 10, 4, 4, white);
  }
  const actors = people.map((p) => ({
    x: p.x * T + 12,
    y: p.y * T + 21,
    id: p.actor,
    dir: 'down',
    gear: p.actor === 9 ? 3 : 0,
  }));
  actors.push({ x: X, y: Y, id: S.hero, dir: S.face, gear: equipped() ? 3 : 0, player: true });
  actors.sort((a, b) => a.y - b.y);
  for (const a of actors) {
    oval(a.x, a.y, 10, 3, '#26334d42');
    if (a.player) {
      oval(X, Y, 10, 3, sea);
      oval(X, Y, 8, 2, '#a8eacb');
    }
    person(
      a.id,
      a.x,
      a.y,
      a.dir,
      a.player && motion && !reduced ? Math.floor(anim / 86) % 4 : 0,
      a.gear,
    );
    if (a.player) foreground(a.x, a.y);
  }
  ctx.restore();
  if (view !== 'play') return;
  const goal = locate(objective());
  const gx = ((goal.x + goal.w / 2) * T - cam.x) * z,
    gy = (goal.y * T - cam.y) * z;
  const targetY = gy + (goal.h * T * z) / 2;
  const symbol =
    gx < 0 ? 'left' : gx > W ? 'right' : targetY < 31 ? 'up' : targetY > H - 39 ? 'down' : '!';
  const anchorY = symbol === '!' ? gy - (goal.art ? 15 : 27) * z : targetY;
  const mx = clamp(gx, 13, W - 13);
  const top = notice && t <= noticeEnd && Math.abs(mx - W / 2) < width(notice) / 2 + 22 ? 70 : 47;
  const bottom = pad && mx < 114 ? H - 126 : H - 54;
  const my = clamp(anchorY, top, bottom) + (reduced ? 0 : round(Math.sin(anim / 240) * 1.5));
  marker(mx, my, symbol);
  hit('Walk to ' + goal.label, mx - 12, my - 12, 24, 26, () => walkTo(goal));
}
function marker(x, y, c) {
  depth(x - 8, y - 9, 17, 17, dark, 4);
  depth(x - 7, y - 8, 15, 15, gold, 3);
  rect(x - 4, y - 7, 9, 1, paper);
  if (c === '!') {
    for (let j = 0; j < 4; j++) rect(x - 3 + j, y + 7 + j, 7 - j * 2, 1, ink);
    center(c, x, y - 4, ink);
  } else {
    const [dx, dy] = directions[c];
    rect(x - 2 * dx - (dx ? 2 : 1), y - 1 - 2 * dy - (dy ? 2 : 1), dx ? 5 : 3, dy ? 5 : 3, ink);
    for (let i = 0; i <= 4; i++)
      rect(
        x + dx * (4 - i) - (dy ? i : 0),
        y - 1 + dy * (4 - i) - (dx ? i : 0),
        dy ? 2 * i + 1 : 1,
        dx ? 2 * i + 1 : 1,
        ink,
      );
  }
}

// Canvas UI. Every target has a label and supports pointer, touch and keyboard activation.
