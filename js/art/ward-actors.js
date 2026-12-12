'use strict';
const walkDuration = 340;
const wardFrames = new Map();

// Every neighbour changes parity. A new tile continues the opposite step,
// including turns and routes entered partway through the map.
function gaitPhase(x, y, f) {
  return (((x + y) % 2) + f) / 2;
}

function footPose(phase, near, back) {
  const side = near ? 1 : -1,
    slope = back ? -0.5 : 0.5;
  const cycle = phase === null ? 0 : (phase + (near ? 0.25 : 0.75)) % 1;
  const flight = clamp((cycle - 0.5) * 2, 0, 1);
  // Smooth recovery after toe-off. Feet have the same horizontal speed
  // as the ground during stance, in both isometric projections.
  const travel =
    phase === null
      ? 0
      : cycle <= 0.5
        ? 14 - 56 * cycle
        : 14 * (2 * flight * flight * (3 - 2 * flight) - 1);
  // Roll from heel to toe at contact. The ankle follows a smaller arc than the sole.
  const roll = Math.sign(travel) * Math.max(0, Math.abs(travel) - 9) * 0.6;
  const lift = Math.sin(Math.PI * flight);
  const swing = phase === null ? 0 : Math.sin(phase * 2 * Math.PI) * side;
  return {
    x: round((back ? 3 : -3) * side + travel - roll),
    y: round(65 + side * 2 + slope * (travel - roll) - lift * 4),
    bend: round(lift * (6 - 4 * flight)),
    reach: round(swing * 5),
    heel: round(lift * (1 - flight) * 4),
  };
}

function wardShoe(x, y, back, heel, near) {
  const poly = silhouette;
  const sole = near ? '#d5cebb' : '#8798a5';
  const upper = near ? '#344251' : '#212c40';
  const toe = y + (back ? -3 : 3);
  const rear = y + (back ? 1 : -1) - heel;
  poly(
    '#121d31',
    x - 4,
    rear - 5,
    x + 2,
    rear - 6,
    x + 7,
    toe - 3,
    x + 7,
    toe,
    x + 4,
    toe + 1,
    x - 4,
    rear,
  );
  poly(
    sole,
    x - 4,
    rear - 2,
    x + 4,
    toe - 1,
    x + 7,
    toe - 2,
    x + 7,
    toe - 1,
    x + 4,
    toe + 1,
    x - 4,
    rear,
  );
  poly(upper, x - 4, rear - 5, x + 1, rear - 6, x + 7, toe - 3, x + 4, toe - 1, x - 4, rear - 2);
  if (!back) rect(x + 2, toe - 5, 3, 1, steel);
}

function drawWardFrame(p, back, phase) {
  const poly = silhouette;
  const turn = phase === null ? 0 : Math.sin(phase * Math.PI * 2);
  const bob = round(1.25 * turn * turn);
  const shift = round(turn * (back ? -1 : 1));
  const lit = p.coat ? '#e6e4d8' : p.cloth;
  const shadow = p.coat ? '#96abba' : p.fold;
  const seam = p.coat ? '#627889' : p.deep;
  const light = blend(lit, '#ffdc97', 0.27);
  const hipY = 35 + bob;
  function leg(near) {
    const { x, y, bend, heel } = footPose(phase, near, back);
    const hip = near !== back ? -4 : 4;
    const ankle = y - 4 - heel;
    const knee = round((hip + x) * 0.5) + bend + 1,
      k = round((hipY + ankle) * 0.5) - round(bend * 0.6);
    const fabric = near ? p.fold : p.deep;
    const highlight = near ? p.cloth : p.fold;
    wardShoe(x, y, back, heel, near);
    poly(
      fabric,
      hip - 5,
      hipY,
      hip + 5,
      hipY,
      knee + 4,
      k,
      x + 3,
      ankle + 1,
      x - 4,
      ankle + 1,
      knee - 4,
      k + 1,
    );
    poly(
      highlight,
      hip - 3,
      hipY + 4,
      hip + 2,
      hipY + 4,
      knee + 2,
      k - 1,
      knee - 2,
      k + 1,
      x - 1,
      ankle - 1,
      x - 3,
      ankle - 1,
      knee - 3,
      k,
    );
    poly(fabric, knee - 2, k - 3, knee + 3, k - 2, knee - 2, k);
    rect(x - 4, ankle, 7, 1, p.deep);
  }
  function arm(near) {
    const { reach } = footPose(phase, near, back);
    const a = (near !== back ? -8 : 8) + round(reach / 4);
    const top = near ? 20 : 17;
    const elbow = a + round(0.55 * reach) - 2;
    const elbowY = top + 11;
    const hand = a + reach + 1;
    const end = top + 20 + round((back ? -0.45 : 0.45) * reach) - round(Math.abs(reach) / 3);
    const skin = p.gloves ? '#2dbbd1' : near ? p.skin : p.shade;
    const shade = p.gloves ? '#216684' : p.shade;
    poly(
      p.coat ? shadow : shade,
      elbow - 3,
      elbowY - 3,
      elbow + 3,
      elbowY - 2,
      hand + 2,
      end + 2,
      hand - 2,
      end + 2,
      elbow - 3,
      elbowY + 2,
    );
    if (near)
      poly(
        p.coat ? lit : skin,
        elbow - 2,
        elbowY - 2,
        elbow + 2,
        elbowY - 1,
        hand + 1,
        end,
        hand - 2,
        end,
        elbow - 2,
        elbowY + 1,
      );
    depth(hand - 2, end, 5, 6, shade, 2);
    rect(hand - 1, end, 3, 4, skin);
    rect(hand + 2, end + 1, 1, 2, skin);
    poly(
      near ? lit : shadow,
      a - 4,
      top + 2,
      a - 1,
      top - 1,
      a + 3,
      top + 1,
      elbow + 4,
      elbowY,
      elbow - 3,
      elbowY - 1,
    );
    if (near) {
      poly(shadow, a + 2, top + 1, a + 4, top + 4, elbow + 4, elbowY, elbow + 1, elbowY);
      poly(light, a - 4, top + 3, a - 1, top - 1, a + 2, top, a - 2, top + 2);
      rect(elbow - 3, elbowY - 1, 7, 1, shadow);
    }
  }
  leg(false);
  leg(true);
  ctx.translate(shift, bob);
  arm(false);
  const hem = p.coat ? 46 : 39;
  poly(
    seam,
    -11,
    21,
    -4,
    16,
    3,
    15,
    10,
    18,
    11,
    26,
    8,
    33,
    10,
    hem - 1,
    3,
    hem + 1,
    -10,
    hem - 2,
    -9,
    31,
  );
  poly(shadow, -10, 20, -4, 16, 4, 15, 9, 18, 10, 26, 7, 33, 9, hem - 2, 3, hem, -9, hem - 3);
  poly(
    lit,
    -9,
    20,
    -5,
    17,
    3,
    16,
    8,
    18,
    8,
    29,
    5,
    34,
    7,
    hem - 2,
    1,
    hem - 1,
    -6,
    hem - 4,
    -6,
    27,
  );
  poly(light, -10, 21, -6, 17, 2, 15, 7, 17, -3, 18);
  poly(shadow, -6, 32, 4, 30, -5, 35, 3, 35, -5, 37);
  if (!back) {
    poly(p.coat ? p.cloth : seam, -3, 17, 8, 17, 5, 25);
    poly(p.id === 0 ? paper : p.shade, -2, 17, 7, 17, 5, 22);
    if (p.coat) {
      rect(4, 25, 1, 19, shadow);
      rect(-4, 37, 6, 4, shadow);
    }
    if (p.id < 6 || p.id === 9) {
      rect(1, 24, 2, 3, seam);
      rect(0, 26, 5, 6, '#eee5cb');
      rect(0, 26, 5, 2, steel);
      rect(1, 29, 2, 1, mid);
    }
  } else {
    poly(shadow, -6, 25, 6, 22, 4, 26);
    poly(seam, -5, 17, 3, 16, 6, 19, 2, 20);
  }
  arm(true);
  ctx.translate(1, 2);
  if (p.id < 2) leadHead(p, back);
  else {
    ctx.scale(1.15, 1.08);
    drawProfile(p, back, false, false);
  }
}

// Heads are seen from above. Leave the neck inside the collar.
function leadHead(p, back) {
  const poly = silhouette,
    { skin, shade, hair, root, glint } = p;
  const jo = p.id === 1;
  const sun = blend(skin, '#ffe2a6', 0.24);
  poly(shade, -5, 11, 3, 10, 4, 17, 1, 18, -4, 16);
  if (jo) {
    for (const [x, y] of [
      [-8, 0],
      [-5, -2],
      [-11, 2],
      [-11, 6],
      [-9, 9],
      [-6, 7],
      [-3, 1],
    ]) {
      depth(x - 2, y, 7, 6, root, 2);
      rect(x - 1, y, 4, 3, hair);
      rect(x, y, 2, 1, glint);
    }
  }
  poly(root, -8, 5, -6, 2, -1, 0, 5, 1, 8, 4, 8, 9, 5, 13, -4, 15, -8, 11);
  if (!back) {
    poly(shade, -5, 6, 5, 4, 8, 6, 8, 14, 6, 17, 2, 17, -3, 14, -5, 11);
    poly(skin, -2, 6, 6, 4, 8, 7, 8, 11, 9, 12, 8, 13, 7, 16, 3, 16, 0, 13);
    poly(sun, 2, 7, 6, 5, 8, 7, 7, 9, 3, 8);
    rect(-5, 10, 3, 3, skin);
    rect(-4, 11, 1, 1, shade);
    rect(0, 9, 4, 1, root);
    rect(6, 9, 2, 1, root);
    rect(2, 10, 1, 1, root);
    rect(7, 10, 1, 1, root);
    rect(5, 11, 1, 2, shade);
    rect(4, 14, 3, 1, shade);
    if (jo) rect(-4, 13, 1, 1, gold);
    else {
      rect(0, 12, 1, 1, shade);
      rect(2, 13, 1, 1, shade);
    }
    if (jo || p.goggles) {
      const rim = p.goggles ? '#c0e2e7' : '#674036';
      rect(-3, 9, 12, 1, rim);
      for (const x of [-1, 5]) {
        rect(x, 9, 1, 3, rim);
        rect(x, 12, x === 5 ? 5 : 6, 1, rim);
        rect(x + (x === 5 ? 4 : 5), 9, 1, 3, rim);
      }
      if (p.goggles) rect(0, 10, 9, 2, '#a9e4f659');
    }
  } else {
    poly(hair, -7, 5, 1, 2, 7, 4, 7, 10, 3, 13, -4, 12);
    rect(6, 10, 2, 3, shade);
    if (jo) rect(7, 12, 1, 1, gold);
  }
  if (jo) {
    for (const [x, y] of [
      [-7, 3],
      [-4, 1],
      [-2, 2],
      [1, 1],
      [4, 2],
      [5, 4],
      [-6, 6],
      [-4, 5],
    ]) {
      depth(x - 1, y, 5, 4, hair, 1);
      rect(x, y, 2, 1, glint);
    }
  } else {
    poly(
      hair,
      -8,
      9,
      -9,
      5,
      -6,
      5,
      -8,
      2,
      -4,
      3,
      -1,
      0,
      4,
      1,
      5,
      0,
      8,
      3,
      9,
      6,
      6,
      5,
      1,
      8,
      2,
      5,
      -4,
      10,
    );
    poly(glint, -8, 6, -3, 3, 0, 1, 3, 2, -1, 3, -4, 6);
    poly(root, -7, 9, -4, 5, 2, 3, -3, 7, -3, 11);
    rect(4, 2, 2, 1, glint);
  }
}
function wardActor(id, face, progress, gear) {
  const back = face === 'left' || face === 'up';
  const mirror = face === 'down' || face === 'left';
  const phase = progress === null ? null : round(progress * 32) / 32;
  const key = [id, back, phase, gear].join('/');
  if (!wardFrames.has(key)) {
    const frame = document.createElement('canvas');
    frame.width = 56;
    frame.height = 84;
    const parent = ctx;
    ctx = frame.getContext('2d');
    ctx.translate(28, 3);
    drawWardFrame(styleFor(id, gear), back, phase);
    ctx = parent;
    wardFrames.set(key, frame);
  }
  ctx.save();
  ctx.scale(mirror ? -1 : 1, 1);
  ctx.drawImage(wardFrames.get(key), -28, -69);
  ctx.restore();
}
