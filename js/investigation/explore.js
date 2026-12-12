'use strict';
// Each location has three walk-to points. Overlays pause movement.
let inquiry;
function openInquiry(hero) {
  S = null;
  choice = selected = hero;
  save.lastLead = hero;
  const own = nextLead(hero);
  const destination = own || jointLeads.find(([key]) => !found(key));
  inquiry = {
    hero,
    place: destination?.[1] || 'cafe',
    x: 111,
    target: null,
    card: null,
    face: 'down',
    last: t,
  };
  travel(inquiry.place);
  go('inquiry');
  checkpoint();
  if (own && own === leads[hero][0])
    storyCard(
      hero ? 'Sam   /   07:06' : 'Ren   /   07:04',
      hero
        ? 'Jo, someone copied a signature onto a trial summary. Dana has alerted the safety team. Can you compare the records with me in Quality?'
        : 'Alex, remember Mira from university? Her sister filed a missing person report. She left a note in the print tray. Come up to Hematology.',
      [],
      hero ? 3 : 2,
    );
}
function storyCard(title, body, options = [], speaker = null) {
  inquiry.card = { type: 'story', title, body, options, speaker };
  focusId = '';
}
function leaveOverlay() {
  if (inquiry.card) {
    inquiry.card = null;
    focusId = '';
  } else {
    checkpoint();
    go('title');
  }
}
function cancelTownWalk() {
  held = [];
  inquiry.walk = null;
  inquiry.route = [];
  inquiry.target = null;
}
function switchLead() {
  const other = 1 - inquiry.hero;
  if (!save.best[other]) {
    choice = selected = other;
    go('choose');
    return;
  }
  cancelTownWalk();
  inquiry.hero = other;
  save.lastLead = other;
  choice = selected = other;
  inquiry.card = null;
  checkpoint();
}
function travel(place) {
  Object.assign(inquiry, {
    place,
    target: null,
    x: 7,
    y: 8,
    face: 'down',
    card: null,
    walk: null,
    route: [],
    props: furnishings(place),
  });
}
function townPassable(x, y) {
  const q = inquiry;
  if (
    q.place !== 'street' &&
    found('meet') &&
    !found('victory') &&
    x === partnerSpot[0] &&
    y === partnerSpot[1]
  )
    return false;
  if (q.place === 'street')
    return x > 0 && y > 0 && x < streetWidth - 1 && y < streetHeight - 1 && !streetFeature(x, y);
  return (
    x > 0 &&
    y > 0 &&
    x < townWidth - 1 &&
    y < townHeight - 1 &&
    !q.props.has(y * townWidth + x) &&
    !townPlans[q.place].some(([i, j]) => x === i && y === j)
  );
}
// Finish the current step before redirecting. This avoids snapping back
// to the previous tile on a second tap or a quick change of direction.
function townOrigin() {
  const q = inquiry;
  return q.walk ? q.route[0] : [q.x, q.y];
}
function setTownRoute(route, target = null) {
  if (!route) return;
  const q = inquiry;
  if (q.walk) route.unshift(q.route[0]);
  else q.last = t;
  q.route = route;
  q.target = target;
  if (reduced) moveInquiry();
}
function steerTown(dir) {
  const q = inquiry,
    [a, b] = townOrigin(),
    [dx, dy] = directions[dir];
  const x = a + dx,
    y = b + dy;
  if (!q.walk) q.face = dir;
  setTownRoute(townPassable(x, y) ? [[x, y]] : []);
}
function townRoute(x, y, range = 0) {
  const [startX, startY] = townOrigin(),
    queue = [[startX, startY, []]],
    seen = new Set([startY * streetWidth + startX]);
  for (const [a, b, route] of queue) {
    if (Math.abs(x - a) + Math.abs(y - b) <= range) return route;
    for (const [dx, dy] of Object.values(directions)) {
      const i = a + dx,
        j = b + dy,
        key = j * streetWidth + i;
      if (!seen.has(key) && townPassable(i, j)) {
        seen.add(key);
        queue.push([i, j, [...route, [i, j]]]);
      }
    }
  }
  return null;
}
function walkToSpot(i) {
  const [x, y] = townPlans[inquiry.place][i];
  const route = townRoute(x, y, 1);
  held = [];
  setTownRoute(route, i);
}
function tapTown(px, py) {
  const [x, y] = worldAt(px, py).map(round);
  const q = inquiry;
  if (q.place === 'street') {
    const door = addresses.find((d) => Math.abs(x - d.x) <= 2 && y >= d.y - 4 && y <= d.y);
    if (door) return streetRoute(door.place);
  }
  const spot = townPlans[q.place]?.findIndex(([i, j]) => x === i && y === j) ?? -1;
  if (spot >= 0) return walkToSpot(spot);
  const route = townRoute(x, y);
  held = [];
  setTownRoute(route);
}
function moveInquiry() {
  const q = inquiry;
  if (q.card) {
    held = [];
    q.last = t - (q.walk?.[2] ?? 0) * walkDuration;
    return;
  }
  if (!q.route.length && held.length && !reduced) steerTown(held.at(-1));
  while (q.route.length) {
    const [x, y] = q.route[0],
      f = reduced ? 1 : clamp((t - q.last) / walkDuration, 0, 1);
    q.face = x > q.x ? 'right' : x < q.x ? 'left' : y < q.y ? 'up' : 'down';
    if (f < 1) {
      q.walk = [q.x + (x - q.x) * f, q.y + (y - q.y) * f, f, gaitPhase(q.x, q.y, f)];
      return;
    }
    q.walk = null;
    q.x = x;
    q.y = y;
    q.route.shift();
    q.last += walkDuration;
  }
  if (q.target !== null) {
    if (q.place === 'street') {
      const place = q.target;
      q.target = null;
      if (restricted(place)) return storyCard('Access pending', leadHint());
      return travel(place);
    }
    const [sx, sy] = townPlans[q.place][q.target];
    q.face = sx > q.x ? 'right' : sx < q.x ? 'left' : sy > q.y ? 'down' : 'up';
    const action = activeSpots()[q.target][1];
    q.target = null;
    action();
  }
}

function inquiryOverlay() {
  const c = inquiry.card;
  if (c.type === 'phase' || c.type === 'credits') return drawFinale(c.type);
  backdrop('#081725c7');
  if (c.type === 'puzzle') return drawPuzzle(c);
  const w = Math.min(W - 14, 404),
    { x, y, cx } = sheet(
      w,
      278,
      c.type === 'map' ? 'Town map' : c.type === 'bag' ? 'Evidence' : c.title,
    );
  if (c.type === 'map') {
    const places = Object.keys(locations);
    for (let i = 0; i < 9; i++) {
      const place = places[i],
        col = i % 3,
        row = Math.floor(i / 3);
      const u = cx + (col - 1) * 94,
        v = y + 69 + row * 55;
      if (col < 2) rect(u, v + 10, 94, 3, steel);
      if (row < 2) rect(u, v + 10, 3, 55, steel);
    }
    places.forEach((place, i) => {
      const u = cx + ((i % 3) - 1) * 94,
        v = y + 64 + Math.floor(i / 3) * 55;
      const lock = restricted(place);
      btn(
        locations[place].name,
        u - 43,
        v,
        86,
        35,
        () => (lock ? storyCard('Access pending', leadHint()) : travel(place)),
        lock ? '' : inquiry.place === place ? 'gold' : 'mint',
        1,
        lock ? 'Locked' : locations[place].name,
      );
    });
    center('Choose a destination', cx, y + 44, jade);
    if (inquiry.place !== 'street')
      btn('Walk outside', cx - 134, y + 230, 120, 32, () => outsideDoor(inquiry.place), 'gold');
  } else if (c.type === 'bag') {
    const start = c.page * 8;
    if (!save.clues.length) center('No evidence yet. Follow the lead below.', cx, y + 104, mid);
    save.clues.slice(start, start + 8).forEach((key, i) => {
      const label = evidence[key][0];
      btn(
        label,
        cx - 140 + (i % 2) * 141,
        y + 49 + Math.floor(i / 2) * 42,
        138,
        35,
        () => storyCard(label, evidence[key][1], [['Notebook', () => (inquiry.card = c)]]),
        'mint',
      );
    });
    if (start > 0) btn('Previous', x + 10, y + 233, 69, 30, () => c.page--);
    if (save.clues.length > start + 8) btn('More', x + w - 79, y + 233, 69, 30, () => c.page++);
  } else {
    const memory = ['photo', 'meet', 'victory', 'witness'].find(
      (k) => evidence[k][0] === c.title,
    );
    if (memory) drawMemory(memory, cx, y + 41);
    const start = y + (memory ? 123 : 55);
    const inset = c.speaker != null && !memory ? 84 : 0;
    if (inset) {
      speakerPortrait(
        c.speaker,
        x + 14,
        start,
        72,
        84,
        c.speaker === 0 ? 2 : c.speaker === 4 && inquiry.place === 'archive' ? 1 : 0,
      );
      center(cast[c.speaker][0], x + 50, start + 92, jade);
    }
    const used = paragraph(c.body, x + 15 + inset, start, w - 30 - inset, ink, 1, 'left', 3);
    const extraText = {
      victory:
        'See Dana in Quality and Mira at the cafe. Read your letters before opening the parcel.',
      meet: 'Dana gets you access to the study archive on floor four.',
      witness: 'Vale wants a hearing in Quality.',
      photo: 'At the hospital, a terminal has switched itself on.',
    };
    if (memory)
      paragraph(extraText[memory], x + 15, start + used + 6, w - 30, jade, 1, 'left', 2);
    c.options.forEach(([label, fn], i) =>
      btn(label, cx - 129 + i * 133, y + 230, 125, 32, fn, 'mint'),
    );
  }
  const extra = c.options?.length || (c.type === 'map' && inquiry.place !== 'street');
  btn(
    'Close',
    extra ? cx + 6 : cx - 48,
    y + 230,
    extra ? 121 : 96,
    32,
    () => (inquiry.card = null),
  );
}
function drawInquiry() {
  const q = inquiry;
  if (q.place === 'street') drawStreet();
  else drawTown();
  rect(0, 0, W, 34, dark);
  text(locations[q.place]?.name || 'Riverside', 9, 13, white);
  btn('Map', W - 225, 5, 47, 27, () => (q.card = { type: 'map' }), 'mint');
  btn('Notes', W - 174, 5, 54, 27, () => (q.card = { type: 'bag', page: 0 }));
  btn('Switch', W - 116, 5, 61, 27, switchLead);
  btn('Title', W - 51, 5, 45, 27, () => {
    checkpoint();
    go('title');
  });
  rect(0, H - 56, W, 56, dark);
  text(
    cast[q.hero][0].toUpperCase() +
      '  /  ' +
      (found('victory') ? 'THREE MONTHS LATER' : found('meet') ? 'JOINT REVIEW' : 'AFTER HOURS'),
    10,
    H - 46,
    teal,
  );
  right(save.clues.length + (save.clues.length === 1 ? ' clue' : ' clues'), W - 10, H - 46, gold);
  paragraph(leadHint(), 10, H - 30, W - 20, paper, 1, 'left', 2);
  if (q.card) {
    held = [];
    buttons = [];
    inquiryOverlay();
  }
}
