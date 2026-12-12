'use strict';
function cellsGame(a, { x, y, w, cx }, hint) {
  hint('Tap each of the five white cells. Look for purple nuclei or dense purple granules.');
  const bx = cx - 54,
    by = y + 139;
  oval(bx, by, 71, 71, mid);
  oval(bx, by, 67, 67, ink);
  oval(bx, by, 64, 64, '#f6e3d7');

  a.cells.forEach((cell, i) => {
    const u = bx + cell.x,
      v = by + cell.y,
      whiteCell = a.white.includes(cell),
      found = a.chosen.includes(i);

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
      rect(u - 4, v + 10, 9, 2, sea);
    }
    if (
      hit('Cell ' + (i + 1), u - 11, v - 11, 23, 23, () => {
        if (!whiteCell)
          return feedback(
            platelet
              ? 'Platelet. A tiny cell fragment.'
              : 'Red cell. Notice its pale middle and lack of a nucleus.',
          );
        if (!found) a.chosen.push(i);
        a.lastType = type;
        if (a.chosen.length === 5) {
          solved();
          a.msg = whiteCellGuide[type].join('. ') + ' Gallery complete.';
        } else feedback(whiteCellGuide[type].join('. '));
      })
    )
      rect(u - 4, v + 9, 9, 1, jade);
  });

  const u = cx + 76;
  const next = a.lastType ?? 0;
  center(a.lastType === undefined ? 'Example' : a.chosen.length + '/5 found', u, y + 76, jade);
  ctx.save();
  ctx.translate(u, y + 119);
  ctx.scale(3, 3);
  drawWhiteCell(0, 0, next);
  ctx.restore();
  center(whiteCellGuide[next][0], u, y + 159, ink);
  if (!a.done) {
    btn(
      'Previous type',
      u - 45,
      y + 177,
      42,
      30,
      () => {
        a.lastType = (next + 4) % 5;
        feedback(whiteCellGuide[a.lastType][1]);
      },
      '',
      1,
      '<',
    );
    btn(
      'Next type',
      u + 3,
      y + 177,
      42,
      30,
      () => {
        a.lastType = (next + 1) % 5;
        feedback(whiteCellGuide[a.lastType][1]);
      },
      '',
      1,
      '>',
    );
  }
}
