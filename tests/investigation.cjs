'use strict';
const { load } = require('./harness.cjs');
const assert = require('node:assert/strict');
function playMystery(w, h) {
  const storage = {};
  let game = load(w, h, storage);
  const run = (code) => game.run(code);
  const press = (name) => game.press(name);
  const visit = (place) => {
    press('Map');
    press(place);
  };
  function inspect(name) {
    press(name);
    for (let i = 0; i < 100 && !run('inquiry.card'); i++) game.tick(80);
    assert.ok(run('inquiry.card'), name);
  }
  function verify(key) {
    assert.ok(run('found("' + key + '")'), key);
    press('Close');
  }
  // Both clinical routes are covered separately by game.cjs.
  run('save.best=[{stars:2,xp:90},{stars:3,xp:120}];save.lastLead=0;checkpoint();render()');
  press('After hours');
  press('Close');
  inspect('Ren');
  verify('note');
  inspect('Printer');
  verify('pin');
  inspect('Slides');
  press('Slide 1');
  assert.equal(run('inquiry.card.errors'), 1);
  press('Slide 2');
  verify('film');
  visit('Market');
  inspect('Apples');
  function sequence(key) {
    for (const label of run('sequences["' + key + '"][0]')) press(label);
    verify(key);
  }
  sequence('receipt');
  visit('Gas station');
  inspect('Radio');
  verify('song');
  inspect('Pump 4');
  verify('token');
  visit('Home');
  inspect('Cassette');
  game.tick(4100);
  for (const i of run('inquiry.card.pattern')) press(['Low', 'Mid', 'High'][i]);
  verify('tape');
  press('Switch');
  visit('Quality');
  inspect('Sam');
  verify('hold');
  inspect('Terminal');
  press('M7   23:58   NORMAL   Vale');
  verify('audit');
  visit('Home');
  inspect('Desk');
  verify('form');
  game = load(w, h, storage);
  press('After hours');
  assert.equal(run('inquiry.hero'), 1);
  inspect('Shelves');
  for (let i = 0; i < 3; i++) press('Down 0');
  press('Up 1');
  for (let i = 0; i < 4; i++) press('Up 2');
  press('Look up');
  verify('register');
  visit('Cafe');
  inspect('Coffee');
  verify('coffee');
  inspect('Booth');
  verify('meet');
  visit('4F Archive');
  inspect('Dispatch');
  sequence('dispatch');
  press('Switch');
  inspect('Register');
  sequence('ledger');
  press('Switch');
  visit('Rail depot');
  inspect('Backup');
  verify('reel');
  inspect('Gate');
  for (let i = 0; i < 7; i++) press('East');
  press('Call out');
  verify('witness');
  press('Switch');
  visit('Quality');
  inspect('Vale');
  for (let i = 0; i < 3; i++) press('Slide index');
  assert.equal(run('inquiry.card.n'), 0);
  for (const answer of [
    'Version history',
    'Consent copy',
    'Original register',
    'Request independent review',
  ])
    press(answer);
  verify('review');
  press('Switch');
  visit('Rail depot');
  inspect('Exit');
  for (const d of 'DDRRURURRRDDDD') game.key('Arrow' + { D: 'Down', U: 'Up', R: 'Right' }[d]);
  verify('escape');
  visit('Cafe');
  inspect('Hale');
  verify('victory');
  inspect('Mira');
  verify('reunion');
  visit('Quality');
  inspect('Dana');
  verify('dana');
  visit('Home');
  inspect('Letters');
  verify('letter');
  inspect('Parcel');
  press('Open parcel');
  verify('photo');
  visit('Quality');
  inspect('Terminal');
  press('YES');
  assert.equal(run('inquiry.card.type'), 'credits');
  press('Back to town');
  assert.equal(run('save.clues.length'), run('Object.keys(evidence).length'));
  press('Notes');
  press('More');
  press('Previous');
  press('Close');
  press('Title');
  console.log('Passed investigation and all optional discoveries at ' + w + 'x' + h);
}
for (const [w, h] of [
  [1366, 768],
  [390, 844],
  [844, 390],
])
  playMystery(w, h);
