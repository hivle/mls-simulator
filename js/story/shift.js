'use strict';
function go(next) {
  stopWalk();
  motion = null;
  view = next;
  if (next === 'journal') notePage = 0;
  focusId = '';
  cursor = null;
  buttons = [];
  notice = '';
  announce = '';
  if (S && ['play', 'menu', 'station'].includes(next)) checkpoint();
}
function begin() {
  selected = choice;
  S = {
    caseId: choice,
    hero: selected,
    x: choice ? 16 : 12,
    y: 17,
    face: 'left',
    stage: 0,
    xp: 0,
    miss: 0,
    errors: 0,
    pins: [],
    seed: Math.floor(Math.random() * 2147483647),
  };
  activity = null;
  dialog = null;
  go('play');
  chime('win');
  notify('Tap the gold marker to meet Dana.');
}
function resume() {
  choice = selected = save.run.caseId;
  S = { ...save.run, pins: save.run.pins.slice() };
  activity = null;
  go('play');
  notify('Shift resumed. Follow the gold marker.');
}
function say(id, lines, done = false, name = cast[id][0]) {
  dialog = { id, lines, name, i: 0, done };
  go('talk');
}
function advance() {
  if (++dialog.i < dialog.lines.length) return;
  const done = dialog.done;
  dialog = null;
  if (done) complete();
  else go('play');
}
function interact(o = nearby()) {
  if (view !== 'play' || !o || gap(S.x, S.y, o) > 1 || !available(o)) return;
  stopWalk();
  faceTo(o);
  if (o.id === 'practice') return go('rotations');
  const id = o.id,
    c = cases[S.caseId];
  if (id.startsWith('badge')) {
    S.pins.push(id);
    S.xp += 25;
    checkpoint();
    chime('win');
    notify(o.label + '! ' + S.pins.length + '/3  +25 XP');
    return;
  }
  if (id !== objective()) {
    if (id === 'bed')
      return say(6 + S.caseId, ['Thanks for checking in. I am going to rest a little.']);
    return say(
      o.actor ?? null,
      [o.desc || 'A quiet corner of the hospital.', goalText[objective()] + '.'],
      false,
      o.label,
    );
  }
  if (id === 'dana')
    return say(
      4,
      [
        S.caseId
          ? 'Jo, you have Chemistry. The ER is waiting on a result. Sam is checking the quality records upstairs.'
          : 'Alex, you have Hematology. Ren just called from the print room. A study follow-up has vanished from the night report.',
        'Welcome, ' +
          cast[S.hero][0] +
          '. I am Dana, the lead medical laboratory technologist. We are on nights together.',
        'Dr. Okoye is waiting in Emergency. Follow the gold marker or tap Go. Find three star pins around the hospital for a bonus.',
      ],
      true,
    );
  if (id === 'doctor') return say(5, c.doctor, true);
  if (id === 'bed') return say(6 + S.caseId, c.patientLines, true);
  openStation(id);
}
function complete() {
  if (practice) return endPractice();
  const id = objective(),
    reward = notes[id] ? Math.max(40, 100 - S.errors * 15) : 25;
  S.xp += reward;
  S.stage++;
  S.errors = 0;
  activity = null;
  chime('win');
  if (S.stage === steps().length) {
    const stars = 1 + Number(!S.miss) + Number(S.pins.length === 3),
      old = save.best[S.caseId];
    save.best[S.caseId] = {
      stars: Math.max(stars, old?.stars || 0),
      xp: Math.max(S.xp, old?.xp || 0),
    };
    save.lastLead = S.caseId;
    save.routes[S.caseId] = null;
    save.run = save.routes[1 - S.caseId];
    checkpoint();
    go('end');
    return;
  }
  go('play');
  notify(
    (id === 'wash' ? 'Next morning' : notes[id] ? 'Notebook updated' : 'Next objective') +
      '  +' +
      reward +
      ' XP',
  );
}
