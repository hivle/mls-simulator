'use strict';
const saveKey = 'mls-quest-shifts-v1';
let storageOK = true,
  save = { best: [null, null], run: null };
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
    const r = data.run;
    if (
      !r ||
      ![0, 1].includes(r.caseId) ||
      ![0, 1, 2, 3].includes(r.hero) ||
      !Number.isInteger(r.stage) ||
      !cases[r.caseId].route[r.stage] ||
      !Object.hasOwn(directions, r.face) ||
      !Array.isArray(r.pins) ||
      !r.pins.every((p) => badges.some((b) => b.id === p)) ||
      ![r.x, r.y, r.xp, r.miss, r.seed, r.errors].every((i) => Number.isSafeInteger(i) && i >= 0)
    )
      return;
    S = r;
    if (walkable(S.x, S.y) && new Set(S.pins).size === S.pins.length) save.run = r;
    S = null;
  } catch {
    S = null;
    storageOK = false;
  }
}
function checkpoint() {
  if (S && S.stage < steps().length) save.run = { ...S, pins: S.pins.slice() };
  try {
    localStorage.setItem(saveKey, JSON.stringify({ ...save, quiet, pad }));
    storageOK = true;
  } catch {
    storageOK = false;
  }
}
