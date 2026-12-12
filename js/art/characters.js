'use strict';
// Draw each person from the soles up. The same palette and cut are used in dialogue and on the floor.
const cast = [
  // name, complexion, shade, hair base and light, scrub base and shade, haircut
  ['Alex', '#edb488', '#bd785e', '#553e38', '#896044', '#486e91', '#385782', 'part'],
  ['Jo', '#af704f', '#814a3e', '#302c3a', '#544050', '#746786', '#655785', 'bun'],
  ['Ren', '#edb287', '#ba765b', '#2c3041', '#495065', '#478c8d', '#386979', 'bob'],
  ['Sam', '#bc815e', '#8e5449', '#362f37', '#5c4541', '#51766e', '#41616a', 'crop'],
  ['Dana', '#b67b59', '#8a574b', '#49404b', '#8e8182', '#429894', '#336576', 'twist'],
  ['Dr. Okoye', '#925c46', '#683f38', '#282636', '#4f3b40', '#438583', '#30586c', 'crop'],
  ['Jordan', '#f1c098', '#c38865', '#854d36', '#b5784a', '#86b8be', '#62839b', 'wave'],
  ['Robin', '#d79b76', '#af7158', '#463438', '#765040', '#a992bc', '#78638f', 'part'],
  ['Ari', '#eab088', '#b7715b', '#523134', '#a85c3f', '#5672ad', '#344f86', 'bun'],
  ['Lou', '#cb8964', '#925945', '#383545', '#6c6070', '#388f89', '#356273', 'part'],
];

// Palettes are shared by every pose. Shades are constant, with the light above the left shoulder.
function blend(a, b, t) {
  const mix = (i) =>
    round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t);
  return '#' + [1, 3, 5].map((i) => mix(i).toString(16).padStart(2, '0')).join('');
}
const models = cast.map(([, skin, shade, hair, shine, shirt, fold, cut], id) => ({
  id,
  skin,
  shade,
  hair,
  shine,
  shirt,
  fold,
  cut,
  light: blend(skin, '#fff4c7', 0.35),
  cheek: blend(skin, '#dc6454', 0.37),
  lip: blend(shade, '#5b3036', 0.52),
  root: blend(hair, '#140f23', 0.42),
  glint: blend(shine, '#ffe1b2', 0.24),
  collar: blend(shirt, '#cdefed', 0.42),
  trouser: blend(fold, ink, 0.28),
  pleat: blend(fold, ink, 0.65),
}));
function drawHair(p, side, back) {
  const { hair: h, root: r, shine: l, glint: g, cut } = p;
  const bob = cut === 'bob',
    short = cut === 'crop',
    curly = cut === 'twist',
    bun = cut === 'bun' || curly;
  // Base silhouette, then a distinct part, fringe and crown for each cut.
  depth(-13, short ? 2 : 0, 26, short ? 14 : 17, dark, 6);
  depth(-12, short ? 3 : 1, 24, short ? 13 : 15, r, 5);
  depth(-11, short ? 4 : 1, 21, 12, h, 4);
  if (bun) {
    const k = side ? -7 : 1;
    depth(k - 8, -5, 16, 11, dark, 4);
    depth(k - 7, -4, 14, 10, r, 3);
    depth(k - 6, -4, 11, 7, h, 3);
    line(k - 5, 0, k - 2, -3, l, 2);
    rect(k, -3, 3, 1, l);
    rect(k - 5, 1, 10, 2, curly ? '#857490' : '#cb6955');
    rect(k - 3, 1, 5, 1, curly ? lilac : '#ec9870');
    depth(-10, 3, 20, 11, h, 3);
    for (const [u, v] of [
      [-11, 9],
      [-8, 8],
      [-5, 7],
      [2, 5],
      [6, 7],
    ]) {
      line(u, v, u + 3, v - 3, l, 2);
      rect(u + 2, v - 2, 2, 1, g);
    }
    if (curly) {
      for (const [u, v] of [
        [-12, 5],
        [-8, 3],
        [-4, 4],
        [2, 3],
        [7, 5],
        [10, 9],
        [-13, 10],
      ]) {
        depth(u - 1, v - 1, 6, 6, r);
        depth(u, v, 4, 4, h, 1);
        rect(u, v, 3, 1, l);
      }
      line(-4, 11, 2, 5, l, 2);
      line(-3, 10, 1, 6, '#b6aab0');
    }
  } else if (short) {
    for (let n = 0; n < 3; n++)
      for (let i = 0; i < 5; i++) {
        const x = i * 4 - 10 + (n % 2),
          y = 3 * n + Math.abs(i - 2) + 1;
        depth(x - 1, y - 1, 6, 5, n === 0 ? dark : r, 2);
        depth(x, y, 5, 4, h, 1);
        rect(x + 1, y, 2, 1, l);
      }
    rect(-11, 11, 3, 6, h);
    rect(9, 11, 3, 6, r);
  } else if (bob) {
    for (const x of [-11, -8, -4, 1, 6, 9]) {
      line(x, 7, x > 0 ? x - 3 : x + 3, 3, l, 2);
      rect(x, 7, 2, 1, g);
    }
    rect(-12, 9, 23, 6, h);
    rect(-11, 14, 20, 2, r);
    for (const x of [-8, -2, 4, 8]) {
      rect(x, 10, 1, 5, r);
      rect(x, 14, 1, 3, p.shade);
    }
    rect(-10, 15, 3, 2, h);
    rect(6, 14, 3, 2, h);
  } else {
    depth(-9, 0, 13, 6, dark);
    depth(-8, 1, 13, 5, h);
    depth(-11, 6, 22, 8, h, 2);
    if (cut === 'wave') {
      for (const [x, y] of [
        [-13, 8],
        [-10, 4],
        [-8, 1],
        [-4, 3],
        [2, 0],
        [6, 3],
        [8, 6],
        [-4, 9],
        [4, 9],
      ]) {
        depth(x - 1, y - 1, 7, 6, r, 2);
        depth(x, y, 6, 5, h, 2);
        rect(x + 1, y, 4, 2, l);
        rect(x, y + 2, 2, 2, l);
        rect(x + 1, y + 1, 2, 1, g);
      }
    } else {
      rect(-5, -1, 6, 2, dark);
      rect(-4, 0, 6, 2, h);
      rect(3, 0, 4, 2, dark);
      rect(3, 1, 3, 2, l);
      for (const [x, y, w] of [
        [-10, 8, 6],
        [-8, 9, 7],
        [-3, 8, 5],
        [3, 6, 3],
        [7, 8, 3],
      ]) {
        line(x, y, x + w, y - w + 2, l, 2);
        rect(x + 1, y - 1, 3, 1, g);
      }
      line(-12, 10, -7, 10, h, 2);
      line(2, 7, 7, 12, r, 2);
      line(4, 7, 9, 11, h, 2);
    }
  }
  if (back) {
    const len = bob ? 27 : 22;
    depth(-12, 7, 24, len - 5, dark, 4);
    depth(-11, 7, 22, len - 6, r, 4);
    depth(-10, 6, 20, len - 9, h, 4);
    for (const x of [-9, -5, 1, 6, 9]) {
      rect(x, 10, 1, 3, l);
      rect(x - 1, len - 4, 2, 3, r);
    }
    if (bun) {
      depth(-7, 4, 14, 10, r, 4);
      depth(-6, 4, 12, 8, h, 3);
      line(-5, 8, -1, 5, l, 2);
    }
  }
}
const fringes = {
  part: [16, 14, 14, 13, 12, 11, 10, 11, 13, 14, 15, 12, 11, 10, 11, 12, 14, 16],
  wave: [16, 15, 14, 11, 12, 13, 14, 14, 13, 12, 12, 11, 12, 13, 15, 15, 14, 16],
  crop: [14, 12, 11, 11, 10, 10, 11, 10, 10, 10, 11, 10, 10, 10, 11, 12, 13, 15],
  twist: [15, 14, 13, 12, 13, 12, 11, 11, 10, 10, 11, 11, 12, 12, 13, 12, 14, 15],
  bun: [16, 14, 13, 13, 12, 11, 11, 10, 10, 10, 10, 11, 11, 12, 12, 13, 14, 16],
};
function drawHead(p, side, back, gear, blink, speaking) {
  const { id, skin, light, shade, lip, hair, root, shine, cheek, cut } = p;
  const bob = cut === 'bob',
    short = cut === 'crop',
    beard = id === 5;
  const edgeSkin = blend(shade, dark, 0.38);
  if (bob) {
    depth(-14, 5, 28, 24, dark, 5);
    depth(-13, 6, 26, 22, root, 4);
    for (const x of [-12, -10, 9, 11]) rect(x, 10, 2, 15, hair);
  }
  if (back) {
    drawHair(p, side, back);
    return;
  }
  const left = side ? -4 : -10,
    rightX = side ? 11 : 9;
  depth(left - 2, 6, rightX - left + 4, 23, dark, 6);
  depth(left - 1, 7, rightX - left + 2, 21, edgeSkin, 5);
  depth(left, 8, rightX - left + 1, 19, shade, 5);
  depth(left + 1, 10, rightX - left - 1, 16, skin, 4);
  rect(left + 2, 12, rightX - left - 3, 11, skin);
  rect(left + 4, 24, rightX - left - 7, 2, skin);
  rect(left + 1, 15, 1, 6, light);
  rect(left + 2, 13, 3, 1, light);
  drawHair(p, side, back);
  // Broken highlights follow the crown without adding texture noise.
  for (const [x, y, length] of short
    ? [
        [-8, 6, 3],
        [-4, 5, 4],
        [1, 5, 2],
      ]
    : [
        [-9, 5, 3],
        [-6, 4, 4],
        [-1, 3, 2],
      ]) {
    ctx.fillStyle = p.glint;
    ctx.fillRect(x, y, length, 0.5);
    ctx.fillStyle = shine;
    ctx.fillRect(x - 1, y + 0.5, 2, 0.5);
  }
  // The lower hairline reveals the forehead.
  if (side) {
    rect(1, 12, 9, 5, skin);
    rect(2, 10, 6, 3, skin);
    rect(8, 11, 2, 2, shade);
    depth(-12, 6, 14, 17, root, 4);
    depth(-11, 5, 12, 15, hair, 4);
    rect(-10, 10, 3, 6, shine);
    rect(-7, 9, 3, 3, shine);
    rect(-9, 11, 3, 1, p.glint);
    rect(-1, 11, 2, 9, root);
    rect(1, 11, 1, 6, hair);
    rect(11, 18, 2, 3, dark);
    rect(10, 18, 2, 2, skin);
    if (bob) {
      rect(-11, 17, 10, 9, hair);
      rect(-7, 14, 2, 8, shine);
    }
  } else {
    for (let i = -9; i <= 8; i++) {
      const y = fringes[cut]?.[i + 9];
      if (y !== undefined) {
        rect(i, y, 1, 17 - y, shade);
        rect(i, y + 1, 1, 16 - y, skin);
      }
    }
    if (bob) {
      rect(-8, 15, 16, 2, skin);
      rect(-3, 13, 2, 3, skin);
      rect(4, 12, 1, 4, skin);
    }
    if (!short) {
      rect(-10, 12, 2, 5, hair);
      rect(8, 12, 2, 5, root);
    }
    if (bob) {
      for (const x of [-11, 9]) {
        rect(x, 10, 3, 15, hair);
        rect(x, 13, 1, 8, shine);
      }
    }
  }
  for (const e of side ? [-2] : bob ? [] : [-11, 10]) {
    depth(e - 2, 16, 5, 7, dark, 2);
    depth(e - 1, 17, 3, 5, shade, 1);
    rect(e - 1, 17, 2, 3, skin);
    rect(e, 19, 1, 1, lip);
    if (id === 4) rect(e - 1, 22, 2, 2, gold);
  }
  // Fine accents use half units. Broad colour blocks stay on the original grid.
  const accent = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };

  const eyes = side ? [7] : [-5, 4];
  for (const e of eyes) {
    accent(e - 2.5, 14, 4.5, 1, root);
    accent(e + (e > 0 ? 2 : -3), 14.5, 1, 1, root);
    accent(e - 2, 16.5, 4.5, 1, root);
    if (!blink) {
      accent(e - 2, 17.5, 4, 1.5, '#f3deca');
      accent(e - 1 + (side ? 0.5 : 0), 17, 2, 2.5, dark);
      accent(e - 2, 19.5, 3, 0.5, shade);
    }
  }
  if (!side) {
    rect(-1, 19, 1, 2, light);
    rect(0, 21, 2, 1, shade);
  }
  if (beard) {
    rect(left, 20, 2, 5, root);
    if (!side) rect(8, 20, 2, 4, hair);
    rect(left + 1, 23, 3, 3, hair);
    rect(left + 3, 25, rightX - left - 6, 3, root);
    rect(left + 2, 24, 3, 2, root);
    rect(side ? 4 : -3, 22, 6, 1, hair);
  }
  const m = side ? 7 : -1;
  rect(m - 1, 23, 4, 1, lip);
  if (speaking) {
    rect(m, 23, 3, 2, lip);
    rect(m, 23, 2, 1, paper);
  } else accent(m, 24, 2, 0.5, shade);
  if (gear >= 2 || id === 3 || id === 4) {
    const rim = gear >= 2 ? '#355671' : id === 4 ? '#d6a34f' : dark;
    if (side) rect(-1, 16, 7, 2, rim);
    else rect(-1, 17, 2, 1, rim);
    for (const e of eyes) {
      const x = e - 4,
        y = 15;
      rect(x + 1, y, 7, 1, rim);
      rect(x + 1, y + 6, 7, 1, rim);
      rect(x, y + 1, 1, 5, rim);
      rect(x + 8, y + 1, 1, 5, rim);
      if (gear >= 2) {
        rect(x + 1, y + 1, 7, 5, '#78d7ef59');
        rect(x - 1, y + 1, 1, 5, rim);
        rect(x + 2, y + 6, 5, 1, steel);
      }
      rect(x + 1, y + 1, 2, 1, white);
      rect(x + 1, y + 2, 1, 1, white);
    }
  }
}

// A stride has a contact pose on either foot and a passing pose between them.
function drawShoes(p, side, back, stride) {
  const { trouser, fold, pleat } = p;
  for (const foot of [-1, 1]) {
    const swing = foot * stride,
      dx = side ? (stride ? swing * 6 : foot * 2) : foot * 5,
      dy = swing < 0 ? -3 : 0;
    const leg = side && foot === -1 ? pleat : trouser;
    for (let j = 0; j < 13; j++) {
      const y = 46 + j + dy,
        x = side ? round(dx * (j / 12)) : dx;
      rect(x - 5, y, 10, 1, dark);
      rect(x - 4, y, 8, 1, leg);
      rect(x - 4, y, 2, 1, fold);
      rect(x + 2, y, 2, 1, pleat);
      if (j === 8 || j === 11) rect(x - 3, y, 4, 1, pleat);
    }
    const x = dx + (side ? 1 : foot < 0 ? -1 : 1),
      y = 58 + dy;
    depth(x - 6, y, 12, 6, dark, 2);
    depth(x - 5, y + 1, 10, 4, trim, 1);
    rect(x - 4, y + 1, 8, 2, back ? trim : '#e4e9df');
    rect(x - 4, y + 4, 8, 1, porcelain);
    rect(x - 2, y + 1, 4, 1, steel);
    rect(x - 4, y + 2, 2, 1, back ? p.shirt : paper);
    if (side) {
      rect(x + 2, y - 1, 3, 1, dark);
      rect(x + 5, y + 2, 2, 2, dark);
      rect(x + 2, y + 1, 2, 1, white);
    }
  }
}
function drawUniform(p, side, back, step, gear) {
  const { shirt, fold, collar, id, skin, shade } = p;
  const coat = gear >= 1,
    hand = gear >= 3 ? '#61b5e1' : skin,
    knuckle = gear >= 3 ? '#3e749c' : shade;
  const c = coat ? '#ecf1eb' : shirt,
    hi = coat ? '#fffff5' : collar,
    lo = coat ? '#b9cdd2' : fold;
  const seam = coat ? '#8198ad' : p.trouser;
  const patient = id === 6 || id === 7,
    stride = [0, 1, 0, -1][step];

  ctx.translate(0, Math.abs(stride) ? -1 : 0);
  const u = side ? 8 : 10,
    bottom = coat ? 53 : patient ? 51 : 48;
  depth(-u - 1, 26, 2 * u + 2, bottom - 25, dark, 3);
  depth(-u, 27, 2 * u, bottom - 27, seam, 2);
  rect(-u + 1, 29, 2 * u - 2, bottom - 30, lo);
  rect(-u + 2, 29, 2 * u - 5, bottom - 32, c);
  rect(-u + 2, 31, 2, bottom - 35, hi);
  rect(-u + 2, bottom - 3, 5, 1, lo);
  rect(u - 5, bottom - 6, 4, 1, seam);
  rect(-u + 2, bottom - 2, 2 * u - 4, 1, lo);
  if (!side && !back) {
    rect(-u + 3, 36, 5, 5, lo);
    rect(-u + 3, 36, 5, 1, hi);
  }
  rect(-4, 24, 8, 7, shade);
  rect(-3, 27, 6, 4, skin);
  if (side) {
    rect(-3, 25, 4, 4, shade);
    rect(-3, 27, 7, 2, shirt);
  }
  if (side) {
    rect(4, 26, 3, 5, shade);
    rect(5, 31, 2, 3, lo);
    rect(5, 35, 1, 10, lo);
    rect(-6, 47, 4, 1, lo);
    if (coat) {
      rect(3, 32, 4, 3, hi);
      rect(6, 35, 1, 4, lo);
    }
  } else if (back) {
    rect(-6, 27, 12, 5, c);
    rect(-6, 29, 12, 2, lo);
    rect(-6, 31, 12, 1, hi);
    line(0, 33, 0, bottom - 4, lo);
    rect(2, 39, 4, 1, hi);
    rect(-6, 42, 4, 1, lo);
    if (coat) {
      rect(-8, 43, 16, 2, lo);
      rect(-6, 43, 11, 1, hi);
    }
  } else {
    for (const side of [-1, 1]) {
      line(side * 5, 28, side, 33, lo, 2);
      line(side * 5, 29, side, 34, hi);
      if (coat) {
        line(side * 5, 28, side * 2, 35, shirt, 2);
        line(side * 7, 29, side * 5, 33, lo, 2);
        line(side * 6, 33, side, 39, seam);
        line(side * 6, 32, side, 38, hi);
      }
    }
    rect(-1, 30, 3, 2, skin);
    rect(-2, 30, 1, 1, shade);
    rect(2, 30, 1, 1, shade);
    if (coat) {
      rect(0, 39, 1, 13, lo);
      for (const y of [40, 44, 48]) rect(-1, y, 1, 1, seam);
    }
    rect(-8, 40, 6, 5, lo);
    rect(-7, 41, 4, 3, c);
    rect(-8, 40, 6, 1, hi);
    if (patient) {
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 3; i++) rect(i * 5 - 6 + (j % 2), 34 + j * 5, 2, 1, lo);
    } else {
      rect(2, 34, 7, 8, seam);
      rect(2, 34, 6, 7, white);
      rect(2, 34, 6, 2, id === 4 ? gold : red);
      rect(4, 32, 2, 3, mid);
      rect(3, 37, 2, 3, steel);
      rect(6, 37, 2, 1, edge);
      rect(6, 39, 2, 1, edge);
      if (id === 5) {
        line(-5, 27, -6, 34, ink, 2);
        line(-6, 34, -3, 37, ink, 2);
        line(-3, 37, -1, 35, ink, 2);
        line(0, 35, 1, 29, ink);
        rect(-4, 37, 1, 4, dark);
        depth(-6, 39, 5, 5, dark, 1);
        rect(-5, 40, 3, 3, fog);
        rect(-5, 40, 2, 1, white);
      } else if (coat) {
        rect(-7, 37, 1, 3, blue);
        rect(-5, 38, 1, 2, red);
      }
    }
  }
  if (side && stride) {
    const far = 8 * stride;
    depth(far - 2, 39, 6, 9, dark);
    rect(far - 1, 40, 4, 6, knuckle);
  }
  for (const sideSign of side ? [1] : [-1, 1]) {
    const swing = sideSign * stride,
      ux = side ? -2 : sideSign * 11;
    const elbow = side ? ux - 3 * swing : sideSign * 13,
      handX = side ? ux - 6 * swing : sideSign * 13;
    const dy = side ? -2 * Math.abs(swing) : -swing,
      Y = 44 + dy;
    for (let j = 0; j < 15 + dy; j++) {
      const sx =
        j < 7
          ? round(ux + ((elbow - ux) * j) / 7)
          : round(elbow + ((handX - elbow) * (j - 7)) / (8 + dy));
      const sleeve = j < (coat ? 14 + dy : 8),
        y = 29 + j;
      rect(sx - 4, y, 8, 1, dark);
      rect(sx - 3, y, 6, 1, sleeve ? lo : knuckle);
      rect(sx - 3, y, sleeve ? 4 : 3, 1, sleeve ? c : hand);
      if (j < 4) rect(sx - 2, y, 4, 1, hi);
      if (j === (coat ? 12 + dy : 6)) rect(sx - 3, y, 6, 1, seam);
      if (gear >= 3 && j === 13 + dy) rect(sx - 3, y, 6, 1, hand);
    }
    depth(handX - 4, Y - 1, 8, 6, dark, 2);
    depth(handX - 3, Y - 1, 6, 5, knuckle, 2);
    rect(handX - 2, Y - 1, 4, 4, hand);
    rect(handX + 1, Y + 1, 1, 2, knuckle);
    rect(handX - 2, Y - 2, 4, 2, hand);
    depth(ux - 4, 28, 8, 6, dark, 3);
    depth(ux - 3, 29, 6, 5, c);
    if (!side) {
      const sx = sideSign < 0 ? -11 : 6;
      rect(sx, 28, 5, 6, c);
      rect(sx, 28, 5, 1, lo);
      rect(sideSign < 0 ? -10 : 9, 33, 1, 4, lo);
      rect(sideSign < 0 ? -11 : 9, 35, 2, 1, seam);
    } else rect(ux + 1, 30, 3, 3, c);
    if (!back && !patient && (side || sideSign === 1)) {
      depth(ux - 2, 31, 5, 4, fold, 1);
      rect(ux - 1, 32, 3, 1, hi);
    }
    rect(ux - 2, 29, 4, 1, hi);
    rect(ux - 3, 31, 1, 2, hi);
  }
}
// Cache small transparent frames so walking and talking only blit sprites.
const frames = new Map();
function person(id, x, y, dir = 'down', step = 0, gear = 0, s = 1, talking = false) {
  const side = dir === 'left' || dir === 'right',
    back = dir === 'up';
  const blink =
    view !== 'choose' && !reduced && !back && (Math.floor(t / 110) + id * 7) % 39 === 0;
  const speaking = talking && !reduced && Math.floor(t / 195) % 2 === 0;
  const pose = side ? 'side' : dir;
  const k = [id, pose, step, gear, blink, speaking].join('/');
  if (!frames.has(k)) {
    const frame = document.createElement('canvas');
    frame.width = 80;
    frame.height = 144;
    const parent = ctx;
    ctx = frame.getContext('2d');
    ctx.scale(2, 2);
    ctx.translate(20, 8);

    // Anchor the walking cycle at the soles. Separate scales lengthen the legs
    // and narrow the head while preserving the footprint of each map tile.
    ctx.save();
    ctx.translate(0, -19);
    ctx.scale(0.75, 1.296875);
    drawShoes(models[id], side, back, [0, 1, 0, -1][step]);
    ctx.restore();
    ctx.save();
    ctx.translate(0, -11);
    ctx.scale(0.75, 1.125);
    drawUniform(models[id], side, back, step, gear);
    ctx.restore();
    ctx.translate(0, -1 - (step % 2));
    ctx.scale(0.625, 0.75);
    drawHead(models[id], side, back, gear, blink, speaking);
    ctx = parent;
    frames.set(k, frame);
  }
  ctx.save();
  ctx.translate(round(x), round(y));
  ctx.scale(dir === 'left' ? -s : s, s);
  ctx.drawImage(frames.get(k), -10, -36, 20, 36);
  ctx.restore();
}
function avatar(id, x, y, s = 2, gear = 0) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(round(x - 10 * s), round(y), 20 * s, 19 * s);
  ctx.clip();
  person(id, x, y + 35 * s, 'down', 0, gear, s);
  ctx.restore();
}
// Crop the same sprite for conversation close-ups and the staff badge picker.
function portrait(id, x, y, w, h, scale, talking = false) {
  const p = models[id];
  ctx.save();
  ctx.beginPath();
  ctx.rect(round(x), round(y), w, h);
  ctx.clip();
  rect(x, y, w, h, blend(p.fold, ink, 0.35));
  rect(x, y + h * 0.55, w, h * 0.5, blend(p.fold, ink, 0.55));
  rect(x + 3, y + 3, 9, 1, fog);
  rect(x + 3, y + 3, 1, 5, fog);
  rect(x + w - 9, y + 3, 6, 2, teal);
  const zoom = scale * 1.32;
  person(id, x + w / 2, y + 35 * zoom + 1, 'down', 0, id === 9 ? 3 : 0, zoom, talking);
  ctx.restore();
}
