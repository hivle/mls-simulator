'use strict';
function isoComputer() {
  block(-0.18, -0.2, 0, 0.38, 0.35, 3, mid);
  block(-0.04, -0.09, 3, 0.1, 0.09, 7, ink);
  block(-0.39, -0.13, 8, 0.78, 0.09, 17, trim, ink, dark);
  block(-0.34, -0.04, 10, 0.68, 0.02, 13, '#4cacb2', '#175167');
  for (let i = 0; i < 3; i++)
    block(-0.28, -0.01, 12 + i * 4, 0.27 + i * 0.06, 0.02, 1, teal, teal);
  block(-0.18, 0.17, 0, 0.57, 0.23, 2, '#a2bcca');
}
function isoShelf(i, produce = false) {
  block(-0.48, -0.34, 0, 0.96, 0.6, 49, '#aa7154', '#503c44');
  for (let n = 0; n < 3; n++) {
    block(-0.49, 0.03, n * 15 + 4, 0.98, 0.37, 2, '#e3a56c');
    for (let j = 0; j < 4; j++) {
      const c = [red, '#569e88', gold, '#ab715c', blue][(i + j + n) % 5];
      block(-0.42 + j * 0.219, 0.15, n * 15 + 6, 0.18, 0.18, produce ? 6 : 9 + (j % 2) * 2, c, c);
      if (!produce) block(-0.41 + j * 0.219, 0.33, n * 15 + 11, 0.12, 0.02, 2, paper, paper);
    }
  }
}
function isoSeat(color) {
  block(-0.4, -0.4, 0, 0.8, 0.82, 11, tint(color, dark, 0.33));
  block(-0.44, -0.45, 10, 0.88, 0.92, 5, color);
  block(-0.44, -0.46, 15, 0.88, 0.18, 15, tint(color, paper, 0.32), color);
}
function isoFixture(art, index = 0) {
  if (art === 'service') return serviceBay(index);
  castShadow();
  switch (art) {
    case 'plant':
      return isoPlant();
    case 'seats':
    case 'chair':
      return isoSeat(art === 'chair' ? rust : '#49878d');
    case 'shelf':
    case 'supplies':
      return isoShelf(index);
    case 'bin':
    case 'stool':
      block(-0.2, -0.2, 0, 0.4, 0.4, 14, mid);
      block(-0.3, -0.3, 14, 0.6, 0.6, 3, art === 'bin' ? gold : trim);
      return;
    case 'locker':
    case 'fridge':
      block(-0.46, -0.38, 0, 0.92, 0.74, 52, porcelain);
      block(-0.41, 0.36, 4, 0.82, 0.04, 44, steel, art === 'locker' ? '#408088' : '#dee4dc');
      block(-0.34, 0.4, 20, 0.08, 0.04, 10, ink);
      for (let i = 0; i < 3; i++) block(-0.19, 0.4, 36 + i * 3, 0.44, 0.02, 1, mid, mid);
      if (art === 'fridge') block(0.11, 0.4, 24, 0.22, 0.02, 6, sea, sea);
      return;
  }
  block(-0.48, -0.41, 0, 0.96, 0.82, 20, '#577f91', '#2a5f73', '#1a374f');
  for (let i = 0; i < 2; i++) {
    block(-0.45, 0.41, 4 + 8 * i, 0.89, 0.035, 7, trim, '#467a8a');
    block(-0.16, 0.45, 8 + i * 8, 0.31, 0.045, 1, porcelain);
  }
  block(-0.5, -0.47, 20, 1, 0.94, 4, '#dedac8', '#adbec1', '#688797');
  ctx.translate(0, -24);
  const layouts = {
    island: ['monitor', 'heme', 'vials', 'chem', 'notes'],
    heme: ['heme', 'vials', 'monitor', 'notes', 'heme'],
    receive: ['monitor', 'hatch', 'vials', 'notes'],
    spin: ['spin', 'vials', 'notes'],
    chem: ['monitor', 'chem', 'vials', 'chem', 'notes', 'monitor'],
    blood: ['monitor', 'blood', 'vials', 'notes', 'blood', 'monitor'],
    micro: ['heme', 'vials', 'notes', 'monitor', 'heme', 'notes'],
    report: ['monitor', 'notes', 'monitor'],
    desk: ['monitor', 'notes', 'monitor', 'notes', 'monitor'],
    lounge: ['coffee', 'notes', 'coffee'],
  };
  const mode = layouts[art]?.[index] ?? art;
  if (mode === 'coffee') {
    block(-0.14, -0.12, 0, 0.24, 0.24, 7, white);
    block(-0.11, -0.09, 7, 0.18, 0.18, 1, '#58312c');
    return;
  }
  if (['monitor', 'report', 'desk', 'receive', 'lounge'].includes(mode)) return isoComputer();
  if (mode === 'sink') {
    block(-0.3, -0.28, 0, 0.6, 0.56, 2, trim);
    rect(-1, -16, 3, 14, mid);
    rect(-5, -16, 7, 2, mid);
    return;
  }
  if (mode === 'heme') {
    isoScope();
    return;
  }
  if (mode === 'spin') {
    block(-0.37, -0.37, 0, 0.74, 0.74, 13, white, steel);
    oval(0, -14, 13, 6, sea);
    oval(0, -14, 9, 4, ink);
    block(-0.25, 0.38, 4, 0.25, 0.02, 3, teal, teal);
    return;
  }
  if (['chem', 'micro', 'blood', 'cart'].includes(mode)) {
    block(-0.43, -0.36, 0, 0.86, 0.72, 21, white, porcelain, steel);
    block(-0.34, 0.36, 8, 0.63, 0.03, 9, glass, mode === 'blood' ? '#8d435c' : glass);
    block(-0.31, 0.39, 3, 0.22, 0.02, 2, sea, sea);
    block(0.13, 0.39, 3, 0.13, 0.02, 2, red, red);
    block(-0.22, -0.22, 21, 0.44, 0.44, 1, steel);
    return;
  }
  if (mode === 'hatch') {
    block(-0.36, -0.32, 0, 0.72, 0.64, 10, '#e4ae75');
    block(-0.06, -0.32, 10, 0.12, 0.64, 1, paper);
    return;
  }
  if (mode === 'vials') {
    isoRack(index);
    return;
  }
  block(-0.25, -0.25, 0, 0.57, 0.54, 2, white);
  block(0.13, -0.17, 2, 0.06, 0.43, 1, rust);
}
