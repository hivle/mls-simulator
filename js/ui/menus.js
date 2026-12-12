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
    btn('New shift', cx - 74, by + 40, 148, 26, () => go('confirm'));
  } else btn('Start shift', cx - 74, by, 148, 38, () => go('choose'), 'gold', 2);
  const second = by + (save.run ? 71 : 45);
  btn('How to play', cx - 74, second, 148, 26, () => {
    guideReturn = 'title';
    go('guide');
  });
  btn(quiet ? 'Sound off' : 'Sound on', W - 70, 8, 62, 25, toggleSound);
  btn('Night Dash', 8, 8, 76, 25, startDash, 'mint');
  if (save.best.some(Boolean)) {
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
  const w = Math.min(W - 16, 410),
    { x, y, cx } = sheet(w, 280, 'Pick a shift');
  for (let i = 0; i < 2; i++) {
    const a = x + 12 + i * (w / 2 - 9),
      b = y + 44,
      bw = w / 2 - 15;
    const hover = hit(cases[i].title, a, b, bw, 85, () => {
      choice = i;
    });
    depth(a, b, bw, 85, choice === i ? jade : hover ? sea : '#cabea4', 3);
    depth(a + 2, b + 2, bw - 4, 81, choice === i ? '#c5e5cf' : '#eee2c9');
    text('CASE 0' + (i + 1), a + 8, b + 8, jade);
    for (let j = 0; j < 3; j++)
      star(a + bw - 35 + j * 11, b + 11, j < save.best[i]?.stars ? rust : '#b6a98d');
    text(cases[i].title, a + 8, b + 24, ink);
    paragraph(cases[i].summary, a + 8, b + 38, bw - 16, mid);
    if (choice === i) rect(a + 8, b + 75, bw - 16, 3, sea);
  }
  center('Choose your technologist', cx, y + 139, mid);
  for (let j = 0; j < 4; j++) {
    const a = cx + (j - 2) * 66 + 3,
      b = y + 155;
    const hi = hit(cast[j][0], a, b, 60, 70, () => {
      selected = j;
    });
    depth(a, b, 60, 70, j === selected ? sea : hi ? trim : '#cabfa7', 3);
    depth(a + 2, b + 2, 56, 66, j === selected ? '#c6ded5' : '#ecdfc4');
    portrait(j, a + 3, b + 3, 54, 48, 2);
    rect(a + 3, b + 51, 54, 1, j === selected ? sea : trim);
    center(cast[j][0], a + 30, b + 57, ink);
    if (j === selected) rect(a + 4, b + 66, 52, 2, sea);
  }
  btn('Back', x + 12, y + 236, 57, 32, () => go('title'));
  btn('Clock in', x + 78, y + 236, w - 90, 32, begin, 'mint', 2);
}
function talkBox() {
  const { id, name, lines, i } = dialog,
    w = Math.min(W - 12, 480),
    x = round((W - w) / 2);
  const y = ((S.y + 1) * T - cam.y) * cam.z > H - 121 ? 8 : H - 116;
  panel(x, y, w, 108, paper, '#b9996e');
  depth(x + 9, y + 10, 74, 87, jade, 2);
  portrait(id, x + 11, y + 12, 70, 83, 3.5, true);
  badgeText(name, x + 92, y + 10, jade);
  right(i + 1 + '/' + lines.length, x + w - 13, y + 13, trim);
  paragraph(lines[i], x + 92, y + 30, w - 105, ink, 1, 'left', 4);
  const last = i + 1 === lines.length;
  btn(
    last ? 'Done' : 'Next',
    x + w - 84,
    y + 74,
    74,
    26,
    advance,
    'mint',
    1,
    last ? 'Done >' : 'Next >',
  );
  hit('Advance dialogue', x, y, w - 86, 107, advance);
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
      'J opens your notebook. Earn stars for finishing, finding all three pins and a shift with no slips.',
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
  btn('Notebook', x + 15, y + 177, 238, 27, () => go('journal'));
  btn('Title screen', x + 15, y + 211, 238, 28, () => {
    checkpoint();
    go('title');
  });
}
function confirmNew() {
  backdrop();
  const { x, y } = sheet(292, 148, 'New shift');
  paragraph(
    'Starting a new shift replaces your current checkpoint. Your best scores will stay.',
    x + 14,
    y + 48,
    260,
  );
  btn('Keep playing', x + 12, y + 106, 126, 30, resume, 'mint');
  btn('Choose a case', x + 145, y + 106, 135, 30, () => go('choose'));
}
