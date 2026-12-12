// Run with node tests/game.cjs from a checkout. No npm install or server required.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map((match) => match[1]);
const source = scripts
  .map((file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8'))
  .join('\n');
const noop = () => {};
const makeCanvas = () => ({
  style: {},
  focus: noop,
  getContext: () => new Proxy({}, { get: (a, k) => a[k] ?? noop }),
});

function load(width, height, storage = {}) {
  const events = {},
    status = {},
    canvas = makeCanvas();
  const on = (name, fn) => {
    events[name] = fn;
  };
  let frame,
    now = 1;
  Object.assign(canvas, {
    clientWidth: width,
    clientHeight: height,
    addEventListener: on,
    getBoundingClientRect: () => ({ left: 0, top: 0, width, height }),
  });
  const sandbox = {
    document: {
      getElementById: (id) => (id === 'game' ? canvas : status),
      createElement: makeCanvas,
      addEventListener: on,
    },
    localStorage: {
      getItem: (k) => storage[k],
      setItem: (k, v) => {
        storage[k] = v;
      },
    },
    addEventListener: on,
    matchMedia: () => ({ matches: false }),
    requestAnimationFrame: (fn) => {
      frame = fn;
    },
  };
  sandbox.window = sandbox;
  const context = vm.createContext(sandbox);
  const run = (src) => vm.runInContext(src, context, { filename: 'game.js' });
  run(source);
  function tick(ms = 180) {
    frame((now += ms));
  }
  function key(code) {
    const e = { code, preventDefault: noop };
    events.keydown(e);
    events.keyup(e);
  }
  function tap(x, y) {
    const e = {
      isPrimary: true,
      pointerId: 1,
      button: 0,
      preventDefault: noop,
      clientX: (x * width) / run('W'),
      clientY: (y * height) / run('H'),
    };
    events.pointerdown(e);
    events.pointerup(e);
  }
  function press(name) {
    const all = run('buttons');
    const b = all.find((o) => o.id === name);
    assert.ok(
      b,
      'Missing ' + name + ' in ' + run('view') + ' among ' + all.map((o) => o.id).join(', '),
    );
    assert.ok(
      b.x >= 0 && b.y >= 0 && b.x + b.w <= run('W') + 1 && b.y + b.h <= run('H') + 1,
      'Off screen ' + name,
    );
    tap(b.x + b.w / 2, b.y + b.h / 2);
  }
  function arrive() {
    for (let i = 0; i < 120 && run('!!(destination||motion)'); i++) tick();
    assert.ok(!run('destination||motion'), 'Did not arrive');
  }
  return { run, tick, key, tap, press, arrive };
}
function solve(g) {
  const { run, press } = g;
  const a = run('activity'),
    c = run('cases[S.caseId]');
  switch (a.id) {
    case 'gear':
      for (const k of ['Hands', 'Coat', 'Goggles', 'Gloves']) press(k);
      break;
    case 'receive':
      for (const [name, id] of a.labels)
        press(name === c.patient && id === c.mrn ? 'Match' : 'Mismatch');
      break;
    case 'rotor':
      for (const i of [a.origin, a.second]) press('Socket ' + (((i + 4) % 8) + 1));
      break;
    case 'heme':
      for (let j = 0; j < a.clear; j++) press('Focus up');
      for (const cell of a.white) press('Cell ' + (a.cells.indexOf(cell) + 1));
      break;
    case 'micro':
      for (let i = 0; i < 2; i++) press('Image ' + (a.order.indexOf(a.patterns[i]) + 1));
      break;
    case 'chem':
      for (const i of a.chart) press('Check ' + (i + 1));
      break;
    case 'blood':
      press('Turn cards over');
      for (let i = 0; i < 4; i++)
        a.cards.forEach((card, k) => {
          if (card.i === i) press('Card ' + (k + 1));
        });
      break;
    case 'report':
      for (const v of c.clues) press(v);
      press('Line ' + (a.error + 1));
      break;
    case 'wash':
      press('Remove gear');
      for (let i = 1; i <= 6; i++) press('Bubble ' + i);
      break;
    default:
      assert.fail('Unknown station ' + a.id);
  }
  assert.ok(a.done, 'Unfinished ' + a.id);
  press('Finish station');
}
function play(caseId, w, h) {
  const store = {};
  let g = load(w, h, store);
  g.press('How to play');
  g.press('Back');
  g.press('Start shift');
  g.press(caseId ? 'Before Sunrise' : 'Behind the Door');
  g.press('Ren');
  g.press('Clock in');
  assert.equal(g.run('S.caseId'), caseId);
  assert.ok(!g.run("routeTo(locate('micro'))"));
  g.key('ArrowRight');
  g.tick();
  assert.equal(g.run('S.x'), 13);
  g.key('KeyQ');
  g.key('Escape');
  g.tick();
  assert.equal(g.run('destination'), null);
  g.press('Menu');
  g.press('D-pad off');
  g.press('Resume');
  g.press('Move right');
  g.tick();
  assert.equal(g.run('S.x'), 13);
  g.press('Menu');
  g.press('D-pad on');
  g.press('Resume');
  const count = g.run('steps().length');
  for (let j = 0; j < count; j++) {
    const id = g.run('objective()');
    if (id === 'dana' || id === 'receive' || id === 'bed') {
      const pin = { dana: 'Concourse', receive: 'Core lab', bed: 'Riverside' }[id];
      g.key('KeyM');
      g.press('Find ' + pin + ' pin');
      g.arrive();
      assert.equal(g.run('S.pins.length'), id === 'dana' ? 1 : id === 'receive' ? 2 : 3);
    }
    if (id === 'receive') {
      assert.equal(g.run("routeTo(locate('doctor'))"), null);
      g.press('Menu');
      g.press('Title screen');
      g = load(w, h, store);
      g.press('Continue');
      assert.equal(g.run('S.stage'), j);
      assert.equal(g.run('S.hero'), 2);
    }
    if (id === 'doctor') {
      g.key('KeyJ');
      g.press('Go to task');
    } else if (id === 'micro' || id === 'blood' || id === 'heme') {
      g.press('Walk to ' + g.run('locate(objective()).label'));
    } else if (j % 2) g.key('KeyQ');
    else g.press('Follow objective');
    g.arrive();
    assert.equal(g.run('S.stage'), j);
    if (g.run('view') === 'talk') {
      for (let k = 0; k < 5 && g.run('view') === 'talk'; k++) g.key('Space');
    } else {
      assert.equal(g.run('view'), 'station', id);
      if (id === 'rotor') {
        g.press('Back');
        g.key('KeyE');
      }
      solve(g);
    }
    assert.equal(g.run('S.stage'), j + 1, id);
  }
  assert.equal(g.run('view'), 'end');
  assert.equal(g.run('save.best[S.caseId].stars'), 3);
  assert.equal(g.run('S.miss'), 0);
  assert.equal(g.run('save.run'), null);
  g.press('Explore MLT careers');
  g.press('Back to results');
  g.press('Next case');
  g.press('Clock in');
  assert.equal(g.run('S.caseId'), 1 - caseId);
  assert.equal(g.run('S.xp'), 0);
  console.log('Passed case ' + (caseId + 1) + ' at ' + w + 'x' + h);
}
for (const [w, h] of [
  [1366, 768],
  [390, 844],
  [844, 390],
])
  for (const id of [0, 1]) play(id, w, h);
const g = load(320, 568, { 'mls-quest-shifts-v1': '{invalid' });
g.key('Enter');
g.key('Enter');
assert.equal(g.run('view'), 'play');
g.run('S.stage=2;S.x=5;S.y=12;render()');
g.key('KeyE');
g.press('Gloves');
assert.equal(g.run('S.miss'), 1);
g.key('Escape');
g.key('KeyE');
solve(g);
assert.equal(g.run('S.xp'), 85);
assert.equal(g.run('S.errors'), 0);
console.log('Passed malformed save recovery and scoring on retry');

const arcade = load(390, 844);
arcade.press('Night Dash');
arcade.key('ArrowRight');
assert.equal(arcade.run('dash.lane'), 2);
arcade.run('dash.items=[{lane:2,position:148,star:true}]');
arcade.tick();
assert.equal(arcade.run('dash.score'), 10);
for (let i = 0; i < 3; i++) {
  arcade.run('dash.items=[{lane:2,position:148,star:false}]');
  arcade.tick();
}
assert.equal(arcade.run('dash.over'), true);
arcade.press('Run again');
arcade.press('Exit');
assert.equal(arcade.run('view'), 'title');
const gallery = load(390, 844);
gallery.run("begin();S.stage=5;openStation('heme');activity.focus=activity.clear;render()");
assert.equal(gallery.run('activity.white.length'), 5);
assert.equal(gallery.run('activity.platelets.length'), 2);
gallery.press('Cell ' + gallery.run('activity.cells.indexOf(activity.platelets[0])+1'));
assert.equal(gallery.run('activity.chosen.length'), 0);
console.log('Passed Night Dash and cell gallery tests');
