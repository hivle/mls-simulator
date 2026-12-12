'use strict';
const directions = { up: [0, -1], left: [-1, 0], right: [1, 0], down: [0, 1] };
const keys = {
  ArrowUp: 'up',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  ArrowDown: 'down',
  KeyW: 'up',
  KeyA: 'left',
  KeyD: 'right',
  KeyS: 'down',
};
let held = [],
  pending = '',
  path = [],
  destination = null,
  motion = null,
  cam = { x: 0, y: 0, z: 1 };
const gap = (x, y, o) =>
  Math.abs(x - clamp(x, o.x, o.x + o.w - 1)) + Math.abs(y - clamp(y, o.y, o.y + o.h - 1));
function walkable(x, y) {
  const k = tile(x, y);
  if (k === 'G') return equipped();
  if (k === 'D') return S.stage >= 2 && !equipped();
  return (k === '.' || k === '+') && !people.some((p) => p.x === x && p.y === y);
}
function hintsForDoor() {
  return equipped()
    ? 'Change out of PPE at the sink before leaving.'
    : S.stage < 2
      ? 'Check in with the ER team first.'
      : 'Use the PPE lockers in Staff Entry.';
}
function available(o) {
  return !o.id.startsWith('badge') || !S.pins.includes(o.id);
}
function nearby() {
  if (!S) return null;
  const [dx, dy] = directions[S.face];
  const near = places.filter((o) => available(o) && gap(S.x, S.y, o) <= 1);
  return (
    near.find((o) => o.id === objective()) ||
    near.find((o) => !gap(S.x + dx, S.y + dy, o)) ||
    near[0]
  );
}
function faceTo(o) {
  const dx = clamp(S.x, o.x, o.x + o.w - 1) - S.x,
    dy = clamp(S.y, o.y, o.y + o.h - 1) - S.y;
  if (dx || dy) S.face = dx ? (dx < 0 ? 'left' : 'right') : dy < 0 ? 'up' : 'down';
}
// Breadth-first search stops at an open adjacent square, not inside a desk or a person.
function routeTo(o) {
  const queue = [{ x: S.x, y: S.y, via: [] }],
    seen = new Set([S.y * cols + S.x]);
  for (let i = 0; i < queue.length; i++) {
    const { x, y, via } = queue[i];
    if (gap(x, y, o) <= (o.id ? 1 : 0)) return via;
    for (const [dir, [a, b]] of Object.entries(directions)) {
      const nx = x + a,
        ny = y + b,
        k = ny * cols + nx;
      if (seen.has(k) || !walkable(nx, ny)) continue;
      seen.add(k);
      queue.push({ x: nx, y: ny, via: via.concat(dir) });
    }
  }
  return null;
}
function stopWalk() {
  path = [];
  destination = null;
  pending = '';
  held = [];
}
function walkTo(o) {
  stopWalk();
  const found = routeTo(o);
  if (!found) {
    const sealed = o.y < 10 || (o.y < 15 && o.x > 9);
    notify(
      sealed && S.stage >= steps().indexOf('bed')
        ? 'The lab is closed for this shift.'
        : hintsForDoor(),
    );
    return;
  }
  path = found;
  destination = o;
  move();
}
function walkGoal() {
  if (destination) stopWalk();
  else walkTo(locate(objective()));
}
function step(dir) {
  S.face = dir;
  const [dx, dy] = directions[dir],
    x = S.x + dx,
    y = S.y + dy;
  if (!walkable(x, y)) {
    if (['D', 'G'].includes(tile(x, y))) notify(hintsForDoor());
    return;
  }
  motion = { x: S.x, y: S.y, start: t, duration: reduced ? 76 : 135 };
  S.x = x;
  S.y = y;
}
function move() {
  if (view !== 'play') return;
  if (motion && t - motion.start < motion.duration) return;
  motion = null;
  if (pending || held.length) {
    const d = pending || held.at(-1);
    pending = '';
    step(d);
    return;
  }
  if (path.length) {
    step(path.shift());
    return;
  }
  if (destination) {
    const o = destination;
    destination = null;
    if (o.id && gap(S.x, S.y, o) <= 1) interact(o);
    else checkpoint();
  }
}
function steer(d) {
  if (view !== 'play') return;
  path = [];
  destination = null;
  held = held.filter((k) => k !== d).concat(d);
  pending = d;
  move();
}
function tapFloor(px, py) {
  if (view !== 'play') return;
  const x = (px / cam.z + cam.x) / T,
    y = (py / cam.z + cam.y) / T;
  const gx = Math.floor(x),
    gy = Math.floor(y);
  const o =
    places.find((p) => available(p) && !gap(gx, gy, p)) ||
    places.find(
      (p) =>
        p.actor !== undefined && Math.abs(p.x + 0.5 - x) < 0.44 && p.y - y > 0 && p.y - y < 0.65,
    ) ||
    places.find((p) => p.art && p.y === gy + 1 && gx >= p.x && gx < p.x + p.w && y > gy + 0.36);
  if (o) return walkTo(o);
  if (walkable(gx, gy)) walkTo({ x: gx, y: gy, w: 1, h: 1 });
  else if (['G', 'D'].includes(tile(gx, gy))) notify(hintsForDoor());
  else {
    stopWalk();
    notify('Pick a clear floor tile.');
  }
}
