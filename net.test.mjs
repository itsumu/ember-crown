import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import { setTimeout as delay } from 'node:timers/promises';
import { WebSocket } from 'ws';
import { createRaidServer } from './server.mjs';
import { connect } from './net.mjs';

async function listen(t) {
  const server = createRaidServer().listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => server.close());
  return 'http://127.0.0.1:' + server.address().port;
}

async function until(check) {
  const start = Date.now();
  while (!check()) {
    if (Date.now() - start > 7000) assert.fail('Timed out waiting for ' + check.toString());
    await delay(15);
  }
}

function browser(t, url) {
  const old = { window: globalThis.window, location: globalThis.location, WebSocket: globalThis.WebSocket };
  const clients = [];
  globalThis.window = new EventTarget();
  globalThis.location = new URL(url);
  globalThis.WebSocket = class extends WebSocket {
    constructor(url) { super(url); browser.lastSocket = this; }
  };
  t.after(() => {
    clients.forEach(c => c.close());
    Object.assign(globalThis, old);
  });

  return (room = '') => {
    globalThis.location = new URL(url + (room ? '?room=' + room : ''));
    const view = { errors: [] };
    const client = connect({
      onState(game, meta) { Object.assign(view, { game, ...meta }); },
      onMessage(msg) { view.errors.push(msg); }
    });
    clients.push(client);
    return Object.assign(view, client);
  };
}

test('HTTP serves browser modules and Three but keeps server and test code private', async t => {
  const url = await listen(t);
  for (const path of ['/net.mjs?v=1', '/node_modules/three/build/three.module.js']) {
    const response = await fetch(url + path, { method: 'HEAD' });
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /javascript/);
  }
  for (const path of ['/server.mjs', '/net.test.mjs', '/package.json']) {
    assert.equal((await fetch(url + path)).status, 404);
  }
});

test('four browser clients share a live fight, transfer host, reconnect and hand slots to AI', async t => {
  const open = browser(t, await listen(t));
  const a = open();
  await until(() => a.online);
  assert.equal(a.game.players.filter(p => p.human).length, 1);
  assert.equal(a.slot, 0);
  assert.match(a.room, /^[A-Z2-9]{6}$/);
  assert.equal(new URL(a.invite).searchParams.get('room'), a.room);
  a.rename('玄火');
  a.role(2);
  await until(() => a.slot === 2 && a.game.players[2].name === '玄火');
  assert.equal(a.host, 2);
  const b = open(a.room.toLowerCase());
  await until(() => b.online && a.game.players[0].human);
  b.role(2);
  b.start();
  await until(() => b.errors.length === 2);
  assert.equal(b.slot, 0);
  assert.equal(b.game.phase, 'lobby');
  a.start();
  await until(() => b.game.phase === 'fight');
  const z = b.game.players[0].z;
  b.input({ x: 0, z: 1, keys: [0] });
  await until(() => a.game.players[0].z > z + .4);
  assert.ok(a.game.players[0].cd[0] > 0);
  window.dispatchEvent(new Event('blur'));
  await until(() => !a.game.players[0].moving);
  const stopped = a.game.players[0].z;
  await delay(120);
  assert.equal(a.game.players[0].z, stopped);
  const c = open(a.room);
  const d = open(a.room);
  await until(() => c.online && d.online && a.game.players.every(p => p.human));
  assert.equal(d.game.phase, 'fight');
  assert.equal(new Set([a.slot, b.slot, c.slot, d.slot]).size, 4);
  const full = open(a.room);
  await until(() => full.online === false);
  assert.match(full.errors[0], /房间已满/);
  c.close();
  await until(() => !b.game.players[c.slot].human);
  a.close();
  await until(() => b.host === b.slot);
  b.reset();
  await until(() => d.game.phase === 'lobby');
  const e = open(d.room);
  await until(() => e.online);
  const { room, slot } = e;
  const name = e.game.players[slot].name;
  browser.lastSocket.terminate();
  await until(() => e.connecting && !d.game.players[slot].human);
  await until(() => e.online && d.game.players[slot].human);
  assert.equal(e.slot, slot);
  assert.equal(e.room, room);
  assert.equal(e.game.players[slot].name, name);
});

test('offline fallback allows role selection and practice', async t => {
  const practice = browser(t, 'file:///index.html')();
  await until(() => practice.game);
  assert.equal(practice.online, false);
  practice.role(3);
  practice.start();
  await until(() => practice.game.phase === 'countdown');
  assert.equal(practice.slot, 3);
  assert.equal(practice.game.players.filter(p => p.human).length, 1);
  practice.reset();
  await until(() => practice.game.phase === 'lobby');
});

test('a guest joins mid-salvo and shares bomb identities, boss cast and the next practice round',async t=>{
  const open=browser(t,await listen(t))
  const a=open()
  await until(()=>a.online)
  a.start('rain')
  await until(()=>a.game.bombs.length===9)
  const b=open(a.room)
  await until(()=>b.online&&b.game.bombs.length===9)
  assert.deepEqual(a.game.bombs.map(z=>z.id),b.game.bombs.map(z=>z.id))
  assert.equal(b.game.drill,'rain')
  await until(()=>a.game.boss.cast?.key==='rush'&&b.game.boss.cast?.key==='rush')
  assert.equal(a.game.zones[0].yaw,b.game.zones[0].yaw)
  a.reset()
  await until(()=>b.game.phase==='lobby')
  assert.equal(b.game.bombs.length,0)
  assert.equal(b.game.drill,'')
  a.start('twins')
  await until(()=>b.game.adds.length===2)
  const second=b.game.adds[1].id
  b.focus(second)
  await until(()=>a.game.players[b.slot].focus===second)
  assert.equal(a.game.adds[1].id,second)
  b.close()
  await until(()=>!a.game.players[b.slot].human)
  assert.equal(a.game.players[b.slot].focus,0)
  assert.equal(a.game.phase,'fight')
})
