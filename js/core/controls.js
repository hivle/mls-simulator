'use strict';
function escape() {
  if (practice) return endPractice();
  if (view === 'rotations') return go('menu');
  if (view === 'inquiry') {
    leaveOverlay();
    return;
  }
  if (view === 'careers') go('end');
  else if (view === 'guide') go(guideReturn);
  else if (['menu', 'journal', 'map'].includes(view)) go('play');
  else if (view === 'play') destination ? stopWalk() : go('menu');
  else if (view === 'station' && !activity.done) {
    activity = null;
    go('play');
  } else if (['choose', 'dash'].includes(view)) go('title');
}
function click(b) {
  if (!b) return;
  if (!b.id.startsWith('Sound')) chime();
  focusId = '';
  b.fn();
  render();
}
function use() {
  if (view === 'talk') advance();
  else if (view === 'play') {
    if (nearby()) interact();
    else notify('Walk up to a person or bench first.');
  } else if (view === 'station' && activity.done) complete();
}
function focusNext(n) {
  const count = buttons.length;
  if (!count) return;
  const i = buttons.findIndex((b) => b.id === focusId);
  focusId = buttons[i < 0 ? (n < 0 ? count - 1 : 0) : (i + n + count) % count].id;
  cursor = null;
}
function keyboard(e) {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.code,
    d = keys[k];
  if (!d && !['Tab', 'Enter', 'Space', 'KeyE', 'KeyQ', 'KeyJ', 'KeyM', 'Escape'].includes(k))
    return;
  e.preventDefault();
  if (e.repeat) return;
  if (view === 'inquiry') {
    if (!inquiry.card && d) {
      held = held.filter((key) => key !== d).concat(d);
      steerTown(d);
      return;
    }
    if (!inquiry.card && k === 'KeyE') {
      const q = inquiry;
      if (q.place === 'street') {
        const door = addresses.find((d) => Math.abs(d.x - q.x) + Math.abs(d.y - q.y) <= 2);
        if (door) streetRoute(door.place);
      } else {
        const i = townPlans[q.place].findIndex(
          ([a, b]) => Math.abs(a - q.x) + Math.abs(b - q.y) === 1,
        );
        if (i >= 0) walkToSpot(i);
      }
      return;
    }
    if (!inquiry.card && k === 'KeyM') {
      inquiry.card = { type: 'map' };
      render();
      return;
    }
    if (!inquiry.card && k === 'KeyJ') {
      inquiry.card = { type: 'bag', page: 0 };
      render();
      return;
    }
    if (inquiry.card?.key === 'escape' && d)
      return click(buttons.find((b) => b.id.toLowerCase() === d));
  }
  if (view === 'dash' && d && !dash.over) {
    changeLane(d === 'left' || d === 'up' ? -1 : 1);
  } else if (k === 'Tab') focusNext(e.shiftKey ? -1 : 1);
  else if (k === 'Escape') escape();
  else if (d && view === 'play') {
    focusId = '';
    steer(d);
  } else if (d) focusNext(d === 'left' || d === 'up' ? -1 : 1);
  else if (k === 'KeyJ' && ['play', 'journal'].includes(view))
    go(view === 'play' ? 'journal' : 'play');
  else if (k === 'KeyM' && ['play', 'map'].includes(view)) go(view === 'play' ? 'map' : 'play');
  else if (k === 'KeyQ' && view === 'play') walkGoal();
  else if (['Space', 'Enter', 'KeyE'].includes(k)) {
    const b = buttons.find((o) => o.id === focusId);
    if (b) return click(b);
    if (view === 'dash') {
      if (dash.over) startDash();
      return;
    }
    if (view === 'title') return click(buttons[0]);
    if (view === 'choose')
      return click(buttons.find((b) => b.id === 'Clock in' || b.id === 'After hours'));
    else if (view === 'inquiry')
      return click(buttons.find((b) => b.id === 'Close') || buttons[0]);
    else if (view === 'station' && !activity.done) focusId = buttons[1]?.id || '';
    else if (['talk', 'play', 'station'].includes(view)) use();
    else if (view === 'end') {
      S = null;
      go('title');
    } else escape();
  }
  render();
}
function point(e) {
  const r = canvas.getBoundingClientRect();
  return { x: ((e.clientX - r.left) * W) / r.width, y: ((e.clientY - r.top) * H) / r.height };
}
