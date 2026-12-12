'use strict';
const assert = require('node:assert/strict');
const { load } = require('./harness.cjs');
for (const hero of [0, 1]) {
  const { run, press, key } = load(390, 844);
  run(
    'choice=' +
      hero +
      ';begin();S.stage=steps().indexOf("wash");S.x=2;S.y=12;openStation("wash");render()',
  );
  const locked = () => assert.equal(run('walkable(7,15)'), false);
  locked();
  press('Remove Coat');
  assert.equal(run('activity.n'), 0);
  assert.equal(run('S.miss'), 1);
  press('Remove Gloves');
  press('Remove Coat');
  assert.equal(run('activity.n'), 1);
  locked();
  key('Escape');
  locked();
  key('KeyE');
  assert.equal(run('activity.n'), 0);
  for (const item of ['Gloves', 'Goggles', 'Coat']) {
    press('Remove ' + item);
    locked();
  }
  for (let n = 1; n <= 6; n++) {
    press('Bubble ' + n);
    locked();
  }
  press('Finish station');
  assert.ok(run('walkable(7,15)'));
  key('KeyJ');
  press('Turn notes');
  assert.equal(run('notePage'), 1);
}
const { run } = load(1024, 640);
run('begin();openInquiry(0);save.clues=["meet"]');
for (const place of run('Object.keys(townPlans)')) {
  run('travel("' + place + '")');
  assert.ok(run('townPassable(inquiry.x,inquiry.y)'), place + ' entry');
  assert.ok(
    run('!inquiry.props.has(partnerSpot[1]*townWidth+partnerSpot[0])'),
    place + ' partner',
  );
  assert.ok(run('townPlans[inquiry.place].every(([x,y])=>townRoute(x,y,1))'), place + ' routes');
}
run(
  'let windowsSeen=0;wallPanel=(axis,pane)=>{if(pane)windowsSeen++}; for(let y=1;y<rows;y++)for(let x=1;x<cols;x++)if(tile(x,y)==="#")wardPanel(x,y,false)',
);
assert.equal(run('windowsSeen'), 0);
assert.equal(run('walkDuration'), 340);
assert.equal(run('gaitPhase(7,8,0)'), run('gaitPhase(6,8,1)'));
console.log(
  'Passed exit order, interruption, notebook paging, interior walls, gait and joint routes',
);
