'use strict';
const saveKey = 'mls-quest-shifts-v1';
let storageOK = true,
  save = { routes: [null, null], clues: [], best: [null, null], run: null };
function restore() {
  try {
    const data = JSON.parse(localStorage.getItem(saveKey) || 'null');
    if (!data) return;
    quiet = data.quiet === true;
    pad = data.pad === true;
    if (Array.isArray(data.best) && data.best.length === 2)
      save.best = data.best.map((b) =>
        b && Number.isInteger(b.stars) && b.stars >= 1 && b.stars <= 3 ? b : null,
      );

    save.lastLead = data.lastLead === 1 && save.best[1] ? 1 : save.best[0] ? 0 : 1;
    save.clues = Array.isArray(data.clues)
      ? [...new Set(data.clues.filter((k) => Object.hasOwn(evidence, k)))]
      : [];
    for (const r of [...(Array.isArray(data.routes) ? data.routes : []), data.run]) {
      if (
        !r ||
        ![0, 1].includes(r.caseId) ||
        !Number.isInteger(r.stage) ||
        !cases[r.caseId].route[r.stage] ||
        !Object.hasOwn(directions, r.face) ||
        !Array.isArray(r.pins) ||
        !r.pins.every((p) => badges.some((b) => b.id === p)) ||
        ![r.x, r.y, r.xp, r.miss, r.seed, r.errors].every(
          (i) => Number.isSafeInteger(i) && i >= 0,
        )
      )
        continue;
      // Older saves allowed all four characters on either route.
      S = { ...r, hero: r.caseId };
      if (walkable(S.x, S.y) && new Set(r.pins).size === r.pins.length)
        save.routes[r.caseId] = save.run = S;
      S = null;
    }
    if (save.run) selected = choice = save.run.caseId;
  } catch {
    S = null;
    storageOK = false;
  }
}
function checkpoint() {
  if (S && S.stage < steps().length)
    save.routes[S.caseId] = save.run = { ...S, pins: S.pins.slice() };
  try {
    localStorage.setItem(saveKey, JSON.stringify({ ...save, quiet, pad }));
    storageOK = true;
  } catch {
    storageOK = false;
  }
}
