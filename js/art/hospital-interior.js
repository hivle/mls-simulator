'use strict';
// Countertop equipment shared by both clinical and investigation scenes.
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
