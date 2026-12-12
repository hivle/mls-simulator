'use strict';
// One tile is a full stride. For half a cycle the planted shoe moves
// 14 pixels across and 7 down the screen, offsetting the camera exactly.
const walkDuration = 540;
const wardFrames = new Map();
function footPose(phase, near, back) {
  const side = near ? 1 : -1;
  const cycle = phase === null ? 0 : (phase + (near ? 0.25 : 0.75)) % 1;
  const swing = cycle > 0.5 ? Math.sin((cycle - 0.5) * 2 * Math.PI) : 0;
  const travel = phase === null ? 0 : 7 - 28 * Math.min(cycle, 1 - cycle);
  return {
    x: round((back ? 3 : -3) * side + travel),
    y: round(66 + side * 2 + (back ? -0.5 : 0.5) * travel - 3 * swing),
    bend: round(4 * swing),
    reach: round(-travel * 0.88),
  };
}
function drawWardFrame(p, back, phase) {
  const poly = silhouette;
  const bob = phase === null ? 0 : -round(Math.cos(4 * Math.PI * phase));
  const lit = p.coat ? '#f0eada' : p.cloth;
  const shadow = p.coat ? '#849aaa' : p.fold;
  const edgeLight = blend(lit, '#ffdc97', 0.33);
  function leg(near) {
    const { x, y, bend } = footPose(phase, near, back);
    const hip = near !== back ? -4 : 4,
      knee = round((hip + x) / 2) + bend,
      h = round((y + 36) / 2);
    const fabric = near ? p.fold : p.deep;
    poly(fabric, hip - 5, 34, hip + 5, 34, knee + 4, h, x + 3, y - 4, x - 4, y - 4, knee - 4, h);
    poly(
      near ? p.cloth : p.fold,
      hip - 4,
      38,
      hip - 1,
      39,
      knee,
      h - 1,
      knee - 2,
      h + 2,
      x - 1,
      y - 6,
      x - 3,
      y - 6,
      knee - 3,
      h,
    );
    poly('#142133', x - 4, y - 6, x + 2, y - 6, x + 7, y - 3, x + 7, y - 1, x + 4, y, x - 4, y);
    rect(x - 4, y - 2, 10, 1, near ? '#bdc6c1' : '#788994');
    rect(x + 1, y - 5, 3, 1, '#90a4ad');
  }
  function arm(near) {
    const { reach } = footPose(phase, near, back);
    const shoulder = (near !== back ? -9 : 8) + round(reach * 0.18);
    const drop = near ? 2 : -2;
    const elbow = shoulder + round(reach / 2) - 1,
      hand = shoulder + reach + 2;
    const end = 41 + drop - Math.abs(round(reach / 3));
    const skin = p.gloves ? '#74cdd6' : near ? p.skin : p.shade;
    poly(p.coat ? shadow : skin, elbow - 3, 29, elbow + 3, 29, hand + 2, end, hand - 2, end);
    depth(hand - 2, end - 1, 5, 6, skin, 2);
    rect(hand - 2, end + 1, 1, 3, p.gloves ? sea : p.shade);
    poly(
      near ? lit : shadow,
      shoulder + 1,
      18 + drop,
      shoulder + 4,
      22 + drop,
      elbow + 4,
      31,
      elbow - 4,
      31,
      shoulder - 3,
      22,
    );
    if (near) {
      if (p.coat) poly(lit, elbow - 3, 29, elbow, 29, hand, end, hand - 2, end);
      poly(shadow, shoulder + 1, 22, shoulder + 4, 23, elbow + 4, 31, elbow, 31);
      rect(shoulder - 2, 21 + drop, 3, 2, edgeLight);
      rect(elbow - 4, 30, 7, 1, p.coat ? '#b4c6c7' : p.deep);
    }
  }
  leg(false);
  leg(true);
  ctx.translate(0, bob);
  arm(false);
  poly(
    shadow,
    -11,
    21,
    -5,
    17,
    3,
    16,
    10,
    19,
    11,
    27,
    8,
    34,
    10,
    p.coat ? 47 : 40,
    -9,
    p.coat ? 45 : 39,
    -8,
    32,
  );
  poly(lit, -10, 21, -5, 17, 3, 17, 8, 20, 6, 31, 8, 39, -5, 38, -7, 28);
  poly(edgeLight, -10, 21, -5, 17, 2, 17, -3, 20);
  poly(shadow, -6, 33, 4, 30, -5, 36, 2, 36, -5, 38);
  if (p.coat) poly(lit, -5, 36, 7, 35, 9, 46, -5, 44);
  if (!back) {
    poly(p.coat ? p.cloth : p.deep, -3, 17, 8, 18, 5, 25);
    poly(p.shade, -3, 17, 7, 17, 5, 22);
    if (p.coat) {
      rect(4, 25, 1, 20, shadow);
      rect(-4, 36, 6, 4, shadow);
    }
    rect(-3, 23, 2, 2, p.deep);
    rect(-4, 25, 5, 6, '#f8e7bf');
    rect(-4, 25, 5, 2, red);
  } else {
    poly(shadow, -8, 22, 5, 24, 6, 28);
    rect(-4, 17, 8, 2, p.deep);
  }
  arm(true);
  ctx.translate(1, 0);
  ctx.scale(1.15, 1.12);
  drawProfile(p, back, false, false);
  const { root, hair, glint } = p;
  if (p.id < 2) {
    poly(root, -6, 9, -7, 5, -5, 2, 0, 0, 5, 1, 7, 4, 6, 7, 2, 6, -2, 8, -3, 11);
    poly(hair, -6, 6, -4, 2, 0, 1, 5, 2, 6, 4, 2, 4, -2, 7);
    poly(glint, -6, 5, -3, 2, 2, 1, 4, 2, 0, 3);
    if (p.id === 0) {
      poly(hair, -7, 4, -2, 3, 4, 0, 8, 2, 7, 5, 5, 4, 3, 7, 2, 5, -3, 7);
      rect(-3, 3, 5, 1, glint);
    }
    if (!back) {
      rect(2, 9, 1, 1, root);
      rect(5, 9, 1, 1, root);
      rect(3, 12, 2, 1, p.shade);
      if (p.id === 1) rect(-2, 11, 1, 1, gold);
    }
  }
  if (back) {
    rect(4, 9, 2, 3, p.shade);
    rect(5, 8, 1, 2, p.skin);
  }
}
function wardActor(id, face, progress, gear) {
  const back = face === 'left' || face === 'up';
  const mirror = face === 'down' || face === 'left';
  const phase = progress === null ? null : round(progress * 32) / 32;
  const key = [id, back, phase, gear].join('/');
  if (!wardFrames.has(key)) {
    const frame = document.createElement('canvas');
    frame.width = 48;
    frame.height = 80;
    const parent = ctx;
    ctx = frame.getContext('2d');
    ctx.translate(24, 2);
    drawWardFrame(styleFor(id, gear), back, phase);
    ctx = parent;
    wardFrames.set(key, frame);
  }
  ctx.save();
  ctx.scale(mirror ? -1 : 1, 1);
  ctx.drawImage(wardFrames.get(key), -24, -68);
  ctx.restore();
}
