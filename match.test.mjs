import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import { setTimeout as delay } from 'node:timers/promises';
import { WebSocket } from 'ws';
import { createRaidServer } from './server.mjs';
import { findMatch, reclaimEmptyMatch, RaidRoom } from './match.mjs';
import { connect } from './net.mjs';

test('only ready public lobbies match, oldest first', () => {
  const rooms = new Map();
  function create(code, match = true) {
    const room = new RaidRoom(code, match);
    rooms.set(code, room);
    return room;
  }
  const friends = create('friends', false);
  friends.join({});
  const vacant = create('vacant');
  const first = create('first');
  const second = create('second');
  assert.equal(findMatch(rooms), undefined);
  first.join({});
  second.join({});
  assert.equal(findMatch(rooms), first);
  first.action(first.peers[first.host], { type: 'start' });
  assert.equal(findMatch(rooms), second);
  for (let i = 0; i < 3; i++) second.join({});
  assert.equal(findMatch(rooms), undefined);
  assert.equal(vacant.host, -1);
});

test('the second human starts the clock, role changes and later arrivals do not restart it', () => {
  const room = new RaidRoom('timing', true);
  const host = {}, guest = {}, third = {};
  room.join(host);
  room.updateMatch(0);
  room.updateMatch(100000);
  assert.equal(room.game.phase, 'lobby');
  assert.equal(room.matchRemaining, null);
  room.join(guest);
  room.updateMatch(100000);
  assert.equal(room.matchRemaining, 8);
  room.action(host, { type: 'role', slot: 2 });
  room.updateMatch(102000);
  assert.equal(room.host, 2);
  assert.equal(room.matchRemaining, 6);
  room.join(third);
  room.updateMatch(103000);
  assert.equal(room.matchRemaining, 5);
  room.leave(host);
  room.updateMatch(107999);
  assert.equal(room.matchRemaining, 1);
  assert.equal(room.game.phase, 'lobby');
  room.dirty = false;
  room.updateMatch(108000);
  assert.equal(room.dirty, true);
  assert.equal(room.game.phase, 'countdown');
  assert.equal(room.matchRemaining, null);
  assert.equal(room.game.players.filter(p => p.human).length, 2);
  assert.equal(room.host, third.slot);
});

test('dropping to one cancels automatic start, and the next join gets a new clock', () => {
  const room = new RaidRoom('cancel', true);
  const host = {}, guest = {};
  room.join(host);
  room.join(guest);
  room.updateMatch(10);
  room.leave(guest);
  room.updateMatch(8009);
  assert.equal(room.matchRemaining, null);
  room.updateMatch(12000);
  assert.equal(room.game.phase, 'lobby');
  room.join(guest);
  room.updateMatch(12010);
  assert.equal(room.matchRemaining, 8);
  room.updateMatch(20009);
  assert.equal(room.game.phase, 'lobby');
  room.updateMatch(20010);
  assert.equal(room.game.phase, 'countdown');
});

test('rapid cancellations reclaim only vacant match lobbies, oldest disconnect first', () => {
  const rooms = new Map();
  const add = (id, match = true) => {
    const room = new RaidRoom(String(id), match);
    rooms.set(room.code, room);
    room.join({});
    return room;
  };
  const cancel = (room, now) => {
    room.leave(room.peers[room.host]);
    room.empty = now;
  };
  const privateRoom = add('friends', false);
  cancel(privateRoom, 1);
  const fight = add('fight');
  fight.action(fight.peers[fight.host], {type:'start'});
  cancel(fight, 2);
  const active = add('active');
  assert.equal(reclaimEmptyMatch(rooms), false);
  cancel(add('newer'), 4);
  cancel(add('older'), 3);
  assert.equal(reclaimEmptyMatch(rooms), true);
  assert.ok(rooms.has('newer') && !rooms.has('older'));
  for (let i = 0; i < 300; i++) {
    if (rooms.size >= 256) assert.ok(reclaimEmptyMatch(rooms));
    cancel(add(i), 5 + i);
  }
  assert.equal(rooms.size, 256);
  assert.ok(rooms.has('friends') && rooms.has('fight') && rooms.has('299'));
  assert.equal(findMatch(rooms), active);
});

async function until(check) {
  const deadline = Date.now() + 5000;
  while (!check()) {
    if (Date.now() > deadline) assert.fail('Timed out waiting for ' + check);
    await delay(10);
  }
}

async function setup(t) {
  const server = createRaidServer().listen(0, '127.0.0.1');
  await once(server, 'listening');
  const sockets = [];
  t.after(() => {
    for (const ws of sockets) ws.terminate();
    server.close();
  });
  return async (match, room = '', id = String(sockets.length + 1).padStart(32, '0'), rejected = false) => {
    const ws = new WebSocket('ws://127.0.0.1:' + server.address().port + '/ws');
    sockets.push(ws);
    const view = { id, ws, send: data => ws.send(JSON.stringify(data)) };
    ws.on('message', raw => {
      const msg = JSON.parse(raw);
      if (msg.type === 'state') Object.assign(view, msg);
      else view.message = msg.message;
    });
    await once(ws, 'open');
    view.send({ type: 'join', match, room, id });
    await until(() => view.game || view.message);
    if (rejected) assert.ok(!view.game && view.message);
    else assert.ok(view.game, view.message);
    return view;
  };
}

test('WebSocket matchmaking separates private rooms, supports cancellation and host handoff', async t => {
  const open = await setup(t);
  const friends = await open();
  const host = await open(true);
  const guest = await open(true);
  assert.equal(friends.match, false);
  assert.notEqual(host.room, friends.room);
  const mixed = await open(true, friends.room, undefined, true);
  assert.match(mixed.message, /房间不存在/);
  assert.equal(host.match, true);
  assert.equal(host.room, guest.room);
  assert.ok(guest.matchRemaining > 0 && guest.matchRemaining <= 8);
  guest.send({ type: 'start' });
  await until(() => guest.message);
  assert.match(guest.message, /房主/);
  host.send({ type: 'start', drill: 'rain' });
  await until(() => host.message);
  assert.match(host.message, /演练/);
  host.ws.close();
  await until(() => guest.host === guest.slot && guest.matchRemaining === null);
  assert.equal(guest.game.phase, 'lobby');
  assert.equal(guest.game.players[host.slot].human, false);
  guest.send({ type: 'start' });
  await until(() => guest.game.phase === 'countdown');
  const next = await open(true);
  assert.notEqual(next.room, guest.room);
  assert.equal(next.matchRemaining, null);
  assert.equal(next.game.players.filter(p => p.human).length, 1);
  assert.equal(friends.game.phase, 'lobby');
});

test('a disconnected lone player can reconnect to an empty matching lobby by code', async t => {
  const open = await setup(t);
  const solo = await open(true);
  solo.ws.close();
  await once(solo.ws, 'close');
  const next = await open(true);
  assert.notEqual(next.room, solo.room);
  const restored = await open(true, solo.room, solo.id);
  assert.equal(restored.match, true);
  assert.equal(restored.room, solo.room);
  assert.equal(restored.matchRemaining, null);
  assert.equal(restored.slot, restored.host);
});

test('a fourth player starts immediately and a reconnect replaces exactly one seat', async t => {
  const open = await setup(t);
  const a = await open(true);
  const b = await open(true);
  const c = await open(true);
  const d = await open(true);
  await until(() => [a,b,c,d].every(v => v.game.phase === 'countdown'));
  assert.equal(new Set([a,b,c,d].map(v => v.room)).size, 1);
  assert.equal(new Set([a,b,c,d].map(v => v.slot)).size, 4);
  assert.equal(d.matchRemaining, null);
  const replaced = await open(false, a.room, a.id);
  assert.equal(replaced.match, true);
  assert.equal(replaced.slot, a.slot);
  assert.equal(replaced.host, a.slot);
  assert.ok(replaced.game.players.every(p => p.human));
  const waiting = await open(true);
  assert.notEqual(waiting.room, replaced.room);
  assert.equal(waiting.game.phase, 'lobby');
});

test('the browser transport opts in, separates offline play, cancels cleanly and rejoins the same queue', async t => {
  const server = createRaidServer().listen(0, '127.0.0.1');
  await once(server, 'listening');
  const old = { window: globalThis.window, location: globalThis.location, WebSocket: globalThis.WebSocket };
  const clients = [], sockets = [];
  globalThis.window = new EventTarget();
  globalThis.location = new URL('http://127.0.0.1:' + server.address().port);
  globalThis.WebSocket = class extends WebSocket {
    constructor(url) { super(url); sockets.push(this); }
  };
  t.after(() => {
    for (const client of clients) client.close();
    server.close();
    Object.assign(globalThis, old);
  });
  const open = (mode, room = '') => {
    const view = {};
    const client = connect({
      mode, room,
      onState(game, meta) { Object.assign(view, { game, ...meta }); },
      onFailure(message) { view.error = message; }
    });
    clients.push(client);
    return Object.assign(view, client);
  };
  const solo = open('offline');
  open('match').close();
  await until(() => solo.game);
  assert.equal(solo.online, false);
  assert.equal(sockets.length, 0);
  solo.close();
  const friends = open('friends');
  await until(() => friends.online);
  assert.equal(friends.match, false);
  const invalid = open('match', friends.room);
  await until(() => invalid.error);
  assert.equal(invalid.game, undefined);
  const a = open('match');
  await until(() => a.online);
  assert.equal(a.match, true);
  assert.notEqual(a.room, friends.room);
  const b = open('match');
  await until(() => b.online && a.matchRemaining > 0);
  const { room, slot } = b;
  assert.equal(room, a.room);
  sockets.at(-1).terminate();
  await until(() => b.connecting && a.matchRemaining === null);
  await until(() => b.online && a.matchRemaining > 0);
  assert.equal(b.room, room);
  assert.equal(b.slot, slot);
  assert.equal(b.match, true);
  b.close();
  await until(() => a.matchRemaining === null);
  assert.equal(a.game.phase, 'lobby');
  assert.equal(a.game.players[slot].human, false);
});
