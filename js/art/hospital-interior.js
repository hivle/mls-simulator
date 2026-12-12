'use strict';
// Countertop equipment shared by both clinical and investigation scenes.
function isoScope() {
  block(-0.29, -0.22, 0, 0.58, 0.5, 3, steel, mid, ink);
  block(-0.24, -0.18, 3, 0.49, 0.39, 2, porcelain);
  block(0.04, -0.18, 5, 0.16, 0.18, 18, white, steel, trim);
  block(-0.21, -0.09, 9, 0.44, 0.37, 2, mid, ink, dark);
  block(-0.14, -0.04, 11, 0.24, 0.13, 1, fog);
  block(0.2, -0.17, 11, 0.08, 0.15, 4, ink, ink, mid);
  block(-0.15, -0.17, 20, 0.36, 0.21, 4, white, porcelain, trim);
  block(-0.11, -0.06, 15, 0.09, 0.09, 5, steel, mid, ink);
  for (const dx of [-0.16, 0.01]) {
    block(dx, -0.07, 24, 0.105, 0.11, 3, mid);
    block(dx, 0.015, 26, 0.11, 0.11, 3, ink);
    block(dx - 0.02, 0.075, 29, 0.15, 0.16, 2, mid, ink, dark);
  }
}
function isoRack(index) {
  block(-0.41, -0.24, 0, 0.88, 0.5, 1, '#a3aba5');
  block(-0.44, -0.27, 1, 0.87, 0.49, 3, teal, '#24747b', '#185262');
  for (const x of [-0.42, 0.36])
    for (const y of [-0.25, 0.16]) block(x, y, 4, 0.06, 0.06, 4, teal, sea, jade);
  block(-0.44, -0.27, 7, 0.87, 0.49, 2, '#7cc8be', sea, jade);
  for (const row of [0, 1]) {
    for (let i = 0; i < 4; i++) {
      const x = -0.32 + 0.21 * i,
        y = -0.15 + row * 0.23;
      const [u, v] = project(x, y);
      oval(u, v - 9, 2.35, 1.15, ink);
      if ((i + index + row * 2) % 5 === 0) continue;
      const cap = [red, lilac, gold, '#3da79a'][((i + index) >> 1) % 4];
      rect(u - 1.5, v - 17, 3, 8, '#a8b9c1');
      rect(u - 1.5, v - 12, 3, 3, '#884052');
      rect(u - 1.5, v - 16, 2, 4, white);
      rect(u - 2, v - 19, 4, 3, tint(cap, ink, 0.32));
      oval(u, v - 19, 2, 1, cap);
      rect(u - 1, v - 20, 1, 1, white);
    }
  }
}
function serviceBay(index) {
  // The back of each work bay carries storage and a recessed task light.
  block(-0.5, -0.42, 0, 1, 0.17, 54, '#879ca6', '#446074');
  block(-0.5, -0.25, 26, 1, 0.05, 3, trim, steel);
  if (index % 5 < 3) {
    block(-0.5, -0.35, 39, 1, 0.61, 18, porcelain, steel, trim);
    for (const x of [-0.48, 0.02]) {
      block(x, 0.26, 40, 0.46, 0.025, 16, white, '#94adb3');
      block(x + 0.13, 0.29, 42, 0.21, 0.025, 1, mid, mid);
    }
    block(-0.41, 0.18, 37, 0.82, 0.08, 2, paper, '#fbe6b4');
  } else {
    block(-0.45, -0.22, 32, 0.89, 0.05, 15, ink, mid);
    block(-0.35, -0.16, 34, 0.3, 0.02, 11, paper, paper);
    for (const j of [35, 38, 41]) block(0.02, -0.16, j, 0.29, 0.02, 1, teal, teal);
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
