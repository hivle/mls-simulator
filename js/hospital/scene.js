'use strict';
const hospitalProps = new Map();
for (const obj of objects) {
  for (let row = 0; row < obj.h; row++)
    for (let col = 0; col < obj.w; col++)
      hospitalProps.set((obj.y + row) * cols + obj.x + col, { obj, index: row * obj.w + col });
}
const wardLights = [
  [3, 18],
  [9, 16],
  [14, 18],
  [20, 17],
  [28, 18],
  [6, 21],
  [16, 21],
  [27, 21],
  [5, 12],
  [12, 13],
  [18, 9],
  [5, 4],
  [10, 6],
  [17, 4],
  [28, 4],
  [27, 12],
  [38, 17],
  [40, 11],
  [39, 5],
];
function wardLight(x, y) {
  let brightness = 0;
  for (const [a, b] of wardLights)
    brightness = Math.max(brightness, 1 - ((a - x) ** 2 + (b - y) ** 2) / 13);
  return brightness;
}
// Only perimeter walls have windows.
function wardPanel(x, y, west) {
  if (y === 19 && x > 0) {
    // Fixed cutaway on the audience side of the concourse.
    block(-0.5, -0.5, 0, 1, 0.19, 15, '#879fac', '#3c586c', '#20384b');
    block(-0.5, -0.31, 8, 1, 0.04, 2, '#499499');
    block(-0.5, -0.31, 1, 1, 0.04, 3, '#263f54');
    return;
  }

  const pane = (x === 0 || y === 0) && (x + y) % 11 === 5;
  wallPanel(west ? 'west' : 'north', pane);
  if (pane || west) return;
  if (y === 15 && [6, 18, 29, 37].includes(x)) {
    block(-0.31, -0.29, 38, 0.62, 0.12, 6, steel, ink);
    block(-0.26, -0.16, 39, 0.52, 0.04, 3, paper, '#ffe3ac');
    glow(6, -43, 30, 0.34);
  } else if (y === 15 && [9, 22, 32].includes(x)) {
    block(-0.38, -0.3, 27, 0.76, 0.06, 13, steel, ink);
    block(-0.31, -0.22, 34, 0.13, 0.02, 4, teal, teal);
    block(-0.11, -0.22, 36, 0.4, 0.02, 1, paper, paper);
    block(-0.11, -0.22, 33, 0.3, 0.02, 1, fog, fog);
  }
}
function wardTile(x, y, queue) {
  const [u, v] = project(x, y),
    code = tile(x, y);
  if (u - cam.x < -36 || u - cam.x > W + 36 || v - cam.y < -20 || v - cam.y > H + 80) return;
  const closed = 'GD'.includes(code) && !walkable(x, y);
  const glowLevel = wardLight(x, y);
  let base =
    x > 33
      ? '#50636d'
      : y >= 20
        ? '#85665c'
        : y > 14
          ? '#52657b'
          : x > 23
            ? y > 8
              ? '#645171'
              : '#436875'
            : '#426077';
  floorTile(u, v, base, glowLevel * (y < 15 ? 0.28 : 0.58));
  if (code === '#' || closed) {
    const west = x === 0 || (tile(x, y - 1) === '#' && tile(x, y + 1) === '#');
    const fullWall = y === 0 || x === 0 || y === 15 || y === 19 || closed;
    stageItem(queue, x, y, () => {
      if (!fullWall) {
        block(-0.5, -0.5, 0, 1, 1, 13, '#547284', '#25405a');
        return;
      }
      if (closed) wardDoor(code === 'G', code === 'G' ? y === 12 : x === 7);
      else wardPanel(x, y, west);
    });
  } else if (code === '=') {
    const data = hospitalProps.get(y * cols + x);
    if (data?.obj.art === 'bed') {
      const bed = data.obj;
      if (data.index === 0)
        stageItem(queue, bed.x + 0.5, bed.y + 0.5, () => patientBed(6 + S.caseId));
      return;
    }
    stageItem(queue, x, y, () => {
      isoFixture(data?.obj.art || 'shelf', data?.index ?? x);
    });
  } else if (code === 'D' || code === 'G' || code === '+') diamond(u, v, teal, 10);
}
function scene() {
  const f = motion ? clamp((t - motion.start) / motion.duration, 0, 1) : 1;
  const x = motion ? motion.x + (S.x - motion.x) * f : S.x,
    y = motion ? motion.y + (S.y - motion.y) * f : S.y;
  const phase = motion && !reduced ? gaitPhase(motion.x, motion.y, f) : null;
  track(x, y, 15);
  const queue = [];
  ctx.save();
  ctx.translate(-cam.x, -cam.y);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) wardTile(i, j, queue);
  let ax = S.x,
    ay = S.y;
  for (const d of path) {
    ax += directions[d][0];
    ay += directions[d][1];
    const [u, v] = project(ax, ay);
    diamond(u, v, gold, 5);
  }
  for (const n of badges)
    if (available(n))
      stageItem(queue, n.x, n.y, () => {
        glow(0, -26, 26);
        pin(0, -27 + round(Math.sin(anim / 400)));
      });
  for (const a of people)
    stageItem(queue, a.x, a.y, () =>
      isoActor(
        a.actor,
        Math.abs(x - a.x) + Math.abs(y - a.y) <= 1.1 && x - y > a.x - a.y ? 'right' : 'down',
        null,
        a.actor === 9 ? 3 : 0,
      ),
    );
  stageItem(queue, x, y, () => isoActor(S.hero, S.face, phase, equipped() ? 3 : 0, true), 1);
  paintStage(queue);
  showThrough(x, y, S.hero, S.face, phase, equipped() ? 3 : 0);
  for (const [a, b] of wardLights) {
    const [u, v] = project(a, b);
    if (u > cam.x - 110 && u < cam.x + W + 110 && v > cam.y - 110 && v < cam.y + H + 110)
      glow(u, v - 8, 97, 0.09);
  }
  ctx.restore();
  if (view !== 'play') return;
  for (const o of places) {
    if (!available(o)) continue;
    const [u, v] = project(o.x + (o.w - 1) / 2, o.y + (o.h - 1) / 2);
    const px = u - cam.x,
      py = v - cam.y;
    if (px < 0 || px > W || py < 47 || py > H + 5) continue;
    if (o.art === 'bed') hit('Visit patient', px - 42, py - 49, 84, 58, () => walkTo(o));
    if (o.actor !== undefined || o.id.startsWith('badge'))
      hit('Visit ' + o.label, px - 12, py - 64, 24, 65, () => walkTo(o));
    if (
      o.art &&
      Math.abs(px - W / 2) > width(o.label) / 2 + 22 &&
      px > width(o.label) / 2 + 6 &&
      px < W - width(o.label) / 2 - 6 &&
      py > 97 &&
      py < H - 12
    ) {
      const size = width(o.label) + 12;
      rect(px - size / 2, py - 64, size, 13, '#102438ed');
      center(o.label, px, py - 61, paper);
      hit('Inspect ' + o.label, px - size / 2, py - 64, size, 24, () => walkTo(o));
    }
  }
  const goal = locate(objective());
  const [a, b] = project(goal.x + (goal.w - 1) / 2, goal.y + (goal.h - 1) / 2);
  const gx = a - cam.x,
    gy = b - cam.y - 71,
    targetY = b - cam.y;
  const symbol =
    gx < 0 ? 'left' : gx > W ? 'right' : targetY < 31 ? 'up' : targetY > H - 39 ? 'down' : '!';
  const anchorY = symbol === '!' ? gy - 8 : targetY;
  let mx = clamp(gx, 13, W - 13);
  const top = notice && t <= noticeEnd && Math.abs(mx - W / 2) < width(notice) / 2 + 22 ? 70 : 47;
  // If the header leaves no space above a speaker, put the marker beside them.
  if (goal.actor !== undefined && symbol === '!' && anchorY < top + 7)
    mx = clamp(gx + (gx < W / 2 ? 30 : -30), 13, W - 13);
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
