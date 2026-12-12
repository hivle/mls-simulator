'use strict';
// Close-ups use a 32 x 36 grid. Hair, lighting and wardrobe follow the cast.
function speakerPortrait(id, x, y, w, h, talking = false) {
  const p = styleFor(id, 0),
    { skin, shade, hair, root, glint, cut } = p;
  const poly = silhouette,
    s = Math.min(w / 32, h / 36);
  const blink = !reduced && (Math.floor(t / 100) + id * 3) % 43 === 8;
  const jaw = [20, 19, 19, 21, 20, 22, 20, 19, 19, 21, 19, 22, 22, 20, 21][id];
  const coat = p.coat ? '#f6ecd8' : p.cloth,
    fold = p.coat ? '#92adba' : p.fold;
  const light = blend(skin, '#ffe6aa', 0.33);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  rect(x, y, w, h, ink);
  ctx.translate(round(x + w / 2), round(y + h - 36 * s));
  ctx.scale(s, s);
  poly('#26465b', -17, 1, 16, 1, 16, 15, -17, 32);
  rect(10, 0, 2, 36, '#49697a');
  rect(13, 0, 3, 36, '#74564b');
  rect(14, 5, 1, 14, '#f9bd65');
  if (['bun', 'knot', 'twists'].includes(cut)) {
    const top = cut === 'bun' ? 0 : cut === 'knot' ? 11 : 4;
    depth(-14, top, 11, 10, root, 4);
    depth(-13, top, 8, 7, hair, 3);
    rect(-11, top + 1, 4, 1, glint);
  }
  if (cut === 'pony' || cut === 'bob') {
    poly(root, -10, 8, 2, 3, 9, 7, 10, 21, 5, 23, -12, 24);
    if (cut === 'pony') poly(hair, -8, 7, -14, 9, -15, 19, -13, 24, -14, 30, -9, 25, -10, 14);
  }
  poly(shade, -6, 13, 4, 16, 4, 24, 9, 27, 2, 33, -9, 25, -5, 22);
  poly(skin, -3, 17, 3, 20, 3, 24, 6, 26, 2, 30, -3, 26);
  poly(fold, -18, 36, -15, 28, -6, 22, 2, 30, 5, 23, 14, 28, 18, 36);
  poly(coat, -15, 36, -14, 28, -6, 23, 2, 32, 6, 24, 13, 28, 14, 36);
  poly(blend(coat, '#ffc970', 0.43), -15, 29, -6, 22, -5, 24, -12, 28, -16, 35);
  poly(fold, -8, 23, 2, 32, 6, 24, 9, 25, 2, 35);
  if (p.coat) poly(p.cloth, -4, 26, 2, 30, 6, 25, 3, 36, 1, 36);
  if (id === 5) {
    rect(-9, 26, 1, 8, ink);
    rect(-9, 33, 5, 1, ink);
    rect(-5, 28, 1, 6, ink);
  }
  if (!p.patient && id !== 10) {
    rect(-10, 31, 5, 6, paper);
    rect(-10, 31, 5, 2, red);
  }
  poly(root, -9, 12, -10, 7, -5, 3, 2, 2, 8, 5, 9, 10, 5, 16, -5, 18);
  poly(shade, -7, 10, -2, 5, 7, 6, 8, 13, 7, jaw - 2, 4, jaw, -1, jaw - 1, -6, 15);
  poly(skin, -4, 10, 0, 6, 7, 6, 8, 12, 8, 16, 5, jaw, 2, jaw, -2, 16);
  poly(light, 3, 7, 7, 7, 8, 11, 4, 10);
  rect(-7, 12, 3, 4, skin);
  rect(-6, 13, 1, 2, shade);
  poly(shade, 4, 12, 6, 12, 7, 16, 4, 16);
  rect(6, 14, 3, 1, light);
  if (cut === 'beard' || cut === 'doctor') {
    poly(root, -4, 13, 0, 17, 3, 16, 7, 16, 7, 20, 4, 22, -1, 21, -4, 17);
    rect(2, 18, 4, 1, shade);
  }
  for (const a of [-2, 6]) {
    const size = a < 0 ? 5 : 3;
    rect(a, 10, size, 1, root);
    rect(a, 12, size - 1, 1, blink ? root : paper);
    if (!blink) rect(a + size - 2, 12, 1, 2, ink);
  }
  rect(2, 17, 4, talking && !reduced && Math.floor(t / 240) % 2 ? 2 : 1, '#6a352e');
  if (cut === 'bob') {
    poly(hair, -12, 21, -10, 8, -5, 3, 3, 2, 8, 5, 9, 8, 4, 6, -3, 10, -5, 22);
    poly(glint, -10, 10, -9, 6, -4, 3, 2, 3, -5, 6);
  } else if (cut === 'sweep' || cut === 'wave') {
    poly(hair, -8, 13, -10, 7, -6, 3, 0, 3, 5, 1, 11, 3, 8, 7, 0, 8, -4, 11, -5, 14);
    poly(glint, -9, 7, -6, 3, 1, 3, 5, 1, 7, 2, 1, 5, -5, 5);
    if (cut === 'wave') depth(6, 3, 5, 6, hair, 2);
  } else {
    poly(hair, -8, 13, -10, 7, -5, 3, 3, 2, 8, 5, 8, 7, 3, 6, -3, 8, -5, 13);
    poly(glint, -9, 8, -7, 4, 1, 2, 4, 3, -4, 5);
  }
  if (cut === 'twists')
    for (let i = 0; i < 4; i++)
      poly('#c6b9a7', -10 + i * 3, 9, -6 + i * 3, 3, -4 + i * 3, 3, -9 + i * 3, 9);
  if ([3, 4, 9, 11, 14].includes(id)) {
    const rim = id === 4 ? gold : id === 9 ? fog : ink;
    rect(-6, 11, 16, 1, rim);
    for (const a of [-3, 5]) {
      rect(a, 11, 1, 4, rim);
      rect(a, 14, a < 0 ? 7 : 5, 1, rim);
      rect(a < 0 ? 3 : 9, 11, 1, 4, rim);
    }
  }
  if ([1, 4, 7, 8, 10].includes(id)) rect(-6, 16, 1, 2, gold);
  ctx.restore();
}
