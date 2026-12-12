'use strict';
function lampCone(x, y) {
  silhouette('#ffeabb2b', x - 10, y, x + 10, y, x + 53, 140, x - 52, 140);
  rect(x - 12, y - 4, 24, 4, ink);
  rect(x - 9, y, 18, 3, '#fff2af');
}

// Each stop has its own layout. The three positions match the story actions.
const townPlans = {
  print: [
    [3, 7, 'heme'],
    [6, 3],
    [11, 6, 'printer'],
  ],
  quality: [
    [3, 4],
    [8, 3, 'monitor'],
    [11, 8],
  ],
  market: [
    [3, 5, 'fruit'],
    [6, 8],
    [11, 3, 'monitor'],
  ],
  fuel: [
    [3, 6, 'pump'],
    [7, 3, 'radio'],
    [11, 6],
  ],
  flat: [
    [3, 3, 'monitor'],
    [8, 6, 'mail'],
    [12, 4, 'radio'],
  ],
  library: [
    [3, 6, 'shelf'],
    [8, 3, 'monitor'],
    [11, 7],
  ],
  cafe: [
    [3, 4, 'coffee'],
    [7, 7, 'coffee'],
    [11, 4],
  ],
  archive: [
    [3, 7, 'shelf'],
    [8, 3, 'monitor'],
    [11, 7],
  ],
  depot: [
    [3, 4, 'crate'],
    [8, 6, 'gate'],
    [12, 8, 'exit'],
  ],
};
const townWidth = 16,
  townHeight = 13;
const outsideTown = (place) => place === 'fuel' || place === 'depot';
function furnishings(place) {
  const props = new Map();
  const add = (x, y, kind) => props.set(y * townWidth + x, kind);
  if (!outsideTown(place)) {
    for (const x of [1, 5, 10, 14])
      add(
        x,
        1,
        place === 'cafe'
          ? 'plant'
          : place === 'flat'
            ? 'shelf'
            : place === 'market'
              ? 'fruit'
              : 'shelf',
      );
    add(1, 9, 'plant');
    add(14, 10, 'plant');
  }
  if (place === 'market' || place === 'archive' || place === 'library') {
    for (const x of [4, 9, 12])
      for (const y of [4, 5, 9, 10]) add(x, y, place === 'market' ? 'fruit' : 'shelf');
  } else if (place === 'flat' || place === 'cafe') {
    for (const x of [3, 7, 11]) {
      add(x, 9, 'sofa');
      add(x + 1, 9, 'sofa');
      add(x, 10, 'coffee');
      if (place === 'cafe') {
        add(x, 3, 'sofa');
        add(x + 1, 3, 'sofa');
      }
    }
  } else if (place === 'fuel') {
    for (const x of [2, 6, 10, 13]) {
      add(x, 1, 'shop');
      add(x, 10, 'lamp');
    }
    for (const x of [7, 11]) add(x, 6, 'pump');
  } else if (place === 'depot') {
    for (let x = 1; x < 15; x++) if (x !== 8 && x !== 9) add(x, 2, 'crate');
    for (const y of [4, 5, 8, 9]) {
      add(5, y, 'crate');
      add(13, y, 'crate');
    }
    add(2, 8, 'lamp');
    add(9, 3, 'lamp');
  } else {
    for (let i = 0; i < 4; i++) {
      add(2 + i, 3, 'chem');
      add(9 + i, 6, 'heme');
      add(5 + i, 10, 'desk');
    }
  }
  for (const [x, y] of townPlans[place]) props.delete(y * townWidth + x);
  return props;
}
function townProp(kind, x) {
  switch (kind) {
    case 'shop':
      block(-0.5, -0.45, 0, 1, 0.9, 47, mid);
      block(-0.5, 0.45, 14, 1, 0.05, 26, gold, '#d5975a');
      block(-0.5, -0.5, 47, 1, 1.22, 7, red);
      block(-0.5, 0.72, 49, 1, 0.03, 2, gold, gold);
      return;
    case 'lamp':
      return floorLamp();
    case 'gate':
      for (let i = -2; i < 3; i++) block(i * 0.2, -0.05, 0, 0.075, 0.08, 52, steel);
      block(-0.44, -0.06, 43, 1, 0.11, 3, trim);
      return;
    case 'pump':
      block(-0.36, -0.32, 0, 0.72, 0.64, 22, red, red);
      block(-0.39, -0.33, 22, 0.78, 0.66, 23, '#fff0c6', paper);
      block(-0.29, 0.33, 30, 0.58, 0.06, 10, ink, ink);
      block(-0.21, 0.4, 34, 0.36, 0.02, 2, teal, teal);
      block(0.38, -0.1, 8, 0.1, 0.1, 23, dark);
      block(0.38, -0.3, 8, 0.1, 0.24, 2, dark);
      glow(0, -35, 38, 0.21);
      return;
    case 'sofa':
      return isoSeat('#b84838');
    case 'crate':
      block(-0.47, -0.47, 0, 0.94, 0.94, 33, '#b86d41');
      block(-0.1, -0.47, 33, 0.2, 0.94, 1, '#ebbc70');
      block(-0.37, 0.48, 12, 0.5, 0.02, 10, paper, paper);
      return;
    case 'exit':
      block(-0.35, -0.4, 0, 0.7, 0.8, 2, teal);
      return;
    case 'fruit':
      return isoShelf(x, true);
    case 'shelf':
      return isoShelf(x);
    case 'coffee':
    case 'mail':
    case 'printer':
    case 'radio':
      block(-0.3, -0.31, 0, 0.6, 0.62, 18, '#603945');
      block(-0.49, -0.48, 18, 0.98, 0.96, 4, '#e19c60');
      if (kind === 'coffee') {
        for (const a of [-0.22, 0.21]) {
          block(a, -0.11, 22, 0.19, 0.19, 7, paper);
          block(a + 0.03, -0.09, 29, 0.14, 0.14, 1, '#5b2f22');
        }
      } else if (kind === 'mail') block(-0.3, -0.2, 22, 0.5, 0.42, 3, white);
      else {
        block(-0.35, -0.2, 22, 0.7, 0.42, 14, kind === 'printer' ? white : trim);
        block(-0.26, 0.22, 27, 0.52, 0.04, 4, ink, ink);
        if (kind === 'printer') block(-0.26, -0.1, 36, 0.5, 0.04, 10, paper);
        else block(-0.17, 0.26, 28, 0.18, 0.02, 2, gold, gold);
      }
      return;
    default:
      isoFixture(kind, x % 2);
  }
}
function drawTown() {
  const q = inquiry,
    spots = activeSpots(),
    plan = townPlans[q.place],
    queue = [];
  const outdoor = outsideTown(q.place),
    morning = found('victory');
  const [a, b] = q.walk || [q.x, q.y];
  track(a, b, 19);
  ctx.save();
  ctx.translate(-cam.x, -cam.y);
  for (let y = 0; y < townHeight; y++)
    for (let x = 0; x < townWidth; x++) {
      const [u, v] = project(x, y);
      const glowLevel = Math.max(
        0,
        1 - Math.min(...plan.map(([i, j]) => (i - x) ** 2 + (j - y) ** 2)) / 10,
      );
      const c = outdoor ? '#304052' : ['flat', 'cafe'].includes(q.place) ? '#88554b' : '#44566e';
      floorTile(u, v, morning ? tint(c, '#ffd9b0', 0.29) : c, glowLevel);
      if (q.place === 'depot' && y === 10)
        stageItem(queue, x, y, () => {
          for (const dy of [-0.34, 0.27]) block(-0.5, dy, 0, 1, 0.07, 2, steel);
        });
      if (!outdoor && (x === 0 || y === 0))
        stageItem(queue, x, y, () => wallPanel(!x ? 'west' : 'north', (x + y) % 4 < 2));
      const prop = q.props.get(y * townWidth + x);
      if (prop)
        stageItem(queue, x, y, () => {
          if (Math.abs(x - y - a + b) < 1 && x + y > a + b && x + y < a + b + 4)
            ctx.globalAlpha = 0.46;
          castShadow();
          townProp(prop, x);
        });
    }
  for (const [i, [x, y, kind]] of plan.entries()) {
    const npc = spots[i][2];
    stageItem(queue, x, y, () => {
      if (npc !== undefined) isoActor(npc, 'left', 0, 0);
      else if (q.place === 'depot' && i === 1 && found('witness')) isoActor(10, 'left', 0, 0);
      else {
        castShadow();
        townProp(kind || 'coffee', x);
      }
      glow(0, -34, 58, 0.22);
    });
  }
  if (found('meet') && !morning)
    stageItem(queue, 10, 9, () => isoActor(1 - q.hero, 'left', 0, 0));
  stageItem(
    queue,
    a,
    b,
    () => isoActor(q.hero, q.face, q.walk && !reduced ? Math.floor(anim / 95) % 4 : 0, 0, true),
    1,
  );
  for (const [x, y] of q.route) diamond(...project(x, y), gold, 4);
  paintStage(queue);
  ctx.restore();
  if (outdoor && !morning && !reduced)
    for (let i = 0; i < 60; i++) {
      const x = (i * 67 + Math.floor(anim / 70)) % W,
        y = (i * 29 + Math.floor(anim / 14)) % H;
      line(x, y, x + 1, y + 4, '#afdeff44');
    }

  const spacing = Math.min(96, Math.floor((W - 10) / 3));
  spots.forEach(([name], i) => {
    const [u, v] = project(...plan[i]),
      sx = u - cam.x,
      sy = v - cam.y;
    if (sx > 8 && sx < W - 8 && sy > 37 && sy < H - 48) {
      const h = clamp(sy - 68, 81, H - 71);
      diamond(sx, h, gold, 7);
      center(i + 1, sx, h - 4, ink);
      hit('Inspect ' + name, sx - 14, h - 9, 28, Math.max(21, sy - h + 14), () => walkToSpot(i));
    }
    btn(
      name,
      round(W / 2) + (i - 1) * spacing - 44,
      38,
      88,
      25,
      () => walkToSpot(i),
      q.target === i ? 'gold' : '',
      1,
      i + 1 + ' ' + name,
    );
  });
}
