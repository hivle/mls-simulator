'use strict';
function star(x, y, c = gold, s = 1) {
  ctx.save();
  ctx.translate(round(x), round(y));
  ctx.scale(s, s);
  sprite(
    [
      '    a    ',
      '   aaa   ',
      '   aaa   ',
      'aaaaaaaaa',
      ' aaaaaaa ',
      '  aaaaa  ',
      '  aaaaa  ',
      ' aa   aa ',
      ' a     a ',
    ],
    -4,
    -4,
    { a: c },
  );
  ctx.restore();
}
function pin(x, y, active = true) {
  depth(x - 6, y - 6, 13, 13, ink, 3);
  depth(x - 5, y - 5, 11, 11, active ? rust : mid, 3);
  star(x, y, active ? gold : edge);
  rect(x - 1, y - 2, 1, 2, active ? paper : fog);
}

// Dusk lighting and street furniture around the hospital entrance.
function forecourt(ground, door, left, top, narrow, dawn) {
  const r = seed(4871);
  // Rooftop services and glazed stairwell.
  for (const x of [left - 26, left + 8, W - 52]) {
    const y = x < left ? top + 40 : top;
    rect(x, y - 12, 22, 10, ink);
    rect(x + 1, y - 11, 20, 8, mid);
    rect(x, y - 12, 22, 2, edge);
    for (let i = 0; i < 5; i++) rect(x + 3 + i * 3, y - 9, 1, 5, ink);
  }
  rect(W - 28, top - 20, 2, 18, mid);
  rect(W - 30, top - 19, 6, 2, edge);
  if (anim % 2400 < 1300) {
    rect(W - 29, top - 22, 4, 3, red);
    oval(W - 28, top - 21, 7, 7, '#ff855319');
  }
  for (let y = top + 39; y < ground - 61; y += 14) {
    rect(door - 19, y + 1, 38, 2, '#b7daca');
    for (let x = door - 19; x < door + 19; x += 10)
      line(x + 2, y + 8, x + 7, y + 2, '#d2e8d04a', 2);
  }
  const awning = ground - 52;
  for (let i = 0; i < 4; i++) oval(door, top + 14, 16 + i * 6, 16 + i * 6, '#7bffdb0c');
  for (const side of [-1, 1]) {
    const x = door + side * 54;
    rect(x - 2, awning + 18, 4, 31, ink);
    rect(x - 2, awning + 20, 3, 28, edge);
    rect(x - 3, ground - 5, 6, 5, mid);
    for (let a = 0; a < 2; a++) {
      const u = door + side * (26 + 11 * a);
      rect(u - 3, awning + 23, 5, 7, '#f4bb83');
      rect(u - 3, awning + 31, 6, 13, '#b1735e');
      rect(u - 2, awning + 32, 6, 1, '#8e655e');
    }
  }
  for (const a of [-34, 0, 34]) {
    for (let j = 0; j < 7; j++)
      rect(door + a - 8 - j, awning + 16 + 5 * j, 16 + j * 2, 5, '#fff0b133');
    rect(door + a - 7, awning + 14, 14, 2, '#fff6c4');
    oval(door + a, ground + 1, 18, 3, '#ffda882e');
  }
  rect(door - 19, ground - 28, 38, 10, '#fbe6b6');
  rect(door - 1, ground - 32, 2, 32, trim);
  rect(door - 13, ground - 36, 2, 36, mid);
  rect(door + 11, ground - 36, 2, 36, mid);
  for (const a of [-10, 2]) {
    line(door + a, ground - 22, door + a + 7, ground - 31, '#fff9c8', 2);
    rect(door + a, ground - 17, 9, 2, sea);
    rect(door + a, ground - 10, 8, 8, '#deb180');
  }
  rect(door - 24, ground - 2, 48, 3, '#cab7a3');
  rect(door - 26, ground + 1, 52, 2, porcelain);
  for (const x of [door - 49, door - 26, door + 27, door + 48]) {
    rect(x - 2, ground - 8, 5, 12, ink);
    rect(x - 1, ground - 7, 2, 10, trim);
    rect(x - 2, ground - 6, 5, 3, gold);
  }
  // Flower bed under the wing, clear of the entrance.
  for (const x of [left - 28, W - 70]) {
    rect(x - 4, ground - 14, 31, 14, ink);
    rect(x - 3, ground - 10, 29, 9, '#805647');
    rect(x - 3, ground - 9, 29, 2, '#c39169');
    for (let j = 0; j < 14; j++) {
      const u = x + round(r() * 25),
        v = ground - 12 - round(r() * 4);
      depth(u - 4, v - 3, 7, 6, j % 2 ? '#356354' : '#43785b', 2);
      if (j % 2) rect(u - 2, v - 2, 2, 2, j % 3 ? '#d69269' : '#dfb56b');
    }
  }
  // Broken reflections on the paving and roadway.
  for (let i = 0; i < 6; i++)
    rect(0, ground + 20 + i * 9, W, 9, '#101938' + ['1c', '24', '32', '40', '55', '68'][i]);
  for (let i = 0; i < 95; i++) {
    const x = r() * W,
      y = ground + 1 + r() * 11;
    rect(x, y, r() * 4 + 1, 1, r() > 0.5 ? '#2a3c554a' : '#bec4d743');
  }
  for (const x of [left - 56, door - 37, door + 5, door + 35, W - 16, narrow ? left - 56 : 14]) {
    for (let i = 0; i < 23; i++) {
      const b = round(r() * 56);
      rect(
        x + r() * 17 - 12,
        ground + b,
        3 + round(r() * 10),
        1,
        b > 20 ? '#efb56a22' : '#ffdd9761',
      );
    }
  }
  if (!dawn) {
    for (let j = 0; j < 8; j++) {
      const x = round((anim / 260 + 73 * j) % W),
        y = ground + 27 + ((j * 7) % 35);
      rect(x, y, 4, 1, '#d3dbef29');
    }
  }
}

// A riverfront skyline at shift change.
function tree(x, y, h, rand) {
  rect(x - 2, y - h, 5, h, ink);
  line(x, y - 12, x - 9, y - 24, ink, 2);
  for (let i = 0; i < 22; i++) {
    const a = x + round(rand() * 24) - 12,
      b = y - h + round(rand() * 18) - 10;
    depth(a - 8, b - 6, 16, 13, i < 8 ? '#192c41' : i < 17 ? '#214152' : '#295462', 4);
    if (i >= 10) {
      rect(a - 4, b - 6, 6, 2, i >= 17 ? '#46746a' : '#355a60');
      rect(a - 6, b - 4, 5, 2, '#365f60');
      rect(a + 2, b - 2, 4, 2, '#46796c');
      rect(a + 3, b + 4, 5, 1, '#1e394c');
      rect(a - 5, b + 2, 2, 1, '#203c4a');
    }
  }
}
function lamp(x, y) {
  rect(x - 2, y - 53, 4, 53, dark);
  rect(x - 4, y - 7, 8, 7, ink);
  rect(x - 1, y - 52, 1, 47, edge);
  rect(x - 4, y - 49, 8, 2, mid);
  rect(x - 3, y - 46, 6, 2, ink);
  rect(x - 2, y - 15, 4, 2, edge);
  rect(x - 3, y - 12, 6, 5, mid);
  depth(x - 6, y - 61, 12, 13, ink, 2);
  rect(x - 4, y - 59, 8, 9, gold);
  rect(x - 3, y - 59, 6, 6, paper);
  rect(x - 7, y - 61, 14, 2, dark);
  rect(x - 3, y - 63, 6, 2, dark);
  for (let j = 0; j < 5; j++) oval(x, y - 55, 8 + j * 4, 8 + j * 4, '#ffcd6a0d');
  oval(x, y, 24, 3, '#ffcd6a26');
}
function ambulance(x, y) {
  ctx.save();
  ctx.translate(x, y);
  depth(0, -26, 54, 26, ink, 2);
  rect(1, -25, 52, 23, '#d3d7cd');
  rect(0, -20, 54, 5, '#db7954');
  rect(0, -8, 54, 5, '#347280');
  rect(3, -23, 12, 2, '#fff0c1');
  rect(22, -23, 12, 2, paper);
  depth(9, -19, 17, 13, paper, 2);
  cross(17, -12, 2, sea);
  depth(40, -20, 24, 19, ink);
  rect(41, -19, 22, 16, '#bacecc');
  rect(44, -17, 17, 9, '#384f64');
  rect(50, -18, 2, 11, ink);
  rect(45, -14, 4, 1, edge);
  depth(58, -13, 14, 13, ink);
  rect(59, -12, 10, 10, '#cedbd9');
  rect(41, -7, 29, 3, sea);
  rect(68, -10, 3, 3, paper);
  rect(67, -4, 6, 3, mid);
  rect(46, -24, 10, 4, ink);
  rect(47, -23, 7, 2, red);
  rect(2, -25, 33, 2, '#faf0d2');
  rect(26, -20, 10, 15, trim);
  rect(27, -19, 8, 13, steel);
  rect(28, -18, 6, 5, glass);
  rect(32, -10, 2, 1, mid);
  rect(24, -19, 1, 13, edge);
  rect(2, -18, 5, 9, trim);
  rect(3, -17, 3, 7, glass);
  rect(36, -21, 2, 17, mid);
  rect(43, -8, 5, 1, mid);
  rect(50, -18, 1, 15, mid);
  rect(57, -11, 5, 2, ink);
  line(53, -13, 56, -16, edge);
  rect(64, -7, 5, 1, white);
  rect(1, -8, 2, 4, red);
  rect(35, -24, 4, 1, gold);
  rect(45, -20, 17, 2, '#d9e4df');
  rect(53, -23, 2, 2, blue);
  rect(7, -27, 8, 1, steel);
  rect(8, -17, 15, 10, paper);
  cross(16, -12, 1.5, sea);
  for (const a of [11, 55]) {
    depth(a, -8, 12, 12, dark, 3);
    depth(a + 3, -5, 6, 6, edge);
    rect(a + 5, -3, 2, 2, mid);
  }
  ctx.restore();
}
function outside(dawn = false) {
  const rand = seed(1937),
    narrow = W < 430 && H > 390,
    ground = round(H * (narrow ? 0.75 : 0.825));
  const high = narrow ? Math.min(175, H * 0.31) : Math.min(H * 0.5, 173),
    left = round(W * (narrow ? 0.34 : 0.595)),
    top = round(ground - high);
  const sky = dawn
    ? ['#496489', '#64819a', '#809bac', '#aeafb0', '#debba4', '#f6c28d']
    : ['#19263f', '#23324f', '#30415f', '#485674', '#716480', '#a5767f'];
  rect(0, 0, W, H, sky[0]);
  for (let j = 1; j < 26; j++) {
    const q = j / 5,
      i = Math.floor(q);
    rect(
      0,
      round(ground * (0.08 + j * 0.024)),
      W,
      H,
      blend(sky[i], sky[Math.min(i + 1, 5)], q - i),
    );
  }
  for (let j = 0; j < W / 6; j++) {
    const x = round(rand() * W),
      y = round(rand() * ground * 0.6);
    if (rand() < 0.09) sparkle(x, y, Math.sin(anim / 600 + j) > 0.35 ? paper : edge, 1);
    else rect(x, y, 1, 1, rand() > 0.55 ? edge : fog);
  }
  const moonX = round(W * (narrow ? 0.82 : 0.56)),
    moonY = round(ground * (narrow ? 0.12 : 0.2));
  for (let i = 0; i < 6; i++) oval(moonX, moonY, 12 + 5 * i, 12 + 5 * i, '#ffe89c0b');
  for (let a = -11; a <= 11; a++)
    for (let b = -11; b <= 11; b++) {
      if (a * a + b * b <= 125 && (dawn || (a - 5) ** 2 + (b + 4) ** 2 > 103))
        rect(moonX + a, moonY + b, 1, 1, paper);
    }
  for (let j = 0; j < 13; j++) {
    const x = ((rand() * (W + 160) + anim / 600) % (W + 160)) - 80,
      y = ground * (0.32 + rand() * 0.3);
    for (let k = 0; k < 6; k++)
      rect(x + rand() * 44, y - rand() * 5, 14 + rand() * 32, 2 + round(rand() * 3), '#bcc3d02b');
  }
  for (let k = 0; k < 2; k++)
    for (let x = 0; x < W; ) {
      const h = round((0.05 + rand() * 0.21) * ground),
        y = ground - (k ? 15 : 32) - h,
        b = 14 + round(rand() * 18);
      rect(x, y, b, H, k ? '#273b56' : '#434969');
      rect(x + 4, y - 4, 7, 4, k ? '#273b56' : '#434969');
      for (let i = 4; i < b - 3; i += 5)
        for (let j = 4; j < h; j += 7)
          if (rand() < 0.32) rect(x + i, y + j, 2, 3, rand() > 0.5 ? '#d3a573' : '#7390a1');
      x += b + round(rand() * 5);
    }
  rect(0, ground - 18, W, 21, '#20374d');
  for (let x = 0; x < W; x += 11) rect(x, ground - 9 + rand() * 6, 7, 1, '#4e6b7b');
  // The west wing, stairwell and illuminated emergency entrance.
  const hospital = (x, y, w, col, glass) => {
    rect(x - 2, y - 2, w + 4, ground - y + 3, ink);
    rect(x, y, w, ground - y, col);
    rect(x - 3, y - 3, w + 6, 5, ink);
    rect(x - 2, y - 3, w + 4, 1, '#8094a6');
    rect(x, y + 2, w, 4, '#18263e69');
    for (let dy = y + 11; dy < ground - 33; dy += 22) {
      rect(x, dy - 2, w, 17, '#17254054');
      rect(x, dy + 15, w, 1, '#a6b2c658');
      for (let dx = x + 5; dx < x + w - 10; dx += 16) {
        const lit = rand() > 0.52;
        rect(dx - 1, dy - 1, 13, 15, ink);
        rect(dx, dy, 11, 12, lit ? '#e2a96f' : glass);
        rect(dx, dy, 11, 5, lit ? '#ffda8f' : '#587897');
        rect(dx + 5, dy, 1, 12, mid);
        rect(dx - 1, dy + 12, 13, 1, '#93a6b4');
        rect(dx, dy, 11, 2, lit ? '#ffe3a7' : '#7893a6');
        if ((dx + dy) % 5 < 3)
          for (let j = 0; j < 3; j++)
            rect(dx, dy + j * 2, 11, 1, lit ? '#a0725f84' : '#2c3e5780');
        if ((dx + dy) % 4 === 1) rect(dx + 7, dy + 7, 3, 5, lit ? '#ae7662' : '#273c57');
        rect(dx + 5, dy, 1, 12, mid);
        rect(dx, dy + 12, 11, 1, '#aed0db');
        if (lit) depth(dx - 5, dy - 4, 21, 19, '#ffbd550d');
      }
    }
  };
  hospital(left - 34, top + 40, 69, '#536a7b', '#32465e');
  rect(left + 17, top - 13, 25, 13, mid);
  rect(left + 19, top - 11, 22, 2, edge);
  rect(left + 42, top - 25, 2, 25, ink);
  rect(left + 41, top - 26, 4, 3, red);
  hospital(left, top, W - left - 13, '#738797', '#374e6c');
  const door = round(left + (W - left) * 0.39),
    y = ground - 52;
  rect(door - 28, top - 10, 56, ground - top + 10, ink);
  rect(door - 26, top - 8, 52, ground - top + 7, '#416070');
  for (let j = top - 2; j < ground - 56; j += 7) rect(door - 26, j, 52, 1, '#4a6e78');
  rect(door - 29, top - 12, 58, 4, ink);
  rect(door - 29, top - 12, 58, 1, fog);
  depth(door - 15, top, 31, 31, '#2a4559', 5);
  cross(door + 1, top + 16, 4, '#254552');
  cross(door, top + 14, 4, '#82e0c5');
  cross(door, top + 14, 3, '#c8f5d0');
  for (let j = top + 39; j < y - 9; j += 14) {
    rect(door - 21, j, 42, 11, ink);
    for (let a = -19; a < 19; a += 10) rect(door + a, j + 1, 8, 8, '#6ea6ab');
  }
  rect(door - 51, y + 8, 102, 45, ink);
  for (let i = -47; i < 47; i += 12) {
    rect(door + i, y + 14, 10, 37, '#ffd68b');
    rect(door + i, y + 22, 10, 29, '#da9263');
  }
  rect(door - 22, y + 16, 44, 36, mid);
  rect(door - 20, y + 18, 40, 34, '#ffdfa1');
  for (const i of [-13, -1, 11]) rect(door + i, y + 20, 2, 32, mid);
  rect(door - 20, y + 35, 40, 3, '#579194');
  rect(door - 57, y - 3, 114, 20, ink);
  rect(door - 56, y - 2, 112, 14, jade);
  rect(door - 56, y - 2, 112, 2, teal);
  center('RIVERSIDE GENERAL', door, y + 2, white);
  for (const a of [-53, 49]) {
    rect(door + a, y + 14, 5, 38, mid);
    rect(door + a, y + 15, 2, 37, fog);
  }
  for (const a of [-33, 0, 33]) rect(door + a - 7, y + 14, 14, 2, paper);
  rect(0, ground, W, H - ground, '#59697c');
  rect(0, ground, W, 2, '#8d98a1');
  rect(0, ground + 13, W, 3, '#859098');
  rect(0, ground + 16, W, 3, ink);
  for (let x = 0; x < W; x += 22) line(x, ground, x - 4, ground + 13, '#414f68');
  rect(0, ground + 19, W, H - ground, '#29394f');
  for (let x = 0; x < W; x += 40) rect(x, ground + 36, 21, 2, '#ad946c');
  for (let a = -42; a < 46; a += 15) rect(door + a, ground + 21, 8, 28, '#839295');
  for (let k = 0; k < 100; k++)
    rect(rand() * W, ground + 20 + rand() * 58, rand() * 15, 1, '#b6c8d121');
  for (let x = 2; x < left - 53; x += 22) tree(x, ground, 22 + round(rand() * 12), rand);
  tree(left - 43, ground + 1, 44, rand);
  tree(W - 7, ground, 53, rand);
  lamp(left - 56, ground + 7);
  lamp(W - 16, ground + 6);
  forecourt(ground, door, left, top, narrow, dawn);
  oval(W - 45, ground + 21, 37, 4, '#1a2948a3');
  ambulance(W - 82, ground + 19);
  for (let x = 0; x < left - 62; x += 17) {
    rect(x, ground - 12, 2, 12, mid);
    rect(x, ground - 11, 17, 1, edge);
  }
  if (!narrow) lamp(14, ground + 6);
  const driver = narrow ? left + 12 : door - 40;
  oval(driver, ground + 8, 10, 3, '#202b4077');
  person(4, driver, ground + 8, 'left');
  const visitor = round(driver - 23 + (reduced ? 0 : Math.min(0, (t - 1500) / 30)));
  oval(visitor, ground + 9, 9, 3, '#202b4077');
  person(
    0,
    visitor,
    ground + 9,
    'right',
    anim > 0 && t < 1500 ? 1 + (Math.floor(t / 140) % 3) : 0,
  );
}
// A small shadowed arcade wordmark, hand set in two colours.
const logoFont = {
  M: ['1100011', '1110111', '1111111', '1101011', '1100011', '1100011', '1100011'],
  L: ['11000', '11000', '11000', '11000', '11000', '11000', '11111'],
  S: ['011111', '110000', '110000', '011110', '000011', '000011', '111110'],
  Q: ['011110', '110011', '110011', '110011', '110011', '110110', '011111'],
  U: ['110011', '110011', '110011', '110011', '110011', '110011', '011110'],
  E: ['11111', '11000', '11000', '11110', '11000', '11000', '11111'],
  T: ['111111', '111111', '001100', '001100', '001100', '001100', '001100'],
};
function logo(cx, y, s) {
  const cells = [];
  let n = 0;
  for (const ch of 'MLS QUEST') {
    if (ch === ' ') {
      n += 2;
      continue;
    }
    const rows = logoFont[ch];
    rows.forEach((row, j) =>
      [...row].forEach((v, i) => {
        if (v === '1') cells.push([n + i, j, n < 21]);
      }),
    );
    n += rows[0].length + 1;
  }
  const x = round(cx - ((n - 1) * s) / 2);
  for (const [i, j] of cells) rect(x + i * s - 2, y + j * s - 2, s + 4, 2 * s + 4, dark);
  for (const [i, j, a] of cells) rect(x + i * s, y + j * s + s, s, s, a ? '#577293' : '#aa553c');
  for (const [i, j, a] of cells)
    rect(
      x + i * s,
      y + j * s,
      s,
      s,
      a ? (j === 6 ? '#b8dbe3' : white) : j < 2 ? '#ffe290' : gold,
    );
  sparkle(x - 5, y + 1, teal, 3);
  sparkle(x + (n - 1) * s + 7, y + 6 * s, white, 2);
  const by = y + 8 * s + 9;
  depth(cx - 74, by - 5, 148, 17, ink, 3);
  center('THE CONTROL GROUP', cx, by, paper);
  rect(cx - 69, by + 3, 7, 1, teal);
  rect(cx + 62, by + 3, 7, 1, teal);
}
