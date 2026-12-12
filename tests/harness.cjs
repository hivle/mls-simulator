// Run with node tests/game.cjs from a checkout. No npm install or server required.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map((match) => match[1]);
const source = scripts
  .map((file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8'))
  .join('\n');
const noop = () => {};
const makeCanvas = () => ({
  style: {},
  focus: noop,
  getContext: () =>
    new Proxy(
      {
        measureText: (s) => ({ width: s.length * 5.6 }),
        createRadialGradient: () => ({ addColorStop: noop }),
      },
      { get: (a, k) => a[k] ?? noop },
    ),
});

function load(width, height, storage = {}) {
  const events = {},
    status = {},
    canvas = makeCanvas();
  const on = (name, fn) => {
    events[name] = fn;
  };
  let frame,
    now = 1;
  Object.assign(canvas, {
    clientWidth: width,
    clientHeight: height,
    addEventListener: on,
    getBoundingClientRect: () => ({ left: 0, top: 0, width, height }),
  });
  const sandbox = {
    document: {
      getElementById: (id) => (id === 'game' ? canvas : status),
      createElement: makeCanvas,
      addEventListener: on,
    },
    localStorage: {
      getItem: (k) => storage[k],
      setItem: (k, v) => {
        storage[k] = v;
      },
    },
    addEventListener: on,
    matchMedia: () => ({ matches: false }),
    requestAnimationFrame: (fn) => {
      frame = fn;
    },
  };
  sandbox.window = sandbox;
  const context = vm.createContext(sandbox);
  const run = (src) => vm.runInContext(src, context, { filename: 'game.js' });
  run(source);
  function tick(ms = 560) {
    frame((now += ms));
  }
  function key(code) {
    const e = { code, preventDefault: noop };
    events.keydown(e);
    events.keyup(e);
  }
  function tap(x, y) {
    const e = {
      isPrimary: true,
      pointerId: 1,
      button: 0,
      preventDefault: noop,
      clientX: (x * width) / run('W'),
      clientY: (y * height) / run('H'),
    };
    events.pointerdown(e);
    events.pointerup(e);
  }
  function press(name) {
    const all = run('buttons');
    const b = all.find((o) => o.id === name);
    assert.ok(
      b,
      'Missing ' + name + ' in ' + run('view') + ' among ' + all.map((o) => o.id).join(', '),
    );
    assert.ok(
      b.x >= 0 && b.y >= 0 && b.x + b.w <= run('W') + 1 && b.y + b.h <= run('H') + 1,
      'Off screen ' + name,
    );
    tap(b.x + b.w / 2, b.y + b.h / 2);
  }
  function arrive() {
    for (let i = 0; i < 120 && run('!!(destination||motion)'); i++) tick();
    assert.ok(!run('destination||motion'), 'Did not arrive');
  }
  return { run, tick, key, tap, press, arrive };
}
module.exports = { load };
