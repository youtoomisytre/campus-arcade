// Shared leaderboard client (CONTRACT.md 7.3 / 7.6). Does nothing at all while window.ARCADE_API is empty.
// The outbox lives in the hub's one key `arcade:v1` as state.outbox = [{ msg, t }] (max 200, oldest dropped).
// Nothing here ever throws into the page: every public function resolves.
import { load, save, validNick, OUTBOX_MAX } from './points.js';

const TIMEOUT_MS = 8000;
const BATCH = 20;
const MAX_BATCHES = 10;       // per flush
const BACKOFF_MIN = 60000;    // after a 429
const BACKOFF_MAX = 600000;

const base = () => {
  try {
    const a = typeof window !== 'undefined' ? window.ARCADE_API : '';
    return typeof a === 'string' ? a.trim().replace(/\/+$/, '') : '';
  } catch { return ''; }
};

export const enabled = () => base() !== '';

// POST JSON with a timeout. Resolves { status, data }; status 0 = network error or timeout.
async function post(path, body) {
  const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), TIMEOUT_MS) : 0;
  try {
    const r = await fetch(base() + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      keepalive: true,
      cache: 'no-store',
      credentials: 'omit',
      signal: ctrl ? ctrl.signal : undefined,
    });
    let data = null;
    try { data = await r.json(); } catch { data = null; }
    return { status: r.status, data };
  } catch {
    return { status: 0, data: null };
  } finally {
    clearTimeout(timer);
  }
}

// Only the fields of a result event (section 7.3).
function eventOf(msg, t) {
  const e = { game: msg.game, mode: msg.mode };
  for (const k of ['level', 'won', 'stars', 'score']) if (msg[k] !== undefined) e[k] = msg[k];
  e.t = t;
  return e;
}

/** Adds a result message to the outbox. Returns true when queued. No-op without a server. */
export function queue(msg, t = Date.now()) {
  try {
    if (!enabled() || !msg || typeof msg !== 'object' || typeof msg.game !== 'string') return false;
    if (msg.mode !== 'level' && msg.mode !== 'endless') return false; // 'free' never gives points
    const s = load();
    const e = eventOf(msg, Number.isFinite(t) ? t : Date.now());
    const { t: _t, ...m } = e;
    s.outbox = (Array.isArray(s.outbox) ? s.outbox : []).concat([{ msg: m, t: e.t }]).slice(-OUTBOX_MAX);
    save(s);
    return true;
  } catch { return false; }
}

let running = null;
let backoffUntil = 0;
let backoffMs = BACKOFF_MIN;

const keyOf = (o) => `${o.t}|${JSON.stringify(o.msg)}`;

// Removes the sent entries (by content, once each) from the stored outbox; adopts the server's nick.
function settle(sent, serverNick) {
  const s = load();
  const left = new Map();
  for (const o of sent) left.set(keyOf(o), (left.get(keyOf(o)) || 0) + 1);
  s.outbox = (Array.isArray(s.outbox) ? s.outbox : []).filter((o) => {
    const k = keyOf(o), n = left.get(k) || 0;
    if (n > 0) { left.set(k, n - 1); return false; }
    return true;
  });
  if (typeof serverNick === 'string' && validNick(serverNick) && serverNick !== s.nick) s.nick = serverNick;
  save(s);
  return s;
}

async function doFlush() {
  let sentTotal = 0, totals = null;
  for (let i = 0; i < MAX_BATCHES; i++) {
    if (Date.now() < backoffUntil) return { ok: false, error: 'slow', sent: sentTotal, totals };
    const s = load();
    const box = Array.isArray(s.outbox) ? s.outbox : [];
    if (!box.length) break;
    const batch = box.slice(0, BATCH);
    const { status, data } = await post('/v1/results', {
      id: s.id, nick: s.nick, events: batch.map((o) => ({ ...o.msg, t: o.t })),
    });
    if (status === 200) {
      settle(batch, data && data.nick);
      backoffMs = BACKOFF_MIN;
      sentTotal += batch.length;
      if (data && data.totals) totals = data.totals;
      continue;
    }
    if (status === 400) { settle(batch); continue; } // the server will never take these: drop them
    if (status === 429) {
      backoffUntil = Date.now() + backoffMs;
      backoffMs = Math.min(BACKOFF_MAX, backoffMs * 2);
      return { ok: false, error: 'slow', sent: sentTotal, totals };
    }
    return { ok: false, error: status ? 'server' : 'net', sent: sentTotal, totals }; // keep for later
  }
  return { ok: true, sent: sentTotal, totals };
}

/** Sends the outbox (20 per request). Only one flush runs at a time; never rejects. */
export function flush() {
  if (!enabled()) return Promise.resolve({ ok: true, sent: 0, off: true });
  if (running) return running;
  running = doFlush()
    .catch(() => ({ ok: false, error: 'net', sent: 0 }))
    .finally(() => { running = null; });
  return running;
}

/**
 * Tells the server the new nickname. Resolves { ok: true, nick } (the server's name: a blocked name comes back
 * as an Ersti- default), { ok: false, error: 'nick' } for an invalid name, { ok: false, error: 'unknown' } when the
 * server does not know the player yet (404/400), or { ok: false, error: 'net'|'slow'|'server' }.
 * Without a server: { ok: true, nick, off: true }. Does not save anything locally.
 */
export async function pushNick(nick) {
  try {
    if (!enabled()) return { ok: true, nick, off: true };
    const { status, data } = await post('/v1/nick', { id: load().id, nick });
    if (status === 200 && data && data.ok && typeof data.nick === 'string') return { ok: true, nick: data.nick };
    if (status === 400 && data && data.error === 'nick') return { ok: false, error: 'nick' };
    // The server only knows a player after the first result: the name travels with the next results.
    if (status === 404 || status === 400) return { ok: false, error: 'unknown' };
    return { ok: false, error: status === 429 ? 'slow' : status ? 'server' : 'net' };
  } catch { return { ok: false, error: 'net' }; }
}

const int = (x) => (typeof x === 'number' && Number.isFinite(x) ? Math.round(x) : 0);

/**
 * The server's board. Resolves { ok: true, period, rows: [{ rank, nick, pts, me }] (max 50), total, me: { rank, pts } | null }
 * or { ok: false } on any failure.
 */
export async function fetchBoard(period) {
  try {
    if (!enabled()) return { ok: false, off: true };
    const p = ['day', 'week', 'month'].includes(period) ? period : 'week';
    const { status, data } = await post('/v1/board', { period: p, id: load().id });
    if (status !== 200 || !data || !data.ok || !Array.isArray(data.rows)) return { ok: false };
    const rows = data.rows.slice(0, 50).filter((r) => r && typeof r === 'object').map((r) => ({
      rank: int(r.rank), nick: typeof r.nick === 'string' ? r.nick : '?', pts: int(r.pts), me: r.me === true,
    }));
    const me = data.me && typeof data.me === 'object' && int(data.me.rank) > 0
      ? { rank: int(data.me.rank), pts: int(data.me.pts) } : null;
    return { ok: true, period: p, rows, total: Math.max(int(data.total), rows.length), me };
  } catch { return { ok: false }; }
}

/**
 * "I am here" (section 7.7). Resolves { ok: true, online, games: { [id]: n } } or { ok: false } on any failure or
 * without a server. `online` counts this player too, so it is at least 1.
 */
export async function ping(game = null) {
  try {
    if (!enabled()) return { ok: false, off: true };
    const { status, data } = await post('/v1/ping', game ? { id: load().id, game } : { id: load().id });
    if (status !== 200 || !data || data.ok !== true || int(data.online) < 1) return { ok: false };
    const games = {};
    if (data.games && typeof data.games === 'object') {
      for (const [g, n] of Object.entries(data.games)) if (int(n) > 0) games[g] = int(n);
    }
    return { ok: true, online: int(data.online), games };
  } catch { return { ok: false }; }
}

// Try again when the device comes back online.
try { if (typeof addEventListener === 'function') addEventListener('online', () => { flush(); }); } catch { /* ignore */ }
