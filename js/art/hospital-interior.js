'use strict';
function label(name, x, y, c = jade) {
  const w = width(name) + 10;
  depth(x - w / 2, y, w, 13, ink);
  depth(x - w / 2 + 1, y + 1, w - 2, 10, c, 1);
  center(name, x, y + 2, white);
}
function wall(x, y, accent) {
  rect(x, y, T, T, mid);
  rect(x, y + 3, T, 17, steel);
  rect(x + 1, y + 4, T - 1, 15, '#b4c6c9');
  rect(x + 1, y + 6, T - 1, 10, '#c7d6d5');
  rect(x, y + 14, T, 4, accent);
  rect(x, y, T, 5, '#2d415a');
  rect(x, y, T, 1, edge);
  rect(x, y + 5, T, 2, '#253a5044');
  rect(x, y + 13, T, 1, '#eaf5eb');
  rect(x, y + 18, T, 1, '#647c8e');
  rect(x, y + 20, T, 2, trim);
  rect(x, y + 24, T, 3, '#23486422');
}
function bench(x, y, w) {
  rect(x + 2, y + 10, w - 1, 16, '#19284044');
  rect(x, y + 6, w, 17, mid);
  for (let j = 0; j < w; j += T) {
    rect(x + j + 1, y + 12, T - 2, 10, steel);
    rect(x + j + 2, y + 13, T - 4, 8, '#c3d2d1');
    rect(x + j + 9, y + 14, 7, 2, trim);
    rect(x + j + 2, y + 17, T - 4, 1, steel);
    rect(x + j + 2, y + 18, T - 4, 1, porcelain);
    rect(x + j + 1, y + 21, T - 2, 1, trim);
    rect(x + j + 8, y + 14, 8, 1, mid);
    rect(x + j + 8, y + 15, 8, 1, steel);
    rect(x + j + 3, y + 13, 3, 1, '#f0ede0');
  }
  rect(x, y + 1, w, 12, mid);
  rect(x + 1, y + 2, w - 2, 8, porcelain);
  rect(x + 1, y + 10, w - 2, 2, steel);
  rect(x + 1, y + 2, w - 2, 1, white);
  rect(x + 2, y + 9, w - 4, 1, '#aec4ca');
  rect(x + w - 5, y + 3, 3, 6, '#c2d1d2');
}
function drawMonitor(x, y, type = 0) {
  rect(x - 6, y - 2, 13, 3, trim);
  rect(x - 2, y - 6, 5, 5, mid);
  depth(x - 11, y - 18, 23, 15, ink);
  rect(x - 9, y - 16, 19, 10, glass);
  rect(x - 9, y - 16, 19, 1, '#ffffff24');
  rect(x + 7, y - 5, 2, 1, teal);
  for (let i = 0; i < 3; i++)
    rect(x - 7, y - 14 + i * 3, type ? 3 : 11 - 2 * i, 1, i === 1 ? gold : teal);
  if (type)
    for (let i = 0; i < 4; i++) rect(x - 2 + 3 * i, y - 9 - i, 2, 2 + i, i % 2 ? teal : blue);
  rect(x + 7, y - 5, 2, 1, teal);
  rect(x - 10, y + 2, 17, 4, trim);
  rect(x - 9, y + 2, 15, 2, steel);
  rect(x - 9, y - 17, 18, 1, '#527081');
  rect(x + 9, y + 2, 3, 4, mid);
  for (let j = 0; j < 6; j++) rect(x - 8 + j * 2, y + 3, 1, 1, trim);
  if (!type) {
    rect(x + 5, y - 14, 3, 7, mid);
    rect(x + 5, y - 13, 2, 2, '#91aec3');
  }
}
function scope(x, y) {
  depth(x - 9, y - 2, 19, 5, mid);
  rect(x - 7, y - 2, 15, 2, porcelain);
  depth(x - 3, y - 17, 11, 17, mid);
  rect(x - 4, y - 14, 9, 12, porcelain);
  rect(x - 4, y - 11, 6, 8, trim);
  rect(x - 8, y - 7, 12, 2, ink);
  rect(x - 6, y - 5, 8, 1, blue);
  rect(x + 3, y - 8, 4, 4, ink);
  rect(x + 4, y - 7, 2, 2, edge);
  line(x - 4, y - 20, x + 2, y - 14, ink, 4);
  line(x - 6, y - 14, x - 2, y - 18, mid, 5);
  line(x - 5, y - 14, x - 1, y - 18, porcelain, 3);
  rect(x - 1, y - 8, 3, 2, porcelain);
  rect(x - 6, y - 4, 7, 1, mid);
  rect(x + 4, y - 10, 2, 2, steel);
  rect(x + 5, y - 15, 1, 5, white);
  rect(x - 9, y - 23, 6, 4, ink);
  rect(x - 7, y - 20, 4, 3, mid);
  rect(x - 6, y - 11, 4, 3, ink);
}
function rack(x, y) {
  for (let i = 0; i < 5; i++) {
    rect(x + i * 4, y - 9 + (i % 2), 3, 10, trim);
    rect(x + i * 4 + 1, y - 7 + (i % 2), 1, 6, white);
    rect(x + i * 4, y - 10 + (i % 2), 3, 3, [red, lilac, gold, sea, red][i]);
  }
  rect(x - 1, y - 3, 21, 6, sea);
  rect(x, y - 2, 19, 2, teal);
  for (let i = 0; i < 5; i++) {
    rect(x + i * 4, y, 3, 2, jade);
    rect(x + i * 4 + 1, y - 9 + (i % 2), 1, 1, '#fffbdf9c');
  }
}
function sink(x, y) {
  depth(x - 14, y - 5, 28, 10, trim);
  depth(x - 12, y - 4, 24, 7, steel);
  rect(x - 8, y, 17, 2, edge);
  rect(x - 1, y - 11, 3, 12, mid);
  rect(x, y - 10, 1, 8, white);
  rect(x - 2, y - 12, 5, 3, trim);
  rect(x + 15, y - 12, 6, 9, sea);
  rect(x + 16, y - 11, 4, 6, teal);
  rect(x + 17, y - 15, 2, 3, mid);
}
function fridge(x, y, w) {
  for (let a = 0; a < w; a += T) {
    depth(x + a + 1, y - 13, 22, 37, mid);
    rect(x + a + 3, y - 12, 18, 33, porcelain);
    rect(x + a + 4, y - 10, 16, 6, trim);
    rect(x + a + 6, y - 9, 7, 3, ink);
    rect(x + a + 7, y - 8, 4, 1, teal);
    rect(x + a + 4, y - 2, 16, 21, steel);
    rect(x + a + 7, y, 12, 16, glass);
    for (let n = 0; n < 3; n++) {
      rect(x + a + 9, y + 5 * n + 1, 7, 3, n % 2 ? red : paper);
      rect(x + a + 7, y + 5 * n + 4, 12, 1, steel);
    }
    rect(x + a + 4, y + 3, 2, 8, mid);
    rect(x + a + 5, y + 3, 1, 7, trim);
    rect(x + a + 15, y - 9, 2, 2, red);
    rect(x + a + 18, y - 9, 1, 2, gold);
    line(x + a + 8, y + 10, x + a + 16, y, '#d4f3f459', 2);
    for (let j = 0; j < 6; j++) rect(x + a + 7 + j * 2, y + 17, 1, 2, edge);
  }
}
function analyzer(x, y, w) {
  depth(x, y - 14, w, 25, mid);
  rect(x + 1, y - 13, w - 2, 22, steel);
  rect(x + 2, y - 12, w - 4, 17, porcelain);
  rect(x + 3, y - 12, w - 6, 2, white);
  rect(x + 4, y - 9, w - 19, 11, sea);
  rect(x + 5, y - 8, w - 21, 8, '#518899');
  for (let i = 8; i < w - 22; i += 12) line(x + i, y - 2, x + i + 4, y - 7, '#7db1b2', 2);
  rect(x + w - 12, y - 9, 8, 6, ink);
  rect(x + w - 11, y - 8, 6, 4, blue);
  rect(x + w - 11, y, 3, 2, teal);
  rect(x + 6, y + 5, w - 12, 3, trim);
  rect(x + 8, y + 5, w - 16, 1, ink);
  rect(x + 2, y - 13, w - 4, 1, fog);
  rect(x + w - 15, y - 10, 1, 11, steel);
  rect(x + w - 9, y, 3, 2, red);
  rect(x + w - 10, y - 7, 4, 1, porcelain);
  for (let j = 0; j < 5; j++) rect(x + 8 + j * 3, y + 5, 2, 2, j % 2 ? blue : steel);
  for (let j = 0; j < 6; j++) rect(x + w - 23 + j * 2, y + 3, 1, 2, edge);
  rect(x + 4, y + 2, 12, 2, '#98b9be');
  rect(x + 5, y + 2, 6, 1, mid);
  if (w === 58) {
    rect(x + 4, y - 9, 9, 10, '#9c5181');
    rect(x + 5, y - 8, 7, 8, '#c57f98');
    rect(x + 18, y - 2, 12, 1, ink);
  }
}
function drawObject(o) {
  const x = o.x * T,
    y = o.y * T,
    w = o.w * T,
    a = o.art,
    X = x + w / 2;
  if (
    [
      'sink',
      'receive',
      'spin',
      'report',
      'heme',
      'micro',
      'blood',
      'chem',
      'island',
      'lounge',
      'desk',
      'supplies',
    ].includes(a)
  )
    bench(x, y, w);
  switch (a) {
    case 'sink':
      sink(X, y + 6);
      break;
    case 'locker':
      for (let i = 0; i < 3; i++) {
        const u = x + i * T;
        rect(u, y - 9, 24, 32, mid);
        rect(u + 1, y - 8, 22, 29, '#6c93a1');
        rect(u + 2, y - 7, 20, 26, '#8bb4b6');
        rect(u + 7, y - 4, 10, 1, mid);
        rect(u + 7, y - 2, 10, 1, mid);
        rect(u + 4, y + 6, 2, 5, mid);
        if (i === 1) {
          rect(u + 2, y - 7, 20, 27, mid);
          rect(u + 11, y - 5, 2, 4, steel);
          depth(u + 4, y - 2, 16, 14, porcelain);
          rect(u + 7, y + 5, 10, 12, porcelain);
          rect(u + 11, y, 2, 17, steel);
        }
      }
      break;
    case 'receive':
      drawMonitor(x + 17, y + 5, 1);
      rect(x + 34, y - 3, 15, 12, trim);
      rect(x + 35, y - 2, 13, 9, steel);
      rect(x + 37, y + 1, 9, 3, ink);
      rect(x + 38, y + 3, 7, 6, white);
      for (let i = 0; i < 3; i++) rect(x + 39 + i * 2, y + 5, 1, 3, ink);
      rack(x + 55, y + 5);
      rect(x + 80, y - 1, 10, 10, mid);
      line(x + 85, y + 3, x + 89, y - 5, ink, 3);
      rect(x + 83, y - 6, 9, 4, ink);
      rect(x + 84, y - 5, 7, 1, red);
      break;
    case 'spin':
      for (const u of [x + 4, x + 38]) {
        depth(u, y - 8, 30, 18, mid, 3);
        depth(u + 1, y - 7, 28, 14, steel);
        oval(u + 15, y - 4, 12, 5, mid);
        oval(u + 15, y - 5, 11, 4, porcelain);
        oval(u + 15, y - 5, 7, 2, glass);
        rect(u + 6, y + 2, 16, 4, ink);
        rect(u + 8, y + 3, 7, 2, teal);
        rect(u + 24, y + 3, 3, 2, red);
      }
      break;
    case 'report':
    case 'desk':
      drawMonitor(x + 15, y + 5);
      depth(x + 30, y - 1, 16, 10, mid);
      rect(x + 33, y + 1, 9, 5, steel);
      depth(x + 29, y - 3, 18, 5, ink);
      if (w > 50) {
        rect(x + 51, y - 2, 14, 11, white);
        for (let i = 1; i < 4; i++) rect(x + 53, y + i * 2, 8, 1, edge);
      }
      break;
    case 'heme':
      scope(x + 15, y + 5);
      drawMonitor(x + 42, y + 4, 1);
      analyzer(x + 59, y - 1, 58);
      break;
    case 'chem':
      analyzer(x + 2, y, 56);
      analyzer(x + 58, y, 54);
      drawMonitor(x + 128, y + 5, 1);
      break;
    case 'micro':
      depth(x + 3, y - 17, 58, 27, mid);
      rect(x + 5, y - 16, 54, 22, porcelain);
      rect(x + 8, y - 11, 48, 14, glass);
      rect(x + 9, y - 10, 46, 9, '#84b6bd');
      rect(x + 9, y - 10, 46, 2, white);
      rect(x + 13, y + 3, 37, 2, steel);
      rack(x + 64, y + 5);
      scope(x + 99, y + 4);
      drawMonitor(x + 126, y + 4);
      break;
    case 'blood':
      fridge(x, y, 3 * T);
      rack(x + 80, y + 5);
      drawMonitor(x + 122, y + 5);
      break;
    case 'fridge':
      fridge(x, y, w);
      break;
    case 'island':
      if (o.x === 4) {
        rack(x + 5, y + 6);
        scope(x + 42, y + 5);
        drawMonitor(x + 70, y + 5);
        rack(x + 93, y + 6);
      } else if (o.x === 14) {
        drawMonitor(x + 15, y + 3, 1);
        analyzer(x + 32, y, 55);
        rack(x + 95, y + 5);
      } else {
        sink(x + 19, y + 5);
        rect(x + 49, y - 4, 14, 11, porcelain);
        rack(x + 70, y + 5);
      }
      break;
    case 'shelf':
    case 'supplies':
    case 'hatch':
      if (a === 'hatch') {
        rect(x, y + 9, w, 15, trim);
        rect(x + 1, y + 11, w - 2, 12, steel);
      }
      rect(x + 2, y - 8, w - 4, 22, mid);
      rect(x + 4, y - 6, w - 8, 18, trim);
      for (let i = 6; i < w - 12; i += 16) {
        rect(x + i, y - 3, 14, 12, steel);
        rect(x + i, y - 3, 14, 3, i % 3 ? sea : rust);
        rect(x + i + 4, y + 2, 6, 3, white);
      }
      rect(x + 1, y + 10, w - 2, 3, mid);
      if (a === 'hatch') label('Drop-off', X, y, sea);
      break;
    case 'seats':
    case 'chair':
    case 'stool':
      for (let i = 0; i < w; i += T) {
        const u = x + i + 12;
        if (a === 'stool') {
          rect(u - 1, y + 9, 3, 9, mid);
          rect(u - 7, y + 17, 15, 2, mid);
          oval(u, y + 9, 8, 5, mid);
          oval(u, y + 7, 8, 5, trim);
          continue;
        }
        rect(u - 9, y + 4, 3, 17, mid);
        rect(u + 7, y + 4, 3, 17, mid);
        depth(u - 10, y - 2, 21, 19, mid);
        depth(u - 9, y - 1, 19, 10, '#538798');
        rect(u - 9, y + 11, 19, 5, '#84b3b7');
        rect(u - 9, y + 11, 19, 1, '#a2d3ca');
      }
      break;
    case 'plant':
      rect(x + 6, y + 9, 12, 12, rust);
      rect(x + 4, y + 8, 16, 4, '#dc9764');
      for (let i = 0; i < 7; i++) {
        line(x + 11, y + 9, x + 2 + i * 3, y - 3 - (i % 3) * 4, i % 2 ? '#427e61' : jade, 3);
        rect(x + 2 + i * 3, y - 3 - (i % 3) * 4, 3, 4, '#79a367');
      }
      break;
    case 'cart':
    case 'bin':
    case 'monitor':
      rect(x + 4, y, 16, 20, mid);
      rect(x + 6, y + 1, 12, 16, a === 'bin' ? gold : steel);
      rect(x + 2, y - 2, 20, 4, a === 'bin' ? rust : trim);
      rect(x + 8, y + 6, 8, 2, mid);
      if (a === 'cart') rack(x + 3, y - 3);
      if (a === 'monitor') drawMonitor(x + 11, y - 4, 1);
      break;
    case 'lounge':
      drawMonitor(x + 18, y + 5);
      rect(x + 39, y - 5, 14, 14, mid);
      rect(x + 42, y - 3, 8, 11, teal);
      break;
    case 'bed':
      depth(x + 3, y, 42, 47, mid);
      depth(x + 5, y + 1, 38, 43, porcelain);
      depth(x + 9, y + 4, 30, 17, white);
      rect(x + 6, y + 25, 36, 16, '#6696af');
      rect(x + 7, y + 26, 34, 3, '#a4c7d0');
      rect(x + 2, y + 42, 44, 3, steel);
      rect(x + 1, y + 20, 3, 16, edge);
      rect(x + 44, y + 20, 3, 16, edge);
      break;
  }
}
function building() {
  rect(0, 0, mapW, mapH, mid);
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) {
      const X = x * T,
        Y = y * T,
        shade = (x + y) % 2;
      const colors =
        y > 19
          ? x < 12
            ? ['#e3d4bd', '#eadbc5']
            : ['#ccd0b9', '#d6d7c3']
          : y > 14
            ? ['#bcbfc7', '#c9cbd0']
            : x > 23
              ? y < 8
                ? ['#b3cec9', '#bdd7d1']
                : ['#d9cbd0', '#e2d5d9']
              : ['#c6d5d8', '#cddcdd'];
      rect(X, Y, T, T, colors[shade]);
      rect(X, Y, T, 1, '#46648818');
      rect(X, Y, 1, T, '#46648818');
      if (y === 18) {
        rect(X, Y + 14, T, 3, trim);
        rect(X, Y + 18, T, 1, trim);
      }
      if (tile(x - 1, y) === '#') rect(X, Y, 3, T, '#2d40511f');
      if (tile(x, y - 1) === '#') rect(X, Y, T, 5, '#2c355121');
    }
  shadeFloor();
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) {
      const a = tile(x, y),
        X = x * T,
        Y = y * T;
      if (
        a === '#' &&
        ![0, 15, 19, 23].includes(y) &&
        (x === 0 || x === 33 || (tile(x - 1, y) !== '#' && tile(x + 1, y) !== '#'))
      ) {
        rect(X, Y, T, T, mid);
        rect(X + 3, Y, T - 6, T, trim);
        rect(X + 6, Y, T - 12, T, '#9cb4bd');
        rect(X + 6, Y, 2, T, '#cbdbda');
        rect(X + 16, Y, 2, T, steel);
      } else if (a === '#')
        wall(
          X,
          Y,
          y === 19 && x < 12 ? '#b86455' : x >= 23 && y < 15 ? (y < 8 ? sea : '#ae6674') : sea,
        );
      if (a === 'D' || a === 'G' || a === '+') {
        if (a === 'D') {
          rect(X, Y + 4, T, 17, trim);
          rect(X, Y + 6, T, 12, steel);
        } else {
          rect(X + 3, Y, 18, T, trim);
          rect(X + 5, Y, 14, T, steel);
        }
      }
      if (y === 1 || (y === 9 && x > 23)) {
        if (x === 0 || x === 23 || x === 33) continue;
        rect(X, Y, T, 15, '#93aebb');
        rect(X + 1, Y, T - 2, 11, porcelain);
        rect(X + 7, Y + 7, 10, 2, trim);
      }
    }
  for (const o of objects) drawObject(o);
  detailFixtures();
  wallDetails();
  for (const [v, x, y, c] of [
    ['HEMATOLOGY', 5.5, 0.28, jade],
    ['CHEMISTRY', 17, 0.28, jade],
    ['MICROBIOLOGY', 28.5, 0.28, sea],
    ['BLOOD BANK', 28.5, 8.27, '#984f62'],
    ['STAFF ENTRY', 5, 9.28, mid],
    ['STAFF ONLY', 4.5, 15.28, jade],
    ['SPECIMEN WINDOW', 13, 15.28, mid],
    ['EMERGENCY', 4.1, 19.27, '#a14f47'],
    ['COLLECTION', 14.5, 19.27, mid],
    ['STAFF ROOM', 30, 19.27, jade],
  ])
    label(v, T * x, T * y, c);
  for (const o of objects)
    if (['receive', 'report', 'rotor', 'wash', 'gear'].includes(o.id))
      label(o.label, (o.x + o.w / 2) * T, o.y * T + 14, mid);
  for (const x of [6.4, 24]) {
    rect(x * T, 15 * T + 8, 9, 13, ink);
    rect(x * T + 2, 15 * T + 11, 5, 3, teal);
  }
  cross(2.15 * T, 19 * T + 13, 1, '#ac4d42');
}

// Small architectural details live on the cached map, away from movement and hit testing.
const wallClocks = [
  [2, 9],
  [15.6, 15],
  [22.4, 19],
  [11.6, 0],
  [31.9, 8],
];
function wallDetails() {
  for (const [x, y, n] of [
    [1, 15, 2],
    [16, 15, 2],
    [19, 15, 3],
    [25, 15, 4],
    [30, 15, 2],
    [18, 19, 2],
    [26, 19, 1],
    [6, 19, 1],
  ]) {
    const u = x * T + 1,
      v = y * T + 5,
      w = n * T - 2;
    rect(u, v, w, 16, mid);
    rect(u + 1, v + 1, w - 2, 13, '#495d73');
    rect(u + 1, v + 2, w - 2, 4, '#678390');
    for (let i = 2; i < w - 6; i += 8) {
      rect(u + i, v + 6, 6, 7, '#40586c');
      rect(u + i + 1, v + 6, 4, 2, steel);
      if ((i + x) % 3 === 0) rect(u + i + 2, v + 10, 3, 1, '#f0c287');
    }
    for (let j = 0; j < n; j++) {
      const a = u + j * T;
      line(a + 5, v + 12, a + 12, v + 3, '#b8dbe637', 2);
      line(a + 10, v + 12, a + 17, v + 3, '#b8dbe637');
      rect(a, v + 1, 2, 13, trim);
      rect(a, v + 1, 1, 13, steel);
      for (let k = 1; k <= 3; k++) rect(a + 1, v + k * 2, T - 3, 1, '#b0c7cd9a');
    }
    rect(u, v + 14, w, 1, porcelain);
    rect(u - 1, v + 16, w + 2, 1, trim);
  }
  for (const [x, y] of wallClocks) {
    const u = x * T,
      v = y * T + 13;
    oval(u, v, 8, 8, mid);
    oval(u, v, 6, 6, white);
    for (const [a, b] of [
      [0, -5],
      [0, 5],
      [5, 0],
      [-5, 0],
    ])
      rect(u + a, v + b, 1, 1, edge);
  }
  for (const [x, y] of [
    [1.5, 0],
    [8.3, 0],
    [20.7, 0],
    [25, 0],
    [31.4, 0],
    [25, 8],
    [7.4, 9],
    [11.5, 19],
    [32, 19],
  ]) {
    const u = x * T - 10,
      v = y * T + 7;
    rect(u, v, 20, 10, trim);
    rect(u + 1, v + 1, 18, 8, steel);
    for (let j = 0; j < 3; j++) rect(u + 3, v + 2 + 2 * j, 14, 1, trim);
  }
  for (const [x, y] of [
    [9.35, 15],
    [23, 15],
    [5.75, 19],
    [20.25, 19],
    [24.6, 19],
  ]) {
    const u = x * T,
      v = y * T + 6;
    rect(u, v, 11, 15, trim);
    rect(u + 1, v + 1, 9, 13, paper);
    rect(u + 1, v + 1, 9, 3, y === 19 ? red : sea);
    for (let j = 0; j < 3; j++) rect(u + 2, v + 6 + j * 2, 7 - j, 1, edge);
  }
  // ER privacy curtains, observation window and IV stand.
  for (const x of [5, 9]) {
    const u = x * T,
      v = 20 * T;
    rect(u - 2, v - 1, 10, 3, mid);
    for (let a = 0; a < 3; a++) {
      rect(u + a * 3 - 1, v + 1, 3, 26 + (a % 2) * 3, '#4b8288');
      rect(u + a * 3, v + 2, 2, 23 + (a % 2) * 3, '#a5ccc8');
    }
    rect(u - 1, v + 5, 9, 2, sea);
    rect(u - 1, v + 22, 9, 2, sea);
  }
  const x = T * 4 + 9,
    y = T * 20;
  rect(x - 1, y - 3, 3, 42, trim);
  rect(x, y - 2, 1, 40, white);
  rect(x - 6, y - 4, 13, 2, mid);
  rect(x + 4, y - 2, 1, 4, mid);
  depth(x + 1, y + 1, 8, 12, trim);
  rect(x + 2, y + 2, 6, 9, '#dff2e4');
  rect(x + 2, y + 5, 6, 5, '#89c4d0');
  rect(x + 3, y + 13, 2, 2, sea);
  rect(x + 3, y + 15, 1, 8, steel);
  line(x + 3, y + 22, x - 7, y + 25, steel);
  rect(x - 6, y + 37, 14, 2, mid);
  rect(x - 5, y + 39, 3, 2, ink);
  rect(x + 5, y + 39, 3, 2, ink);
  // Glazed receiving window with a shallow counter on the public side.
  const u = T * 11,
    v = T * 15;
  rect(u, v, T * 4, 23, mid);
  rect(u + 1, v + 1, T * 4 - 2, 19, glass);
  rect(u + 2, v + 2, T * 4 - 4, 15, '#7fadb4');
  for (let j = 0; j < 4; j++) {
    line(u + 4 + j * T, v + 15, u + 15 + j * T, v + 2, '#bfddda', 2);
    rect(u + j * T, v + 1, 2, 17, trim);
  }
  rect(u - 1, v + 17, T * 4 + 2, 5, trim);
  rect(u - 1, v + 17, T * 4 + 2, 2, porcelain);
  rect(u + 3, v + 14, 12, 3, paper);
  rect(u + 81, v + 12, 9, 5, mid);
  for (const x0 of [17, 20]) {
    rect(x0 * T, 10 * T + 1, 17, 6, '#819da164');
    rect(x0 * T + 2, 10 * T + 3, 13, 2, '#b3c7c8');
  }
}
function shadeFloor() {
  const r = seed(401);
  for (let j = 1; j < rows - 1; j++)
    for (let i = 1; i < cols - 1; i++) {
      const x = i * T,
        y = j * T;
      if (tile(i, j) === '#') continue;
      rect(x + 1, y + 1, T - 1, 1, '#ffffff3b');
      rect(x + 1, y + 1, 1, T - 1, '#ffffff22');
      for (let k = 0; k < 4; k++)
        rect(
          x + 2 + r() * 18,
          y + 2 + r() * 19,
          1 + (k % 2),
          1,
          k % 2 ? '#42657c0e' : '#fffcee24',
        );
      if (tile(i - 1, j) === '#') rect(x, y, 7, T, '#3656730e');
      if (tile(i, j - 1) === '#') rect(x, y, T, 9, '#3656730f');
    }
  // Overhead light banks and their stepped floor reflections.
  for (const [i, j] of [
    [2, 4],
    [9, 4],
    [16, 4],
    [24, 4],
    [28, 4],
    [4, 8],
    [11, 8],
    [18, 8],
    [6, 13],
    [13, 13],
    [20, 13],
    [27, 13],
    [2, 17],
    [8, 17],
    [14, 17],
    [20, 17],
    [26, 17],
    [31, 17],
    [6, 22],
    [17, 22],
    [28, 22],
  ]) {
    const x = i * T,
      y = j * T + 4;
    for (let k = 0; k < 4; k++)
      depth(x - 11 * k, y - 6 * k, 42 + 22 * k, 13 + 12 * k, '#fffdf315', Math.min(6, k * 2 + 1));
    for (let k = 0; k < 2; k++) {
      rect(x + 3, y + k * 6, 36, 3, '#fbffff45');
      rect(x + 6, y + k * 6, 29, 1, '#ffffff5b');
    }
  }
  for (const o of objects) {
    const x = o.x * T,
      y = o.y * T,
      w = o.w * T,
      h = o.h * T;
    depth(x + 3, y + 5, w + 3, h, '#38507418', 4);
    depth(x + 3, y + 3, w, h, '#20355721', 3);
    rect(x + 4, y + h - 1, w - 6, 3, '#33485730');
  }
  // Wayfinding stripes and threshold strips.
  for (const i of [7, 16, 27]) {
    const x = i * T,
      y = 19 * T;
    rect(x, y, T * 2, 3, trim);
    rect(x, y + 1, T * 2, 1, steel);
    rect(x, y + 21, T * 2, 3, trim);
    rect(x + 1, y + 22, T * 2 - 2, 1, porcelain);
    for (const a of [x, x + T * 2 - 3]) {
      rect(a, y, 3, 23, mid);
      rect(a + 1, y + 3, 1, 16, fog);
    }
    for (let j = 0; j < 2; j++) {
      const c = i === 7 ? '#b36c58' : '#548785',
        v = y + 6 + 6 * j;
      line(x + 19, v, x + 24, v + 3, c, 2);
      line(x + 24, v + 3, x + 29, v, c, 2);
    }
  }
  for (const x of [3, 6, 11, 14, 18, 21, 24, 30]) {
    const u = x * T,
      v = 18 * T + 9;
    for (let j = 0; j < 2; j++) {
      const a = u + j * 5;
      line(a + 4, v + 2, a, v + 6, trim, 2);
      line(a, v + 6, a + 4, v + 10, trim, 2);
    }
  }
}
function detailFixtures(fixtures = objects) {
  for (const o of fixtures) {
    const x = o.x * T,
      y = o.y * T,
      w = o.w * T;
    if (o.art === 'plant') {
      depth(x + 3, y + 9, 18, 14, mid, 3);
      rect(x + 5, y + 10, 14, 11, '#b66646');
      rect(x + 6, y + 13, 7, 7, '#d3885a');
      rect(x + 4, y + 10, 16, 3, '#eaab6d');
      for (const [dx, dy] of [
        [-8, -2],
        [6, -6],
        [-3, -8],
        [9, 3],
        [0, -2],
        [-8, 5],
        [4, 6],
      ]) {
        const u = x + 12 + dx,
          v = y + dy;
        line(x + 11, y + 9, u, v, jade, 2);
        depth(u - 4, v - 3, 9, 7, jade, 3);
        depth(u - 3, v - 3, 7, 5, '#518961', 2);
        rect(u - 1, v - 3, 4, 2, '#90b575');
      }
    }
    if (o.art === 'seats' || o.art === 'chair') {
      for (let i = 0; i < w; i += T) {
        const u = x + i;
        rect(u + 4, y - 1, 17, 1, '#88afb4');
        rect(u + 5, y + 7, 15, 1, '#386d7a');
        rect(u + 4, y + 14, 17, 2, '#5b93a0');
        for (const a of [u + 1, u + 21]) {
          rect(a, y + 8, 2, 10, mid);
          rect(a - 1, y + 7, 4, 3, trim);
          rect(a - 1, y + 7, 4, 1, steel);
        }
        if (o.art === 'chair') {
          rect(u + 18, y + 5, 14, 4, mid);
          rect(u + 17, y + 4, 16, 3, '#7396a9');
        }
      }
    }
    if (o.art === 'cart') {
      rect(x + 5, y + 10, 14, 1, trim);
      rect(x + 7, y + 13, 7, 2, mid);
      for (const i of [5, 16]) {
        rect(x + i, y + 20, 3, 3, mid);
        rect(x + i, y + 22, 3, 2, ink);
      }
    }
    if (o.art === 'bed') {
      rect(x + 6, y + 24, 36, 3, '#cfe3df');
      rect(x + 6, y + 27, 36, 2, '#a6c7ce');
      rect(x + 6, y + 29, 5, 11, '#547a9a');
      rect(x + 38, y + 29, 4, 11, '#4e7394');
      rect(x + 11, y + 29, 26, 2, '#78a9bb');
      rect(x + 11, y + 31, 2, 5, '#78a9bb');
      for (const a of [x + 1, x + 43]) {
        rect(a, y + 19, 4, 17, trim);
        rect(a + 1, y + 20, 2, 14, white);
      }
      rect(x + 4, y + 41, 40, 2, white);
      rect(x + 18, y + 44, 13, 2, trim);
      for (const a of [x + 6, x + 37]) rect(a, y + 46, 5, 3, ink);
    }
    if (o.art === 'spin')
      for (const a of [x + 4, x + 38]) {
        rect(a + 2, y + 7, 26, 1, trim);
        rect(a + 12, y - 3, 6, 1, fog);
        rect(a + 9, y - 7, 10, 1, steel);
        for (let j = 0; j < 3; j++) rect(a + 16 + j * 2, y + 3, 1, 2, steel);
      }
    if (o.art === 'micro') {
      for (let i = 0; i < 18; i++) rect(x + 9 + i * 2, y - 14, 1, 2, edge);
      rect(x + 48, y - 14, 8, 2, sea);
      rect(x + 51, y - 14, 2, 1, teal);
      rect(x + 9, y - 1, 46, 2, white);
      rect(x + 11, y - 7, 1, 6, porcelain);
      line(x + 34, y - 3, x + 38, y - 7, '#d1e9e4');
      line(x + 38, y - 3, x + 42, y - 7, '#c2e9e3');
    }
    if (o.art === 'locker') {
      for (const a of [x, x + 48]) {
        rect(a + 7, y + 3, 10, 4, paper);
        rect(a + 9, y + 4, 6, 1, edge);
        rect(a + 8, y + 16, 8, 1, mid);
        rect(a + 8, y + 18, 8, 1, mid);
      }
      line(x + 29, y - 2, x + 36, y + 4, steel);
      line(x + 36, y + 4, x + 42, y - 2, steel);
      rect(x + 38, y + 5, 4, 4, steel);
      rect(x + 38, y + 5, 4, 1, red);
    }
    if (['desk', 'report'].includes(o.art)) {
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 2; j++) rect(x + 34 + 3 * i, y + 3 + j * 2, 2, 1, mid);
      if (w > 50) {
        rect(x + 51, y - 2, 14, 2, sea);
        line(x + 63, y + 8, x + 67, y + 1, mid, 2);
      }
    }
    if (o.art === 'supplies' || o.art === 'shelf' || o.art === 'hatch') {
      for (let k = 6; k < w - 12; k += 16) {
        rect(x + k + 2, y + 1, 9, 1, porcelain);
        rect(x + k + 5, y + 3, 4, 1, trim);
        rect(x + k + 13, y, 1, 9, trim);
      }
    }
  }
}
function indicators() {
  const [hour, minute] = clock().split(':').map(Number);
  const short = ((hour + minute / 60) * Math.PI) / 6,
    long = (minute * Math.PI) / 30;
  for (const [x, y] of wallClocks) {
    const a = round(x * T),
      b = y * T + 13;
    line(a, b, a + round(3 * Math.sin(short)), b - round(3 * Math.cos(short)), ink);
    line(a, b, a + round(5 * Math.sin(long)), b - round(5 * Math.cos(long)), mid);
    rect(a, b, 1, 1, rust);
  }
  // Small signals on the patient monitor, analyzer displays and the report phone.
  const u = T + 2,
    v = 20 * T - 20;
  rect(u, v, 19, 10, ink);
  const trace = [0, 0, 0, 1, 0, 0, -2, 3, -5, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0];
  for (let j = 1; j < 19; j++) {
    const d = (j + Math.floor(anim / 105)) % 19;
    line(u + j - 1, v + 5 + trace[(d + 18) % 19], u + j, v + 5 + trace[d], teal);
  }
  for (const [x, y] of [
    [17, 11],
    [42, 2],
    [126, 2],
    [122, 10],
  ]) {
    const a = x === 17 ? 11 : x === 42 ? 3 : 25;
    if ((Math.floor(anim / 710) + x) % 3) rect(a * T + x + 7, y * T, 2, 1, '#b3ffe3');
  }
  if (objective() === 'report' && Math.floor(anim / 510) % 2 === 0) {
    for (const sign of [-1, 1]) {
      const x = 19 * T + 38 + sign * 11,
        y = 11 * T - 6;
      line(x, y, x + sign * 2, y - 4, rust, 2);
      line(x + sign * 3, y, x + sign * 5, y - 4, gold, 2);
    }
  }
}
