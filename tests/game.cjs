// Run with node tests/game.cjs from a checkout. No npm install or server required.
'use strict';
const assert = require('node:assert/strict');
const { load } = require('./harness.cjs');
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
      for (const cell of a.white) press('Cell ' + (a.cells.indexOf(cell) + 1));
      break;
    case 'micro':
      for (let i = 0; i < 2; i++) press('Image ' + (a.order.indexOf(a.patterns[i]) + 1));
      break;
    case 'chem':
      for (const i of a.chart) press('Check ' + (i + 1));
      break;
    case 'blood':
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
      for (const item of ['Gloves', 'Goggles', 'Coat']) press('Remove ' + item);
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
  g.press(caseId ? 'Jo' : 'Alex');
  g.press('Clock in');
  assert.equal(g.run('S.caseId'), caseId);
  assert.ok(!g.run("routeTo(locate('micro'))"));
  g.key('ArrowRight');
  g.tick();
  assert.equal(g.run('S.x'), caseId ? 17 : 13);
  g.key('KeyQ');
  g.key('Escape');
  g.tick();
  assert.equal(g.run('destination'), null);
  g.press('Menu');
  g.press('D-pad off');
  g.press('Resume');
  g.press('Move right');
  g.tick();
  assert.equal(g.run('S.x'), caseId ? 17 : 13);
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
      assert.equal(g.run('S.hero'), caseId);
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
gallery.run("begin();S.stage=5;openStation('heme');render()");
assert.equal(gallery.run('activity.white.length'), 5);
assert.equal(gallery.run('activity.platelets.length'), 2);
gallery.press('Cell ' + gallery.run('activity.cells.indexOf(activity.platelets[0])+1'));
assert.equal(gallery.run('activity.chosen.length'), 0);
console.log('Passed Night Dash and cell gallery tests');

require('./investigation.cjs');
require('./maps.cjs');
require('./movement.cjs');
require('./audit.cjs');
