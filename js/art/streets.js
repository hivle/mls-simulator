'use strict';
// Facades use the same ground coordinates as the indoor maps.
// The front steps double as destinations for navigation and picking.
const streetWidth = 32,
  streetHeight = 29;
const addresses = Object.keys(locations).map((place, i) => ({
  place,
  x: 5 + (i % 3) * 10,
  y: 6 + Math.floor(i / 3) * 9,
}));
function restricted(place) {
  return (place === 'archive' && !found('meet')) || (place === 'depot' && !found('dispatch'));
}
function outsideDoor(place) {
  const door = addresses.find((d) => d.place === place);
  Object.assign(inquiry, {
    place: 'street',
    target: null,
    route: [],
    walk: null,
    x: door.x,
    y: door.y + 1,
    card: null,
    face: 'down',
  });
}
function streetFeature(x, y) {
  const col = x % 10,
    row = y % 9;
  if (col >= 3 && col <= 7 && row >= 2 && row <= 5) return 'building';
  if (col === 2 && row === 6) return 'lamp';
  if (col === 8 && (row === 4 || row === 6)) return 'tree';
  if (row === 1 && col === 2) return 'tree';
  return '';
}
function facade(place, section, day) {
  const warm = day ? '#85adc0' : '#efb564';
  const tileColor = {
    print: '#638c99',
    quality: '#48718c',
    market: '#a44f42',
    fuel: '#d05232',
    flat: '#7b4745',
    library: '#7f615e',
    cafe: '#733841',
    archive: '#668389',
    depot: '#53506c',
  }[place];
  const levels = ['flat', 'print', 'quality', 'archive'].includes(place) ? 2 : 1;
  for (let i = 0; i < levels; i++) {
    const z = i * 45;
    block(-0.5, -0.5, z, 1, 1, 45, tileColor, tileColor, tint(tileColor, dark, 0.45));
    if (section === 0 && i === 0) {
      block(-0.36, 0.5, 0, 0.72, 0.05, 37, mid, dark);
      block(-0.28, 0.56, 3, 0.55, 0.035, 30, glass, warm);
      block(-0.04, 0.6, 3, 0.07, 0.03, 30, ink);
    } else {
      block(-0.42, 0.5, z + 10, 0.84, 0.03, 27, dark, dark);
      for (const a of [-0.36, 0.04]) block(a, 0.54, z + 12, 0.32, 0.02, 23, steel, warm);
      block(-0.43, 0.47, z + 8, 0.89, 0.17, 3, steel);
    }
    if (section === 2) block(0.51, -0.37, z + 13, 0.04, 0.7, 20, glass, trim, glass);
  }
  block(-0.5, -0.5, 45 * levels, 1, 1, 4, steel);
  block(-0.5, 0.52, 35, 1, 0.47, 4, ['cafe', 'market', 'fuel'].includes(place) ? red : sea);
  if (section % 2 === 0 && !day) glow(0, -19, 43, 0.25);
}
function streetRoute(place) {
  const door = addresses.find((d) => d.place === place);
  const route = townRoute(door.x, door.y);
  if (route) Object.assign(inquiry, { walk: null, route, target: place, last: t });
}
function drawStreet() {
  const q = inquiry,
    [a, b] = q.walk || [q.x, q.y],
    queue = [],
    day = found('victory');
  track(a, b, 12);
  ctx.save();
  ctx.translate(-cam.x, -cam.y);
  for (let y = 0; y < streetHeight; y++)
    for (let x = 0; x < streetWidth; x++) {
      const [u, v] = project(x, y);
      if (u - cam.x < -65 || u - cam.x > W + 65 || v - cam.y < -30 || v - cam.y > H + 115)
        continue;
      const road = x % 10 === 0 || y % 9 === 0;
      const col = road ? '#222b40' : y % 9 === 6 ? '#786052' : '#3d4c63';
      floorTile(u, v, day ? tint(col, '#ffe4b0', 0.32) : col, y % 9 === 6 ? 0.48 : 0);
      if (road && (x + y) % 2 === 0) {
        const k = x % 10 === 0 ? -1 : 1;
        pixelFace(
          '#d9af64',
          u - 8,
          v - k * 4,
          u + 8,
          v + k * 4,
          u + 8,
          v + k * 4 + 2,
          u - 8,
          v - k * 4 + 2,
        );
      }
      const feature = streetFeature(x, y);
      if (feature === 'lamp' || feature === 'tree')
        stageItem(queue, x, y, () => {
          castShadow();
          if (feature === 'lamp') floorLamp();
          else {
            block(-0.1, -0.1, 0, 0.2, 0.2, 26, '#714239');
            for (let i = 0; i < 3; i++) {
              const r = 0.47 - i * 0.1;
              block(-r, -r, 19 + i * 12, r * 2, r * 2, 15, ['#216263', '#338474', '#639878'][i]);
            }
          }
        });
    }
  for (const d of addresses) {
    for (let dx = -2; dx <= 2; dx++)
      for (let dy = -4; dy <= -1; dy++) {
        stageItem(queue, d.x + dx, d.y + dy, () => {
          if (a + b < d.x + d.y + dx + dy && Math.abs(d.x + dx - d.y - dy - a + b) < 1.6)
            ctx.globalAlpha = 0.22;
          if (dy === -1) facade(d.place, dx, day);
          else
            block(
              -0.5,
              -0.5,
              0,
              1,
              1,
              ['flat', 'print', 'quality', 'archive'].includes(d.place) ? 94 : 49,
              '#4b6074',
            );
        });
      }
  }
  for (const [x, y] of q.route) diamond(...project(x, y), gold, 4);
  stageItem(
    queue,
    a,
    b,
    () => isoActor(q.hero, q.face, q.walk && !reduced ? Math.floor(anim / 95) % 4 : 0, 0, true),
    1,
  );
  paintStage(queue);
  ctx.restore();
  for (const d of addresses) {
    const [u, v] = project(d.x, d.y),
      x = u - cam.x,
      y = v - cam.y - 73;
    if (x < 8 || x > W - 8 || y < 40 || y > H - 86) continue;
    const label = locations[d.place].name;
    btn(
      'Enter ' + label,
      clamp(x - 44, 3, W - 91),
      y,
      88,
      25,
      () => streetRoute(d.place),
      restricted(d.place) ? '' : 'mint',
      1,
      label,
    );
  }
  const near = addresses.find((d) => Math.abs(a - d.x) + Math.abs(b - d.y) <= 2);
  if (near)
    btn(
      'Door',
      W - 112,
      H - 89,
      104,
      29,
      () => streetRoute(near.place),
      'gold',
      1,
      '> ' + locations[near.place].name,
    );
}
