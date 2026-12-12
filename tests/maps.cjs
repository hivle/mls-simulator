'use strict';
const assert = require('node:assert/strict');
const { load } = require('./harness.cjs');
const storage = {};
let game = load(1024, 640, storage);
const press = (name) => game.press(name);
const run = (code) => game.run(code);
press('Start shift');
press('Alex');
press('Clock in');
const tile = run('project(13,17).map((v,i)=>v-(i?cam.y:cam.x))');
game.tap(...tile);
game.arrive();
assert.equal(run('S.x'), 13);
assert.ok(run("routeTo(locate('practice')).length>0"));
press('Menu');
press('Rotations');
for (const name of [
  'Chemistry',
  'Blood bank',
  'Hematology',
  'Microbiology',
  'PPE',
  'Reporting',
  'Receiving',
  'Balance',
  'Hand hygiene',
]) {
  press(name);
  press('Back');
  assert.equal(run('view'), 'rotations');
}
assert.equal(run('S.stage+S.errors+S.xp'), 0);
press('Back');
press('Title screen');
press('Switch lead');
press('Jo');
press('Clock in');
assert.equal(run('S.hero'), 1);
game = load(1024, 640, storage);
press('Switch lead');
press('Alex');
press('Clock in');
assert.equal(run('S.hero'), 0);
assert.equal(run('S.x'), 13);
run('openInquiry(0);inquiry.card=null;render()');
press('Map');
press('Walk outside');
assert.equal(run('inquiry.place'), 'street');
assert.ok(run('addresses.every(d=>townRoute(d.x,d.y))'));
press('Door');
game.tick(200);
assert.equal(run('inquiry.place'), 'print');
assert.ok(
  run(
    'Object.entries(townPlans).every(([p,spots])=>{travel(p);return spots.every(([x,y])=>townRoute(x,y,1))})',
  ),
);
console.log('Passed isometric picking, rotations, two saves and all town routes');
