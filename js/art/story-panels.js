'use strict';
// Illustrated cutaways use the same sprites as the playable streets.
function drawMemory(key, cx, y) {
  ctx.save();
  ctx.translate(cx, y);
  ctx.beginPath();
  ctx.rect(-132, 0, 264, 74);
  ctx.clip();
  rect(-132, 0, 264, 74, dark);
  if (key === 'photo') {
    rect(-95, 0, 190, 74, '#f9e4bb');
    rect(-90, 4, 180, 61, '#917664');
    for (let i = -88; i < 90; i += 18) rect(i, 4, 8, 62, '#56414f');
    for (const [i, id] of [14, 13, 12, 11, 8].entries())
      person(id, (i - 2) * 33, 116, i > 2 ? 'left' : 'right', 0, 0, 3);
    rect(-90, 4, 180, 61, '#d6a46055');
    rect(-95, 64, 190, 10, '#f9e4bb');
    center('MERIDIAN   /   YEAR ONE', 0, 66, ink);
    rect(12, 13, 1, 48, paper);
    rect(-11, 9, 19, 1, paper);
  } else if (key === 'meet') {
    rect(-132, 0, 264, 52, '#3b5876');
    for (let i = -120; i < 135; i += 20) {
      rect(i, 22 + Math.abs(i % 13), 17, 30, ink);
      rect(i + 6, 37, 4, 4, gold);
    }
    rect(-132, 51, 264, 23, '#77423f');
    lampCone(0, 6);
    person(0, -51, 100, 'right', 0, 0, 2.6);
    person(1, 51, 100, 'left', 0, 0, 2.6);
    rect(-132, 64, 264, 10, '#d28c65');
    rect(-16, 51, 32, 14, ink);
    for (const dx of [-7, 7]) oval(dx, 58, 3, 3, steel);
  } else if (key === 'victory') {
    rect(-132, 0, 264, 74, '#8ab3cd');
    oval(76, 26, 15, 15, '#fff1b8');
    rect(-132, 39, 264, 35, '#527674');
    for (let i = 0; i < 5; i++)
      person([4, 2, 10, 3, 8][i], (i - 2) * 38, 71, i > 2 ? 'left' : 'right', 0, 0, 1.65);
  } else {
    rect(-124, 5, 248, 64, mid);
    for (let i = 0; i < 6; i++) rect(-118 + 42 * i, 5, 5, 64, ink);
    person(10, 12, 68, 'left', 0, 0, 1.7);
    person(1, -20, 68, 'right', 0, 0, 1.7);
    rect(60, 8, 38, 6, red);
    rect(98, 8, 38, 6, blue);
    silhouette('#ffdca540', -123, 5, 0, 30, 35, 66, -123, 69);
  }
  ctx.restore();
}
