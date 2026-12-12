'use strict';
// Style C. Each frame uses 72 rows, with the origin at the top centre.
// name, complexion, hair, scrub colour, silhouette
const cast = [
  ['Alex', '#f3a45c', '#623620', '#087578', 'sweep'],
  ['Jo', '#b26937', '#372324', '#883653', 'bun'],
  ['Ren', '#ffbd76', '#21202b', '#27548c', 'bob'],
  ['Sam', '#ca7d3f', '#372321', '#556e39', 'beard'],
  ['Dana', '#a95e32', '#524e55', '#19aeb4', 'twists'],
  ['Dr. Okoye', '#965429', '#251e21', '#414353', 'doctor'],
  ['Jordan', '#ffc28a', '#bd6329', '#96bde9', 'wave'],
  ['Robin', '#ce8146', '#342b2c', '#bba2d8', 'knot'],
  ['Ari', '#ef995d', '#963f24', '#21477f', 'pony'],
  ['Lou', '#e69550', '#20222b', '#147877', 'sweep'],
  ['Mira', '#ce8550', '#33202b', '#ba6239', 'bob'],
  ['Vale', '#e0a16b', '#777377', '#26354b', 'sweep'],
  ['Hale', '#b67645', '#251922', '#443a58', 'beard'],
  ['Pat', '#b4724b', '#36242a', '#bb5a37', 'knot'],
  ['Lee', '#db9351', '#42424c', '#615377', 'crop'],
];
function blend(a, b, t) {
  const mix = (i) =>
    round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t);
  return '#' + [1, 3, 5].map((i) => mix(i).toString(16).padStart(2, '0')).join('');
}

// Fill horizontal spans on an integer grid. The steps are part of the silhouette.
function silhouette(color, ...points) {
  const heights = points.filter((_, i) => i % 2);
  for (let y = Math.min(...heights); y < Math.max(...heights); y++) {
    const edges = [];
    for (let i = 0, j = points.length - 2; i < points.length; j = i, i += 2) {
      const a = points[i + 1],
        b = points[j + 1];
      if (a > y === b > y) continue;
      edges.push(round(points[i] + ((y + 0.5 - a) * (points[j] - points[i])) / (b - a)));
    }
    edges.sort((a, b) => a - b);
    for (let i = 0; i < edges.length; i += 2)
      rect(edges[i], y, edges[i + 1] - edges[i], 1, color);
  }
}
function styleFor(id, gear) {
  const [, skin, hair, cloth, cut] = cast[id];
  return {
    id,
    skin,
    hair,
    cloth,
    cut,
    shade: blend(skin, '#551f14', 0.46),
    root: blend(hair, '#101122', 0.48),
    glint: blend(hair, '#f5ae69', 0.26),
    fold: blend(cloth, '#07182b', 0.46),
    deep: blend(cloth, '#071421', 0.67),
    coat: gear >= 1 || id === 5 || id === 9,
    goggles: gear >= 2 || id === 9,
    gloves: gear >= 3 || id === 9,
    patient: id === 6 || id === 7,
  };
}
function drawProfile(p, back, blink, speaking) {
  const { cut, skin, shade, hair, root, glint } = p;
  const shape = silhouette;
  // Jaw, neck, and the shadow below the ear.
  shape(shade, -3, 9, 3, 11, 3, 21, -4, 17, -2, 15);
  shape(skin, -1, 12, 3, 13, 3, 21, 0, 18);
  shape(root, -5, 5, -2, 2, 4, 2, 6, 5, 4, 12, -3, 12);
  if (cut === 'bun' || cut === 'twists' || cut === 'knot') {
    const y = cut === 'knot' ? 9 : cut === 'bun' ? 0 : 2;
    depth(-9, y, 9, 8, root, 3);
    rect(-8, y + 1, 6, 4, hair);
    if (cut === 'twists')
      for (let i = 0; i < 3; i++) line(-8 + i * 2, y + 5, -5 + i * 2, y + 1, '#a19a95');
  }
  if (cut === 'pony') {
    shape(hair, -3, 5, -8, 2, -10, 4, -10, 10, -8, 12, -10, 19, -6, 15, -6, 8);
    rect(-9, 4, 3, 5, glint);
  }
  if (cut === 'bob') shape(root, -5, 6, 6, 6, 7, 15, 3, 16, -8, 15, -9, 13);
  if (back) rect(-3, 12, 6, 5, shade);
  if (!back) {
    shape(shade, -3, 6, 5, 4, 6, 9, 5, 14, 2, 14, -2, 11);
    shape(skin, 1, 5, 6, 5, 6, 9, 7, 10, 6, 10, 5, 14, 3, 14, 0, 11);
    rect(-2, 8, 2, 2, skin);
    if (cut === 'beard' || cut === 'doctor') {
      shape(root, -1, 9, 2, 12, 6, 12, 5, 15, 2, 15, -1, 12);
      rect(3, 12, 2, 1, shade);
    }
    rect(2, 7, 4, 1, '#2b1916');
    if (!blink) rect(4, 8, 1, 1, '#2b1916');
    if (speaking) rect(4, 11, 2, 1, '#642f26');
    if (p.goggles || cut === 'beard' || cut === 'twists') {
      const rim = p.goggles ? '#c4d9df' : cut === 'twists' ? '#edb246' : '#221d22';
      rect(-1, 7, 9, 1, rim);
      rect(1, 8, 1, 2, rim);
      rect(7, 8, 1, 2, rim);
      rect(1, 10, 7, 1, rim);
      if (p.goggles) rect(2, 8, 5, 2, '#c4e8fa66');
    }
  }
  if (cut === 'bob') {
    shape(hair, -9, 13, -6, 10, -5, 5, -2, 2, 4, 2, 6, 4, 6, 6, 3, 5, 0, 7, -1, 15, -6, 15);
    shape(root, -8, 14, -3, 8, 0, 7, -1, 15, -7, 15);
  } else if (cut === 'sweep' || cut === 'wave' || cut === 'beard') {
    shape(
      hair,
      -6,
      6,
      -3,
      3,
      0,
      3,
      1,
      2,
      4,
      2,
      5,
      1,
      7,
      2,
      7,
      5,
      4,
      5,
      1,
      6,
      0,
      8,
      -2,
      7,
      -3,
      11,
      -5,
      9,
    );
    shape(glint, -5, 6, -2, 3, 3, 3, 5, 1, 5, 3, 1, 4);
    if (cut === 'wave') {
      rect(-4, 2, 3, 3, glint);
      rect(5, 4, 3, 2, hair);
      rect(-6, 6, 3, 4, hair);
    }
  } else {
    shape(hair, -5, 7, -4, 4, -1, 2, 4, 2, 6, 4, 5, 5, 1, 5, -1, 8, -3, 8, -3, 11, -5, 9);
    if (cut === 'twists') {
      line(-4, 7, 0, 3, '#bdb5a9', 2);
      line(0, 5, 4, 3, '#898589');
    }
  }
  if (back) {
    depth(-5, 4, 11, 9, hair, 3);
    rect(-4, 10, 8, 3, root);
    if (cut === 'bob') rect(-5, 9, 10, 6, root);
    if (cut === 'sweep' || cut === 'wave') rect(5, 2, 2, 3, hair);
  }
}
function drawStride(p, side, stride) {
  const { fold, deep, cloth, patient, skin, shade } = p;
  for (const sign of side && stride === -1 ? [-1, 1] : [1, -1]) {
    const far = side && stride ? sign === stride : sign === 1;
    const lift = sign * stride < 0 ? 3 : 0;
    const foot = side ? sign * (stride ? 9 : 3) : far ? 4 : -7;
    const knee = round((foot + sign * 3) / 2) + (lift ? 3 : 0);
    const ankle = 68 - lift;
    silhouette(
      patient ? shade : deep,
      sign * 3 - 4,
      35,
      sign * 3 + 4,
      35,
      knee + 3,
      52,
      foot + 2,
      ankle,
      foot - 2,
      ankle,
      knee - 3,
      52,
    );
    silhouette(
      patient ? skin : far ? fold : cloth,
      sign * 3 - 3,
      36,
      sign * 3 + 3,
      36,
      knee + 2,
      50,
      foot,
      ankle,
      foot - 2,
      ankle,
      knee - 2,
      51,
    );
    if (!patient && !far) silhouette(fold, -6, 39, 0, 38, knee - 2, 54, foot - 2, 64);
    const shoe = p.id === 5 ? '#272532' : '#ffedda';
    silhouette(
      shoe,
      foot - 2,
      ankle,
      foot + 2,
      ankle,
      foot + 3,
      ankle + 2,
      foot + 6,
      ankle + 3,
      foot + 6,
      ankle + 4,
      foot - 2,
      ankle + 4,
    );
    rect(foot - 2, ankle + 2, 3, 2, p.id === 5 ? '#191820' : '#cfbdad');
  }
}
function drawScrubs(p, back, side, stride) {
  const { cloth, fold, deep, skin, shade, coat, patient, gloves } = p;
  const shape = silhouette;
  const sleeve = coat ? '#fff3e3' : cloth;
  const shadow = coat ? '#c5b8ad' : fold;
  function arm(sign) {
    const x = side ? (sign < 0 ? -3 : 6) : sign * 8,
      swing = sign * stride * (side ? 8 : 2),
      hand = x + swing + sign;
    const end = 43 - (swing ? 2 : 0);
    const elbow = x + round(swing * 0.45);
    shape(
      coat ? shadow : shade,
      x - 2,
      23,
      x + 2,
      23,
      elbow + 2,
      32,
      hand + 2,
      end,
      hand - 2,
      end,
      elbow - 3,
      33,
    );
    shape(
      coat ? sleeve : skin,
      x,
      25,
      x + 2,
      25,
      elbow + 1,
      32,
      hand + 2,
      end,
      hand,
      end,
      elbow - 1,
      33,
    );
    rect(hand - 2, end - 1, 4, 4, gloves ? '#418ac9' : shade);
    rect(hand, end - 1, 2, 3, gloves ? '#84c5ef' : skin);
    if (sign < 0) rect(x, 19, 3, 5, sleeve);
    shape(shadow, x - 3, 27, x - 2, 20, x + 1, 18, x + 3, 27);
    shape(sleeve, x - 2, 26, x - 1, 20, x + 1, 18, x + 3, 26);
  }
  arm(1);
  rect(-7, 19, 15, 6, cloth);
  rect(6, 19, 3, 7, cloth);
  shape(fold, -8, 19, -3, 16, 4, 17, 8, 20, 6, 37, 7, 40, -7, 40, -6, 32);
  shape(cloth, -8, 19, -3, 16, 4, 17, 8, 20, 7, 30, 4, 34, -6, 37, 2, 29);
  shape(deep, -7, 23, 2, 29, -6, 34);
  shape(cloth, -6, 38, 6, 32, 7, 37, -1, 40, -7, 40);
  if (patient) {
    shape(fold, -6, 33, 6, 33, 7, 55, -9, 55);
    shape(cloth, -5, 34, 6, 32, 5, 54, -7, 54, 0, 42, -6, 46);
  }
  if (!back) shape(skin, -3, 16, 3, 16, 3, 21);
  rect(4, 18, 4, 2, cloth);
  if (coat) {
    shape(shadow, -8, 19, -3, 16, 1, 31, -2, 53, -9, 53, -6, 34);
    rect(6, 19, 3, 7, sleeve);
    shape(sleeve, -8, 19, -3, 16, 0, 29, -3, 51, -8, 51, -5, 32);
    shape(sleeve, 4, 17, 8, 20, 6, 34, 8, 51, 5, 51, 5, 29);
    if (back) {
      rect(-6, 18, 13, 34, sleeve);
      rect(-6, 36, 13, 2, shadow);
      shape(shadow, -6, 20, -2, 30, -6, 35);
    } else if (p.id === 5) {
      rect(-5, 19, 1, 9, dark);
      rect(-4, 27, 4, 1, dark);
      rect(-1, 19, 1, 9, dark);
    }
  }
  if (coat && !back) {
    rect(5, 24, 2, 24, sleeve);
    rect(-6, 34, 3, 5, shadow);
  }
  if (!back && !patient && p.id !== 5 && p.id < 10) {
    rect(5, 22, 1, 2, dark);
    rect(4, 23, 3, 3, '#fbead4');
  }
  arm(-1);
}
const frames = new Map();
function person(id, x, y, dir = 'down', step = 0, gear = 0, s = 1, talking = false) {
  const side = dir === 'left' || dir === 'right',
    back = dir === 'up';
  const blink = view !== 'choose' && !reduced && (Math.floor(t / 105) + id * 7) % 47 === 12;
  const speaking = talking && !reduced && Math.floor(t / 190) % 2 === 0;
  const key = [id, side ? 'side' : dir, step, gear, blink, speaking].join('/');
  if (!frames.has(key)) {
    const frame = document.createElement('canvas');
    frame.width = 40;
    frame.height = 72;
    const parent = ctx;
    ctx = frame.getContext('2d');
    ctx.translate(20, 0);
    const p = styleFor(id, gear),
      stride = [0, 1, 0, -1][step];
    drawStride(p, side, stride);
    ctx.translate(0, stride ? -1 : 0);
    if (side) ctx.scale(0.875, 1);
    drawScrubs(p, back, side, stride);
    drawProfile(p, back, blink, speaking);
    ctx = parent;
    frames.set(key, frame);
  }
  ctx.save();
  ctx.translate(round(x), round(y));
  ctx.scale(dir === 'left' ? -s : s, s);
  ctx.drawImage(frames.get(key), -10, -36, 20, 36);
  ctx.restore();
}
function avatar(id, x, y, s = 2, gear = 0) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(round(x - 10 * s), round(y), 20 * s, 19 * s);
  ctx.clip();
  person(id, x, y + 54 * s, 'down', 0, gear, 1.5 * s);
  ctx.restore();
}
function portrait(id, x, y, w, h, scale, talking = false) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  rect(x, y, w, h, '#9ebfd6');
  const zoom = Math.min(w / 11, h / 14);
  person(id, x + w / 2, y + 36 * zoom + 2, 'down', 0, id === 9 ? 3 : 0, zoom, talking);
  ctx.restore();
}
