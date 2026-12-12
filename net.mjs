import { createGame, resetGame, startGame, step, selectFocus, DRILLS } from './sim.mjs';

// A hosted single-file build has no WebSocket server, even on HTTPS.
export const standalone = typeof __CROWN_STANDALONE__ !== 'undefined' && __CROWN_STANDALONE__;

const names = ['逐风', '云川', '星野', '青岚', '鸣沙', '流火', '云雀', '霁月', '长明', '朝露'];
const idle = () => ({ x: 0, z: 0, keys: [] });
const cleanName = name => typeof name === 'string'
  ? [...name.replace(/[^\p{L}\p{M}\p{N} _·-]/gu, '').trim()].slice(0, 8).join('') : '';

function inputState(action) {
  const x = Number.isFinite(action.x) ? action.x : 0;
  const z = Number.isFinite(action.z) ? action.z : 0;
  const scale = Math.max(1, Math.hypot(x, z));
  const keys = Array.isArray(action.keys)
    ? [...new Set(action.keys.filter(i => Number.isInteger(i) && i >= 0 && i <= 4))] : [];
  return { x: x / scale, z: z / scale, keys };
}

// The server and offline mode share the same authority and game rules.
// Each peer owns exactly one slot. HP and cooldowns belong to that slot.
export class Party {
  game = createGame();
  bots = this.game.players.map(p => p.name);
  peers = this.bots.map(() => null);
  host = -1;

  join(peer, preferred, name) {
    const slot = Number.isInteger(preferred) && this.peers[preferred] === null ? preferred : this.peers.indexOf(null);
    if (slot < 0) return false;
    const taken = s => this.bots.includes(s) || this.game.players.some(p => p.name === s);
    const options = names.filter(s => !taken(s));
    const requested = cleanName(name);
    name = requested && !taken(requested) ? requested : options[Math.floor(Math.random() * options.length)];
    this.assign(peer, slot, name);
    if (this.host === -1) this.host = slot;
    return true;
  }

  assign(peer, slot, name) {
    this.peers[slot] = peer;
    peer.slot = slot;
    peer.held = idle();
    peer.pressed = new Set();
    Object.assign(this.game.players[slot], { human: true, name, focus:0 });
  }

  leave(peer) {
    const { slot } = peer;
    if (this.peers[slot] !== peer) return;
    this.peers[slot] = null;
    Object.assign(this.game.players[slot], { human: false, name: this.bots[slot], focus:0, goal:null });
    if (this.host === slot) this.host = this.peers.findIndex(Boolean);
  }

  action(peer, action) {
    const { slot } = peer;
    if (this.peers[slot] !== peer || !action) return;
    const player = this.game.players[slot];
    switch (action.type) {
      case 'focus':
        selectFocus(this.game,player,action.id);
        return;
      case 'input':
        peer.held = action.clear ? idle() : inputState(action);
        if (action.clear) peer.pressed.clear();
        peer.lastInput = performance.now();
        // A press and release may arrive in the same simulation tick.
        peer.held.keys.forEach(key => peer.pressed.add(key));
        return;
      case 'role':
        if (this.game.phase !== 'lobby') return '战斗开始后无法切换职业';
        if (!Number.isInteger(action.slot) || slot === action.slot) return;
        if (this.peers[action.slot] !== null) return '该职业已被其他玩家选择';
        const isHost = this.host === slot;
        const name = player.name;
        this.leave(peer);
        this.assign(peer, action.slot, name);
        if (isHost) this.host = peer.slot;
        return;
      case 'rename':
        if (this.game.phase !== 'lobby') return '请在准备阶段改名';
        const next = cleanName(action.name);
        if (!next) return '请输入有效的角色名';
        if (this.bots.includes(next) || this.game.players.some(p => p !== player && p.name === next)) return '队伍中已有同名角色';
        player.name = next;
        return;
      case 'start':
      case 'reset':
        if (this.host !== slot) return '只有房主可以执行该操作';
        if (action.type==='start' && action.drill && (typeof action.drill!=='string'||!Object.prototype.hasOwnProperty.call(DRILLS,action.drill)))return '演练项目不存在';
        if (action.type === 'start' && ['countdown', 'fight'].includes(this.game.phase)) return;
        if (action.type === 'reset' || ['won', 'lost'].includes(this.game.phase)) resetGame(this.game);
        if (action.type === 'start' && this.game.phase === 'lobby') startGame(this.game,action.drill);
        for (const p of this.peers) if (p) { p.held = idle(); p.pressed.clear(); }
        return;
    }
  }

  tick() {
    const now = performance.now();
    const inputs = this.peers.map(p => {
      if (!p) return idle();
      if (now - p.lastInput > 1000) p.held = idle();
      if (!p.pressed.size) return p.held;
      const keys = [...new Set([...p.held.keys, ...p.pressed])];
      p.pressed.clear();
      return { ...p.held, keys };
    });
    step(this.game, inputs, 1 / 30);
  }
}

export function connect({ onState, onMessage = () => {}, onFailure, mode = 'friends', room }) {
  const code = (room ?? new URLSearchParams(location.search).get('room') ?? '').trim().toUpperCase();
  // Use one random identity per page so that duplicated tabs join independently.
  const id = mode === 'offline' ? '' : [...crypto.getRandomValues(new Uint8Array(16))].map(n => n.toString(16).padStart(2, '0')).join('');
  let socket, timeout, retry, timer, local, last, meta;
  let closed = false, attempts = 0, ready = false;
  let held = idle(), sentAt = 0;
  const solo = {};
  const state = (game, data) => {
    last = game;
    meta = data;
    onState(game, data);
  };

  function fallback(reason) {
    if (closed || local) return;
    clearTimeout(timeout);
    clearTimeout(retry);
    // If a player explicitly chose a network game, never silently put them
    // in a solo room. The caller can present retry and offline actions.
    if (reason && onFailure) {
      close();
      onFailure(reason);
      return;
    }
    local = new Party();
    local.join(solo, 0);
    socket?.close();
    const publish = () => state(JSON.parse(JSON.stringify(local.game)), {
      slot: solo.slot, host: local.host, room: '', invite: '', online: false, connecting: false
    });
    publish();
    if (closed) return;
    timer = setInterval(() => {
      local.action(solo, { type: 'input', ...held });
      local.tick();
      publish();
    }, 1000 / 30);
    if (reason) onMessage(reason + '，已进入单人模式');
  }

  function dial() {
    if (closed || local) return;
    const url = new URL('/ws', location.href);
    url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
    try { socket = new WebSocket(url); }
    catch { fallback('无法连接联机服务'); return; }
    timeout = setTimeout(() => {
      if (!meta) fallback('连接超时，请检查联机服务');
      else socket.close();
    }, 5000);
    socket.onopen = () => {
      if (!closed && !local) socket.send(JSON.stringify({
        type: 'join', room: meta?.room || code, match: mode === 'match',
        id, slot: meta?.slot, name: last?.players[meta.slot].name
      }));
    };
    socket.onmessage = e => {
      if (closed || local) return;
      let msg;
      try { msg = JSON.parse(e.data); } catch { return; }
      if (msg?.type === 'rejected') return fallback(msg.message);
      if (msg?.type === 'message') return onMessage(msg.message);
      if (msg?.type !== 'state') return;
      if (!msg.game?.bombs) return fallback('联机版本过旧，请打开新版地址');
      if (mode === 'match' && msg.match !== true) return fallback('此服务器不支持匹配，请使用新版联机包');
      if (!ready) {
        clearTimeout(timeout);
        ready = true;
        attempts = 0;
        send({ type: 'input', ...held });
      }
      state(msg.game, {
        slot: msg.slot, host: msg.host, room: msg.room,
        invite: new URL('/?room=' + msg.room, msg.lan || location.href).href,
        online: true, connecting: false, match: msg.match === true,
        matchRemaining: msg.matchRemaining ?? null
      });
    };
    socket.onclose = () => {
      clearTimeout(timeout);
      if (closed || local) return;
      if (!meta) return fallback('无法连接联机服务');
      if (ready) {
        ready = false;
        state(last, { ...meta, online: false, connecting: true });
        onMessage('连接中断，正在重新连接…');
      }
      retry = setTimeout(dial, Math.min(5000, 400 * 2 ** attempts++));
    };
  }

  function send(action) {
    if (closed || (!ready && !local)) return;
    if (local) {
      const error = local.action(solo, action);
      if (error) onMessage(error);
    } else if (ready && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify(action));
    }
  }

  function input(next) {
    if (window.document?.hidden) return;
    const now = performance.now();
    const sameKeys = held.keys.join() === next.keys.join();
    if (sameKeys && now - sentAt < 240 && held.x === next.x && held.z === next.z) return;
    held = { ...next, keys: [...next.keys] };
    sentAt = now;
    send({ type: 'input', ...held });
  }
  const blur = () => {
    held = idle();
    send({ type: 'input', clear: true });
  };
  const visibility = () => { if (window.document.hidden) blur(); };
  window.addEventListener('blur', blur);
  window.document?.addEventListener('visibilitychange', visibility);
  function close() {
    if (closed) return;
    closed = true;
    window.removeEventListener('blur', blur);
    window.document?.removeEventListener('visibilitychange', visibility);
    socket?.close();
    clearInterval(timer);
    clearTimeout(timeout);
    clearTimeout(retry);
  }
  queueMicrotask(() => {
    if (mode === 'offline') fallback();
    else if (standalone || location.protocol === 'file:') fallback(onFailure ? '请从联机服务器打开游戏' : undefined);
    else dial();
  });
  return {
    input,
    start: (drill='') => send({type:'start',drill}),
    focus: id => send({type:'focus',id}),
    reset: () => send({ type: 'reset' }),
    role: slot => send({ type: 'role', slot }),
    rename: name => send({ type: 'rename', name }),
    close
  };
}
