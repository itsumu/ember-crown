import { randomInt } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { realpath, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { networkInterfaces } from 'node:os';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocket, WebSocketServer } from 'ws';
import { findMatch, reclaimEmptyMatch, RaidRoom } from './match.mjs';

const root = fileURLToPath(new URL('./', import.meta.url));
const pages = new Set(['index.html', 'style.css', 'client.mjs', 'characters.mjs', 'world.mjs',
  'audio.mjs', 'icons.mjs', 'fx.mjs', 'sim.mjs', 'net.mjs']);
const mimes = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.avif': 'image/avif',
  '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.m4a': 'audio/mp4',
  '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.otf': 'font/otf', '.json': 'application/json'
};

async function serve(req, res) {
  const fail = code => res.writeHead(code).end();
  if (!['GET', 'HEAD'].includes(req.method)) return fail(405);
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).slice(1) || 'index.html';
    if (!pages.has(path) && !/^(assets|node_modules\/three\/(build|examples\/jsm))\//.test(path)) return fail(404);
    if (path.split(/[\\/]/).some(s => s.startsWith('.'))) return fail(404);
    const file = await realpath(resolve(root, path));
    const type = mimes[extname(file)];
    if (!type || file !== root + path.split('/').join(sep)) return fail(404);
    const info = await stat(file);
    if (!info.isFile()) return fail(404);
    res.writeHead(200, {
      'content-type': type, 'content-length': info.size, 'x-content-type-options': 'nosniff',
      'cache-control': path.startsWith('node_modules/') ? 'public, max-age=86400' : 'no-cache'
    });
    if (req.method === 'HEAD') return res.end();
    createReadStream(file).on('error', () => res.destroy()).pipe(res);
  } catch { fail(404); }
}

// Offer LAN links for a local host. Remote visitors keep their own public origin.
function localIP() {
  for (const iface of Object.values(networkInterfaces()).flat()) {
    if (!iface.internal && iface.family === 'IPv4' && /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(iface.address)) {
      return iface.address;
    }
  }
}

function inviteOrigin(req, ip) {
  if (!ip || !['127.0.0.1', '::ffff:127.0.0.1', '::1'].includes(req.socket.remoteAddress)) return '';
  if (!/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(req.headers.host)) return '';
  return 'http://' + ip + ':' + req.socket.localPort;
}

function roomCode(rooms) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code;
  do { code = Array.from({ length: 6 }, () => chars[randomInt(chars.length)]).join(''); }
  while (rooms.has(code));
  return code;
}

const send = (ws, data) => {
  if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(data));
};

export function createRaidServer() {
  const server = createServer(serve);
  const sockets = new WebSocketServer({ noServer: true, maxPayload: 2048 });
  const rooms = new Map();
  const ip = localIP();

  server.on('upgrade', (req, socket, head) => {
    const origin = req.headers.origin;
    if (req.url !== '/ws' || !req.headers.host || (origin &&
      origin !== 'http://' + req.headers.host && origin !== 'https://' + req.headers.host)) {
      return socket.destroy();
    }
    sockets.handleUpgrade(req, socket, head, ws => sockets.emit('connection', ws, req));
  });

  sockets.on('connection', (ws, req) => {
    const peer = { ws, lan: inviteOrigin(req, ip) };
    let room, count = 0, since = performance.now();
    const handshake = setTimeout(() => ws.terminate(), 5000);
    const reject = message => {
      send(ws, { type: 'rejected', message });
      ws.close(1008);
    };
    ws.alive = true;
    ws.on('error', () => ws.terminate());
    ws.on('pong', () => { ws.alive = true; });
    ws.on('close', () => {
      clearTimeout(handshake);
      if (!room) return;
      room.leave(peer);
      room.updateMatch(performance.now());
      room.dirty = true;
      if (room.host === -1) room.empty = performance.now();
    });
    ws.on('message', (data, binary) => {
      if (ws.readyState !== WebSocket.OPEN) return;
      const now = performance.now();
      if (now - since >= 1000) { count = 0; since = now; }
      if (binary || ++count > 360) return ws.close(1008);
      let action;
      try { action = JSON.parse(data); } catch { return ws.close(1007); }
      if (!room) {
        clearTimeout(handshake);
        if (action?.type !== 'join' || typeof action.room !== 'string' ||
          typeof action.id !== 'string' || !/^[0-9a-f]{32}$/.test(action.id)) return reject('连接参数无效');
        if (!action.room) {
          const match = action.match === true;
          if (match) room = findMatch(rooms);
          if (!room) {
            if (rooms.size >= 256 && !reclaimEmptyMatch(rooms)) return reject('服务器繁忙');
            room = new RaidRoom(roomCode(rooms), match);
            rooms.set(room.code, room);
          }
        } else {
          const found = rooms.get(action.room);
          if (!found || (action.match === true && !found.match)) return reject('房间不存在或已过期');
          room = found;
        }
        peer.id = action.id;
        const old = room.peers.find(p => p?.id === peer.id);
        if (old) {
          // The previous connection may be half-open after a network switch.
          room.assign(peer, old.slot, room.game.players[old.slot].name);
          old.ws.terminate();
        } else if (!room.join(peer, action.slot, action.name)) {
          room = undefined;
          return reject('房间已满');
        }
        room.updateMatch(now);
        room.dirty = true;
        return;
      }
      const message = room.action(peer, action);
      if (message) send(ws, { type: 'message', message });
      else if (action?.type !== 'input') room.dirty = true;
    });
  });

  const heartbeat = setInterval(() => {
    for (const ws of sockets.clients) {
      if (!ws.alive) ws.terminate();
      else if (ws.readyState === WebSocket.OPEN) { ws.alive = false; ws.ping(); }
    }
  }, 5000);

  const ticks = setInterval(() => {
    const now = performance.now();
    for (const room of rooms.values()) {
      if (room.host === -1) {
        if (now - room.empty > 120000) rooms.delete(room.code);
        continue;
      }
      room.updateMatch(now);
      const live = room.game.phase === 'countdown' || room.game.phase === 'fight';
      if (!live && !room.dirty && now - room.lastSent < 1000) continue;
      room.tick();
      room.dirty = false;
      room.lastSent = now;
      for (const peer of room.peers) {
        if (!peer || peer.ws.readyState !== WebSocket.OPEN || peer.ws.bufferedAmount > 65536) continue;
        send(peer.ws, { type: 'state', room: room.code, game: room.game,
          match: room.match, matchRemaining: room.matchRemaining,
          host: room.host, slot: peer.slot, lan: peer.lan });
      }
    }
  }, 1000 / 30);

  server.on('close', () => {
    clearInterval(heartbeat);
    clearInterval(ticks);
    sockets.close();
  });
  return server;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const server = createRaidServer();
  server.listen(Number(process.env.PORT || 4183), '0.0.0.0', () => {
    const port = server.address().port;
    console.log('烬冠之巅   http://localhost:' + port);
    const ip = localIP();
    if (ip) console.log('局域网     http://' + ip + ':' + port);
  });
}
