'use strict';
function render() {
  buttons = [];
  rect(0, 0, W, H, dark);
  if (view === 'title') titleScreen();
  else if (view === 'inquiry') drawInquiry();
  else if (view === 'dash') drawDash();
  else if (view === 'end') endScreen();
  else if (view === 'careers') {
    outside(true);
    careers();
  } else {
    if (!S || view === 'choose' || (view === 'guide' && guideReturn === 'title')) outside();
    else scene();
    if (view === 'play') hud();
    else if (view === 'choose') choose();
    else if (view === 'talk') talkBox();
    else if (view === 'station') {
      backdrop();
      station();
    } else if (view === 'guide') guide();
    else if (view === 'menu') pauseScreen();
    else if (view === 'rotations') rotationsScreen();
    else if (view === 'map') directory();
    else if (view === 'journal') journal();
    else if (view === 'confirm') confirmNew();
  }
  canvas.style.cursor = buttons.some((b) => inside(cursor, b))
    ? 'pointer'
    : view === 'play'
      ? 'crosshair'
      : 'default';
  const info =
    view === 'play'
      ? room(S.x, S.y) + '. ' + goalText[objective()]
      : view === 'talk'
        ? dialog.name + '. ' + dialog.lines[dialog.i]
        : view === 'station'
          ? stationTitles[activity.id] + '. ' + activity.msg
          : view === 'inquiry'
            ? inquiry.card?.body || leadHint()
            : view;
  const spoken = [info, announce, focusId].filter(Boolean).join('. ');
  if (statusLine.textContent !== spoken) statusLine.textContent = spoken;
}
let lastFrame = -100;
function loop(now) {
  // Use the display cadence for walking and sleep on static menus. Input handlers redraw immediately.
  if (now - lastFrame >= (motion || (view === 'inquiry' && inquiry.route.length) ? 14 : 32)) {
    lastFrame = now;
    t = now;
    anim = reduced ? 0 : t;
    if (view === 'play') move();
    if (view === 'inquiry') {
      moveInquiry();
      render();
    }
    if (view === 'dash') advanceDash(now);
    if (['dash', 'title', 'play', 'station', 'talk', 'end'].includes(view)) render();
  }
  requestAnimationFrame(loop);
}

let padPointer = null;
canvas.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'touch') {
    cursor = point(e);
    if (!['play', 'title', 'station'].includes(view)) render();
  }
});
canvas.addEventListener('pointerleave', () => {
  cursor = null;
  render();
});
canvas.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || !e.isPrimary) return;
  e.preventDefault();
  canvas.focus({ preventScroll: true });
  focusId = '';
  const p = point(e),
    target = buttons.findLast((b) => inside(p, b));
  if (target?.id.startsWith('Move ')) {
    const d = target.id.slice(5);
    padPointer = { id: e.pointerId, d };
    canvas.setPointerCapture?.(e.pointerId);
    steer(d);
    return;
  }
  if (target) return click(target);
  if (view === 'talk') advance();
  else if (view === 'inquiry' && !inquiry.card) tapTown(p.x, p.y);
  else if (view === 'play') tapFloor(p.x, p.y);
  render();
});
function releasePad(e) {
  if (padPointer?.id !== e.pointerId) return;
  held = held.filter((d) => d !== padPointer.d);
  padPointer = null;
}
for (const event of ['pointercancel', 'lostpointercapture', 'pointerup'])
  canvas.addEventListener(event, releasePad);
window.addEventListener('keydown', keyboard);
window.addEventListener('keyup', (e) => {
  held = held.filter((d) => d !== keys[e.code]);
});
window.addEventListener('blur', () => {
  stopWalk();
  padPointer = null;
  if (view === 'inquiry') cancelTownWalk();
  checkpoint();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopWalk();
    if (view === 'inquiry') cancelTownWalk();
    checkpoint();
  }
});
window.addEventListener('resize', () => {
  resize();
  render();
});
for (const key of ['leads', 'cast'])
  document.getElementById(key)?.addEventListener?.('load', render);
resize();
restore();
render();
requestAnimationFrame(loop);
