'use strict';

const whiteCellGuide = [
  ['Neutrophil', 'Several lobes joined by thin strands.'],
  ['Lymphocyte', 'Large round nucleus and a narrow blue rim.'],
  ['Monocyte', 'Folded nucleus and grey-blue cytoplasm.'],
  ['Eosinophil', 'Two lobes and red-orange granules.'],
  ['Basophil', 'Dark granules can hide the nucleus.'],
];
function drawWhiteCell(x, y, type) {
  const radius = [9, 6, 10, 9, 9][type];
  const nucleus = '#583973';
  oval(x, y, radius, radius, '#9787bb');
  oval(
    x,
    y,
    radius - 1,
    radius - 1,
    ['#f4dbea', '#a3c9ef', '#adc3da', '#f8c7b1', '#dac6eb'][type],
  );
  if (type === 0) {
    line(x - 4, y - 2, x, y + 4, nucleus);
    line(x, y + 4, x + 4, y - 2, nucleus);
    for (const [dx, dy] of [
      [-4, -2],
      [0, 4],
      [4, -2],
    ])
      oval(x + dx, y + dy, 2.5, 3, nucleus);
  } else if (type === 1) oval(x, y - 1, 4, 4, nucleus);
  else if (type === 2) {
    oval(x - 1, y - 1, 6, 6, nucleus);
    oval(x + 3, y, 4, 3, '#adc3da');
  } else {
    rect(x - 3, y, 6, 1, nucleus);
    oval(x - 3, y - 1, 2.5, 4, nucleus);
    oval(x + 3, y + 1, 2.5, 4, nucleus);
    for (let row = -6; row <= 6; row += 3)
      for (let col = -6; col <= 6; col += 3) {
        if (col * col + row * row > 50) continue;
        if (type === 3 && Math.abs(col) === 3 && Math.abs(row) < 4) continue;
        oval(
          x + col + (row % 2),
          y + row,
          type === 3 ? 0.75 : 1.25,
          1,
          type === 3 ? '#da582b' : '#432663',
        );
      }
  }
}
function cellsGame(a, { x, y, w, cx }, hint) {
  hint('Focus and find five white cells. This collection shows examples, not a patient count.');
  const bx = cx - 54,
    by = y + 139,
    clear = a.focus === a.clear;
  oval(bx, by, 71, 71, mid);
  oval(bx, by, 67, 67, ink);
  oval(bx, by, 64, 64, '#f6e3d7');

  a.cells.forEach((cell, i) => {
    const u = bx + cell.x,
      v = by + cell.y,
      whiteCell = a.white.includes(cell),
      found = a.chosen.includes(i);
    if (!clear) {
      oval(u, v, 10, 10, '#ddaaa67a');
      oval(u, v, 8, 8, '#d6a6a5');
      return;
    }
    const type = a.white.indexOf(cell);
    const platelet = a.platelets.includes(cell);
    if (whiteCell) drawWhiteCell(u, v, type);
    else if (platelet) {
      oval(u, v, 2, 1.5, '#9880ac');
      rect(u, v, 1, 1, '#594074');
    } else {
      oval(u, v, 5, 5, '#c6777c');
      oval(u, v, 4, 4, '#e89995');
      oval(u, v, 2, 2, '#f9cec0');
    }
    if (found) {
      oval(u + 6, v - 6, 6, 6, jade);
      line(u + 3, v - 6, u + 5, v - 4, white);
      line(u + 5, v - 4, u + 9, v - 8, white);
    } else if (
      hit('Cell ' + (i + 1), u - 11, v - 11, 23, 23, () => {
        if (!whiteCell)
          return feedback(
            platelet
              ? 'Platelet. A tiny cell fragment.'
              : 'Red cell. Notice its pale middle and lack of a nucleus.',
          );
        a.chosen.push(i);
        a.lastType = type;
        if (a.chosen.length === 5) {
          solved();
          a.msg = whiteCellGuide[type].join('. ') + ' Gallery complete.';
        } else feedback(whiteCellGuide[type].join('. '));
      })
    )
      rect(u - 4, v + 9, 9, 1, jade);
  });
  const u = cx + 29;
  text('Focus', u, y + 76, mid);
  for (let j = 0; j < 7; j++)
    rect(u + j * 14, y + 95, 12, 8, j === a.focus ? ink : j === a.clear ? sea : '#c9c1aa');
  rect(u + 14 * a.clear, y + 90, 12, 3, sea);
  const change = (d) => {
    a.focus = clamp(a.focus + d, 0, 6);
    a.bad = false;
    a.msg =
      a.focus === a.clear
        ? 'In focus. Tap the white cells.'
        : 'Line the dark mark up with the green bar.';
  };
  btn('Focus down', u, y + 110, 46, 32, () => change(-1), '', 2, '-');
  btn('Focus up', u + 50, y + 110, 46, 32, () => change(1), '', 2, '+');
  text(clear ? 'In focus' : 'Out of focus', u, y + 152, clear ? jade : rust);
  text(a.chosen.length + '/5 found', u, y + 172, ink);
  if (clear && a.lastType !== undefined) text(whiteCellGuide[a.lastType][0], u, y + 191, jade);
}
