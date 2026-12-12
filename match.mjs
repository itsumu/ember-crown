import { Party } from './net.mjs';

export const MATCH_WAIT_SECONDS = 8;

// Map iteration is in creation order. A party with a single player waits
// indefinitely and is never replaced by a team of bots without their input.
export function findMatch(rooms) {
  for (const room of rooms.values()) {
    if (room.match && room.game.phase === 'lobby' && room.host !== -1 &&
        room.peers.includes(null)) return room;
  }
}

// Retain a briefly disconnected solo player's lobby for reconnects. Only
// reclaim it under capacity pressure, never a friend room or live fight.
export function reclaimEmptyMatch(rooms) {
  let oldest;
  for (const room of rooms.values()) {
    if (room.match && room.host === -1 && room.game.phase === 'lobby' &&
        (!oldest || room.empty < oldest.empty)) oldest = room;
  }
  return oldest ? rooms.delete(oldest.code) : false;
}

export class RaidRoom extends Party {
  constructor(code, match = false) {
    super();
    this.code = code;
    this.match = match;
    this.matchRemaining = null;
    this.startAt = null;
  }

  action(peer, action) {
    if (this.match && action?.type === 'start' && action.drill) {
      return '匹配队伍不开放机制演练';
    }
    return super.action(peer, action);
  }

  // Call after changes in connected peers and before ticking the simulation.
  // Role changes temporarily vacate a seat inside Party.action; those must
  // neither restart the clock nor look like a cancelled match.
  updateMatch(now) {
    if (!this.match) return;
    const count = this.peers.filter(Boolean).length;
    if (this.game.phase !== 'lobby' || count < 2) {
      this.startAt = null;
    } else {
      this.startAt ??= now + MATCH_WAIT_SECONDS * 1000;
      if (count === this.peers.length || now >= this.startAt) {
        super.action(this.peers[this.host], { type: 'start' });
        this.startAt = null;
        this.dirty = true;
      }
    }
    const seconds = this.startAt === null ? null : Math.ceil((this.startAt - now) / 1000);
    if (this.matchRemaining !== seconds) {
      this.matchRemaining = seconds;
      this.dirty = true;
    }
  }
}
