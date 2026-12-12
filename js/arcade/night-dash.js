'use strict';
// Arcade scores are independent of patient stories and saved shifts.
let dash,
  bestDash = 0;
function startDash() {
  go('dash');
  dash = {
    lane: 1,
    score: 0,
    combo: 0,
    hearts: 3,
    elapsed: 0,
    previous: t,
    nextWave: 650,
    items: [],
    over: false,
  };
}
function changeLane(delta) {
  dash.lane = clamp(dash.lane + delta, 0, 2);
}
function advanceDash(now) {
  if (dash.over) return;
  // Cap the step so returning to a background tab never skips a collision.
  const dt = Math.min(64, now - dash.previous);
  dash.previous = now;
  dash.elapsed += dt;
  const speed = Math.min(0.155, 0.075 + dash.elapsed / 400000);
  if (dash.elapsed >= dash.nextWave) {
    const reward = Math.floor(Math.random() * 3);
    const obstacle = (reward + 1 + Math.floor(Math.random() * 2)) % 3;
    dash.items.push(
      { lane: reward, position: 0, star: true },
      { lane: obstacle, position: 0, star: false },
    );
    dash.nextWave = dash.elapsed + Math.max(680, 1260 - dash.elapsed / 65);
  }
  for (const item of dash.items) {
    item.position += speed * dt;
    if (item.position < 149 || item.scored) continue;
    item.scored = true;
    if (item.lane !== dash.lane) {
      if (item.star) dash.combo = 0;
      continue;
    }
    if (item.star) {
      dash.combo++;
      dash.score += 10 * Math.min(5, dash.combo);
      chime('good');
      bestDash = Math.max(bestDash, dash.score);
    } else {
      dash.hearts--;
      dash.combo = 0;
      chime('bad');
      if (!dash.hearts) dash.over = true;
    }
  }
  dash.items = dash.items.filter((item) => !item.scored);
}
function drawDash() {
  const cx = round(W / 2),
    top = round((H - 288) / 2);
  const laneX = (lane) => cx + 84 * (lane - 1);
  depth(cx - 144, top, 288, 288, ink, 7);
  center('NIGHT DASH', cx, top + 10, gold, 2);
  btn('Exit', cx + 90, top + 4, 46, 24, () => go('title'));
  center(
    'Stars ' +
      dash.score +
      '     x' +
      Math.max(1, Math.min(5, dash.combo)) +
      '     Lives ' +
      dash.hearts,
    cx,
    top + 34,
    white,
  );
  for (let lane = 0; lane < 3; lane++) {
    const x = laneX(lane);
    depth(x - 40, top + 50, 80, 181, dash.lane === lane ? jade : mid, 4);
    for (let j = 0; j < 6; j++)
      rect(
        x - 36,
        top + 51 + j * 28 + (reduced ? 0 : Math.floor(dash.elapsed / 12) % 28),
        2,
        4,
        edge,
      );
    if (!dash.over)
      hit('Lane ' + (lane + 1), x - 42, top + 50, 84, 182, () => {
        dash.lane = lane;
      });
  }
  for (const item of dash.items) {
    const x = laneX(item.lane),
      y = top + 62 + item.position;
    if (item.star) {
      star(x, y, gold, 2);
      sparkle(x + 11, y - 6, white, 1);
    } else {
      depth(x - 14, y - 9, 28, 17, dark, 3);
      rect(x - 12, y - 7, 24, 12, red);
      for (let i = -10; i < 10; i += 8) line(x + i, y + 2, x + i + 5, y - 6, paper, 2);
    }
  }
  const hero = laneX(dash.lane);
  oval(hero, top + 220, 16, 4, dark);
  person(selected, hero, top + 220, 'up', Math.floor(anim / 100) % 4, 0, 1.4);
  if (dash.over) {
    panel(cx - 102, top + 90, 204, 95);
    center('Score ' + dash.score, cx, top + 102, gold, 2);
    center('Best this session ' + bestDash, cx, top + 126, white);
    btn('Run again', cx - 66, top + 142, 132, 32, startDash, 'mint');
  } else {
    center('Catch stars. Dodge red barriers.', cx, top + 244, paper);
    center('Tap a lane or use arrow keys.', cx, top + 262, teal);
  }
}
