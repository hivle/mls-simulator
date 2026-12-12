'use strict';
const assert = require('node:assert/strict');
const { load } = require('./harness.cjs');
for (const hero of [0, 1]) {
  const game = load(390, 844),
    { run, press, arrive } = game;
  run(
    'choice=' +
      hero +
      ';begin();S.x=4;S.y=21;S.stage=steps().length-1;let beds=[];const drawBed=patientBed;patientBed=id=>{beds.push(id);drawBed(id)};render()',
  );
  assert.equal(run('beds.join()'), String(6 + hero));
  assert.equal(run('walkable(3,21)'), false);
  press('Visit patient');
  arrive();
  assert.equal(run('dialog.id'), 6 + hero);
  assert.equal(run('dialog.done'), true);
}
const { run, press, key, tick } = load(1024, 640);
run(
  'begin();let walls=[];const panelDraw=wallPanel;wallPanel=(axis,lit)=>{walls.push([axis,lit]);panelDraw(axis,lit)}',
);
// Track the same wall tile from either side, including mid-step positions.
for (const [x, y] of [
  [10, 15],
  [5, 19],
  [23, 2],
  [33, 12],
  [0, 5],
]) {
  const samples = run(`[-1,-0.5,0,0.5,1].map(offset=>{
 const x=${x},y=${y};track(x+offset,y+offset);walls=[];const queue=[];
 wardTile(x,y,queue);paintStage(queue);return JSON.stringify(walls);
 })`);
  assert.equal(new Set(samples).size, 1);
}
for (const back of [true, false]) {
  const { x, y } = run('footPose(0.875,true,' + back + ')');
  const next = run('footPose(1,true,' + back + ')');
  assert.equal(next.x - x, -7);
  assert.ok(Math.abs(next.y - y - (back ? 3.5 : -3.5)) <= 0.5);
}
run('openInquiry(0);render()');
assert.equal(run('inquiry.card.speaker'), 2);
press('Close');
press('Ren');
tick(95);
const start = run('inquiry.walk[0]+inquiry.walk[1]');
key('KeyM');
tick(4000);
press('Close');
tick(20);
assert.ok(Math.abs(run('inquiry.walk[0]+inquiry.walk[1]') - start) < 0.2);
const prior = run('JSON.stringify(inquiry.walk)');
press('Slides');
assert.equal(run('JSON.stringify(inquiry.walk)'), prior);
tick(6000);
assert.equal(run('inquiry.card.title'), 'A missing link');
press('Close');
key('KeyE');
tick(60);
assert.equal(run('inquiry.card.title'), 'A missing link');
run('inquiry.card=null;travel("market");render()');
key('ArrowLeft');
tick(560);
assert.equal(run('inquiry.x'), 7);
key('KeyE');
tick(60);
assert.equal(run('inquiry.card.speaker'), 8);
const lab = load(390, 844);
lab.run('begin();openStation("micro");render()');
const initial = lab.run('activity.patterns[0]');
lab.press('Magnify illustration');
assert.ok(lab.run('activity.magnified'));
assert.equal(lab.run('buttons.some(b=>b.id.startsWith("Image "))'), false);
lab.press('Close zoom');
assert.equal(lab.run('activity.patterns[0]'), initial);
assert.equal(lab.run('activity.n'), 0);
assert.equal(lab.run('fields.size'), 4);
assert.equal(lab.run('portraitTile(0,2)[2]'), 2);
assert.equal(lab.run('portraitTile(1,1)[2]'), 4);
assert.equal(lab.run('portraitTile(5,1)[2]'), 14);
console.log('Passed magnifier and portrait selection');
console.log(
  'Passed both bedside visits, wall stability, planted feet, town redirects, overlays, collision and speaker checks',
);
