'use strict';
// One diamond is 56 by 28 logical pixels. Heights are in screen pixels.
// Keeping projection and picking together lets the camera pan without changing a route.
const halfTile = 28,
  rise = 14;
function project(x, y) {
  return [(x - y) * halfTile, (x + y) * rise];
}
function worldAt(px, py) {
  const a = (px + cam.x) / halfTile,
    b = (py + cam.y) / rise;
  return [(b + a) / 2, (b - a) / 2];
}
function track(x, y, offset = 12) {
  const [u, v] = project(x, y);
  cam = { x: round(u - W / 2), y: round(v - H / 2 - offset), z: 1 };
}
function pixelFace(color, ...points) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(round(points[0]), round(points[1]));
  for (let k = 2; k < points.length; k += 2) ctx.lineTo(round(points[k]), round(points[k + 1]));
  ctx.closePath();
  ctx.fill();
}
const colorCache = new Map();
function tint(c, target, amount) {
  const key = c + target + amount;
  if (!colorCache.has(key)) colorCache.set(key, blend(c, target, amount));
  return colorCache.get(key);
}
// Draw a rectangular solid in the tile's local coordinate system.
function block(
  x,
  y,
  z,
  w,
  d,
  h,
  top,
  front = tint(top, '#16253c', 0.35),
  rightSide = tint(top, '#0e162e', 0.57),
) {
  const u = (x - y) * halfTile,
    v = (x + y) * rise - z;
  const a = w * halfTile,
    b = d * halfTile;
  const left = u - b,
    base = v + (a + b) / 2;
  pixelFace(front, left, v + b / 2 - h, left + a, base - h, left + a, base, left, v + b / 2);
  pixelFace(
    rightSide,
    left + a,
    base - h,
    u + a,
    v + a / 2 - h,
    u + a,
    v + a / 2,
    left + a,
    base,
  );
  pixelFace(top, u, v - h, u + a, v + a / 2 - h, left + a, base - h, left, v + b / 2 - h);
}
function glow(x, y, r, intensity = 0.45) {
  const light = ctx.createRadialGradient(x, y, 0, x, y, r);
  light.addColorStop(0, 'rgba(255,194,97,' + intensity + ')');
  light.addColorStop(1, 'rgba(255,165,62,0)');
  ctx.fillStyle = light;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}
function diamond(x, y, c, size = 28) {
  pixelFace(c, x - size, y, x, y - size / 2, x + size, y, x, y + size / 2);
}
function floorTile(x, y, color, warmth) {
  const level = clamp(round(warmth * 12), 0, 12);
  const tileColor = tint(color, '#ffdb99', level / 20);
  diamond(x, y, tint(tileColor, '#192136', 0.29), 29);
  diamond(x, y, tileColor, 27);
  pixelFace('#ffffff14', x - 26, y, x, y - 13, x, y - 12, x - 24, y + 1);
}
function castShadow(size = 1) {
  pixelFace(
    '#080e2359',
    -22 * size,
    0,
    0,
    -10 * size,
    34 * size,
    0,
    47 * size,
    10 * size,
    22 * size,
    21 * size,
    -5 * size,
    13 * size,
  );
}
function isoActor(id, face, step, gear, player = false) {
  oval(3, 1, 15, 5, '#06152760');
  if (player) {
    oval(0, 0, 15, 5, '#ebbe7199');
    oval(0, 0, 13, 4, '#162c39b0');
  }
  wardActor(id, face, step, gear);
}
function stageItem(queue, x, y, draw, order = 0) {
  const [u, v] = project(x, y);
  if (u - cam.x < -100 || u - cam.x > W + 100 || v - cam.y < -35 || v - cam.y > H + 105) return;
  queue.push({ u, v, draw, order: v + order });
}
function paintStage(queue) {
  for (const item of queue.sort((a, b) => a.order - b.order)) {
    ctx.save();
    ctx.translate(round(item.u), round(item.v));
    item.draw();
    ctx.restore();
  }
}
// Repaint only the player at partial opacity over occluding scenery.
// Unobstructed pixels match the first pass, leaving the walls unchanged.
function showThrough(x, y, id, face, phase, gear = 0) {
  const [u, v] = project(x, y);
  ctx.save();
  ctx.translate(round(u), round(v));
  ctx.globalAlpha = 0.58;
  wardActor(id, face, phase, gear);
  ctx.restore();
}
function wallPanel(axis, windowed = false) {
  if (axis === 'west') ctx.scale(-1, 1);
  block(-0.5, -0.5, 0, 1, 0.19, 53, '#83a3ae', '#39546c', '#192c43');
  block(-0.5, -0.31, 4, 1, 0.04, 5, '#284352');
  block(-0.5, -0.31, 17, 1, 0.04, 3, '#33999f');
  block(-0.5, -0.31, 47, 1, 0.04, 2, '#8ba5af');
  if (windowed) {
    block(-0.49, -0.3, 23, 0.98, 0.045, 21, '#526778', '#162c40');
    block(-0.44, -0.25, 25, 0.88, 0.035, 17, '#557180', '#274556');
    block(-0.39, -0.2, 26, 0.15, 0.02, 15, steel, '#3b5d6d');
    block(-0.2, -0.2, 26, 0.05, 0.02, 15, steel, '#50717b');
    block(-0.5, -0.25, 22, 1, 0.12, 2, '#89a6ac');
  }
}
// Each leaf is flush with its adjoining wall. Gate panels run along the other axis.
function wardDoor(west, first) {
  if (west) ctx.scale(-1, 1);
  block(-0.5, -0.48, 0, 1, 0.15, 53, '#91aab2', '#253e51');
  block(-0.46, -0.33, 1, 0.92, 0.045, 49, '#9bbbc2', '#577d8b');
  block(-0.44, -0.28, 4, 0.88, 0.02, 6, steel, '#3c5966');
  block(-0.37, -0.28, 24, 0.74, 0.02, 21, ink, ink);
  block(-0.33, -0.25, 25, 0.66, 0.02, 19, glass, '#274b60');
  block(-0.28, -0.22, 28, 0.14, 0.02, 15, steel, '#64929c');
  block(first ? 0.32 : -0.4, -0.25, 14, 0.09, 0.07, 12, white, '#f7e9cf');
  block(-0.32, -0.27, 17, 0.64, 0.035, 3, '#ba6254', red);
}
function floorLamp() {
  block(-0.18, -0.18, 0, 0.36, 0.36, 5, mid);
  rect(-2, -51, 4, 48, '#192b41');
  rect(-1, -50, 1, 43, steel);
  block(-0.16, -0.16, 40, 0.32, 0.32, 14, '#fff1b5', '#ffd071', '#ffb655');
  block(-0.23, -0.23, 54, 0.46, 0.46, 3, ink);
  glow(0, -46, 54, 0.56);
}
function isoPlant() {
  block(-0.23, -0.23, 0, 0.46, 0.46, 14, '#da9563', '#b45a41', '#783943');
  block(-0.28, -0.28, 12, 0.56, 0.56, 3, '#ecae78');
  for (const [x, y, c] of [
    [-13, -31, '#417a69'],
    [9, -36, '#26605b'],
    [-3, -42, '#57a079'],
    [15, -25, '#398772'],
    [-15, -21, '#72ab79'],
  ]) {
    silhouette(c, 0, -14, x - 5, y + 7, x, y, x + 5, y + 8);
  }
}
