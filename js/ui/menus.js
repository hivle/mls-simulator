'use strict';
function titleScreen() {
  outside();
  const tall = W < 430 && H > 390,
    cx = round(tall ? W / 2 : W * 0.256),
    size = clamp(Math.floor((tall ? W * 0.8 : W * 0.47) / 56), 2, 5);
  const y = round(tall ? Math.min(H * 0.17, H * 0.75 - Math.min(175, H * 0.31) - 176) : H * 0.19);
  logo(cx, y, size);
  const by = y + size * 8 + (tall ? 51 : 35);
  if (save.run) {
    btn('Continue', cx - 74, by, 148, 36, resume, 'gold', 2);
    btn('Switch lead', cx - 74, by + 40, 148, 26, () => go('choose'));
  } else btn('Start shift', cx - 74, by, 148, 38, () => go('choose'), 'gold', 2);
  const second = by + (save.run ? 71 : 45);
  btn('How to play', cx - 74, second, 148, 26, () => {
    guideReturn = 'title';
    go('guide');
  });
  btn(quiet ? 'Sound off' : 'Sound on', W - 70, 8, 62, 25, toggleSound);
  btn('Night Dash', 8, 8, 76, 25, startDash, 'mint');
  if (save.best.some(Boolean)) {
    btn(
      'After hours',
      round(W / 2) - 42,
      8,
      84,
      25,
      () => openInquiry(save.lastLead ?? (save.best[choice] ? choice : 1 - choice)),
      'mint',
    );
    const bx = tall ? W / 2 : cx;
    depth(bx - 75, H - 28, 150, 20, ink);
    center('Best shifts', bx - 39, H - 22, paper);
    save.best.forEach((q, i) => {
      for (let j = 0; j < 3; j++)
        star(bx + 5 + 11 * j + i * 35, H - 18, j < q?.stars ? gold : mid);
    });
  }
}
function choose() {
  backdrop();
  const w = Math.min(W - 12, 400),
    { x, y, cx } = sheet(w, 284, 'One night, two shifts');
  center('RIVERSIDE GENERAL   /   NIGHT TEAM', cx, y + 45, mid);
  const bw = Math.floor((w - 30) / 2);
  for (let id = 0; id < 2; id++) {
    const left = x + 10 + id * (bw + 10),
      top = y + 62,
      active = choice === id;
    const hover = hit(cast[id][0], left, top, bw, 170, () => {
      choice = selected = id;
    });
    rect(left, top, bw, 170, active ? sea : hover ? trim : steel);
    rect(left + 2, top + 2, bw - 4, 166, active ? '#c5e5df' : '#d8e4e8');
    speakerPortrait(id, left + 3, top + 3, bw - 6, 78);
    rect(left + 3, top + 81, bw - 6, 19, active ? jade : mid);
    center(
      cast[id][0] + ' / ' + (id ? 'Chemistry' : 'Hematology'),
      left + bw / 2,
      top + 87,
      white,
    );
    text(cases[id].title, left + 7, top + 108, ink);
    paragraph(
      id
        ? 'A result on hold. A surgery at sunrise.'
        : 'An ER alert. A blood film. A call to make.',
      left + 7,
      top + 121,
      bw - 13,
      mid,
      1,
      'left',
      2,
    );
    text(
      save.routes[id]
        ? 'Resume shift'
        : save.best[id]
          ? 'Shift complete'
          : id
            ? '23:10'
            : '22:40',
      left + 7,
      top + 155,
      jade,
    );
  }
  btn('Back', x + 10, y + 241, 55, 31, () => go('title'));
  const running = save.routes[choice],
    done = save.best[choice];
  const start = () => {
    if (running) {
      save.run = running;
      resume();
    } else begin();
  };
  if (done && !running) {
    btn('Replay shift', x + 71, y + 241, 87, 31, start);
    btn('After hours', x + 164, y + 241, w - 174, 31, () => openInquiry(choice), 'mint');
  } else
    btn(
      'Clock in',
      x + 71,
      y + 241,
      w - 81,
      31,
      start,
      'mint',
      1,
      running ? 'Resume ' + cast[choice][0] : 'Clock in',
    );
}
function talkBox() {
  const { id, name, lines, i } = dialog,
    w = Math.min(W - 12, 480),
    x = round((W - w) / 2);
  const inset = id === null ? 14 : 92;
  const size = 1.16;
  const words = w - inset - 13;
  const linesHigh = wrap(lines[i], words, size).length * 16;
  const boxH = Math.max(112, linesHigh + 70);
  const y = H - boxH - 6;
  panel(x, y, w, boxH, paper, '#759cac');
  if (id !== null) {
    depth(x + 9, y + 10, 74, 87, jade, 2);
    speakerPortrait(id, x + 11, y + 18, 70, 70, id === 4 && i === 2 ? 1 : 0);
  }
  badgeText(name, x + inset, y + 10, jade);
  right(i + 1 + '/' + lines.length, x + w - 13, y + 13, trim);
  paragraph(lines[i], x + inset, y + 30, words, ink, size, 'left', 5);
  const last = i + 1 === lines.length;
  btn(
    last ? 'Done' : 'Next',
    x + w - 84,
    y + boxH - 34,
    74,
    26,
    advance,
    'mint',
    1,
    last ? 'Done >' : 'Next >',
  );
  hit('Advance dialogue', x, y, w - 86, boxH - 1, advance);
}
function guide() {
  backdrop();
  const w = Math.min(396, W - 16),
    { x, y } = sheet(w, 276, 'How to play');
  const items = [
    ['Move', 'Tap a tile to walk there, or use WASD or the arrow keys.'],
    [
      'Meet the team',
      'Tap a person or a bench. Up close, use Space or E. Tap Go or press Q to follow the gold marker.',
    ],
    [
      'Inside a puzzle',
      'Tap a choice, or use Tab and Enter. Escape takes you back. Try again as often as you need.',
    ],
    [
      'Your shift',
      'Use Menu for rotations. Answer each call. In town use Map to walk outside. Play both leads.',
    ],
  ];
  items.forEach(([h, p], i) => {
    text(h, x + 16, y + 45 + i * 47, jade);
    paragraph(p, x + 16, y + 58 + i * 47, w - 32, ink);
  });
  btn('Back', x + 12, y + 234, w - 24, 30, () => go(guideReturn), 'mint');
}
function pauseScreen() {
  backdrop();
  const { x, y, cx } = sheet(268, 250, 'Shift paused');
  center(
    storageOK ? 'Progress saved on this device' : 'Storage unavailable. Keep this tab open.',
    cx,
    y + 47,
    mid,
  );
  btn('Resume', x + 15, y + 66, 238, 32, () => go('play'), 'mint', 2);
  btn('Floor map', x + 15, y + 105, 115, 29, () => go('map'));
  btn('How to play', x + 138, y + 105, 115, 29, () => {
    guideReturn = 'menu';
    go('guide');
  });
  btn(quiet ? 'Sound off' : 'Sound on', x + 15, y + 141, 115, 29, toggleSound);
  btn(pad ? 'D-pad on' : 'D-pad off', x + 138, y + 141, 115, 29, () => {
    pad = !pad;
    checkpoint();
  });
  btn('Notebook', x + 15, y + 177, 115, 27, () => go('journal'));
  btn('Rotations', x + 138, y + 177, 115, 27, () => go('rotations'), 'mint');
  btn('Title screen', x + 15, y + 211, 238, 28, () => {
    checkpoint();
    go('title');
  });
}
