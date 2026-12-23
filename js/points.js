// Campus Arcade points engine (CONTRACT.md section 4).
// Pure core (no DOM, no storage; runs in Node 20+) plus a small localStorage wrapper.
// All calendar logic is in Europe/Vienna via Intl.DateTimeFormat.

export const TIER_POINTS = [10, 20, 35, 50, 70];
export const TIER_NAMES = ['Bronze', 'Silber', 'Gold', 'Platin', 'Diamant'];
export const PLAY_POINTS = 2; // a finished run without new stars or a new medal still gives this much ...
export const PLAY_MAX = 10;   // ... at most this many times per game and day
export const VARIETY = [{ games: 3, pts: 20, key: 'v3' }, { games: 5, pts: 50, key: 'v5' }]; // different games on one day
export const KEY = 'arcade:v1';

const TZ = 'Europe/Vienna';
const DAY_MS = 86400000;
const LOG_MAX = 60;
export const OUTBOX_MAX = 200;
const MAX_SCORE = 1e9;

// ---------- time (Europe/Vienna) ----------

const FMT = new Intl.DateTimeFormat('en-US', {
  timeZone: TZ, hourCycle: 'h23',
  year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', second: '2-digit',
});

function toMs(now) {
  if (now instanceof Date) return now.getTime();
  if (typeof now === 'number' && Number.isFinite(now)) return now;
  return Date.now();
}

// Civil date/time in Vienna for an instant.
function viennaParts(ms) {
  const p = {};
  for (const { type, value } of FMT.formatToParts(new Date(ms))) p[type] = value;
  const hour = +p.hour === 24 ? 0 : +p.hour;
  return { y: +p.year, m: +p.month, d: +p.day, h: hour, mi: +p.minute, s: +p.second };
}

// Offset of Vienna to UTC at an instant, in ms.
function offsetAt(ms) {
  const whole = ms - (((ms % 1000) + 1000) % 1000);
  const p = viennaParts(whole);
  return Date.UTC(p.y, p.m - 1, p.d, p.h, p.mi, p.s) - whole;
}

// Instant at which Vienna's wall clock shows the given civil time (civil time encoded as a UTC ms value).
function viennaToInstant(civilMs) {
  const guess = civilMs - offsetAt(civilMs);
  return civilMs - offsetAt(guess);
}

const pad = (n, w = 2) => String(n).padStart(w, '0');
const ymdKey = (y, m, d) => `${pad(y, 4)}-${pad(m)}-${pad(d)}`;

function parseDay(key) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(key));
  return m ? { y: +m[1], m: +m[2], d: +m[3] } : null;
}
function dayIndex(key) {
  const p = parseDay(key);
  return p ? Math.round(Date.UTC(p.y, p.m - 1, p.d) / DAY_MS) : NaN;
}
function keyFromIndex(i) {
  const dt = new Date(i * DAY_MS);
  return ymdKey(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
}
function prevDay(key) { return keyFromIndex(dayIndex(key) - 1); }

function isoWeekOfDay(key) {
  const p = parseDay(key);
  if (!p) return '';
  const t = Date.UTC(p.y, p.m - 1, p.d);
  const dow = (new Date(t).getUTCDay() + 6) % 7; // Monday = 0
  const thu = new Date(t + (3 - dow) * DAY_MS);
  const isoYear = thu.getUTCFullYear();
  const week = 1 + Math.floor((thu.getTime() - Date.UTC(isoYear, 0, 1)) / DAY_MS / 7);
  return `${pad(isoYear, 4)}-W${pad(week)}`;
}

export function dayKey(now) {
  const p = viennaParts(toMs(now));
  return ymdKey(p.y, p.m, p.d);
}
export function weekKey(now) { return isoWeekOfDay(dayKey(now)); }
export function monthKey(now) { return dayKey(now).slice(0, 7); }

// Time left until Monday 00:00 Vienna: { days, hours } (whole hours, rounded down).
export function weekEndsIn(now) {
  const ms = toMs(now);
  const p = viennaParts(ms);
  const dow = (new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay() + 6) % 7;
  const end = viennaToInstant(Date.UTC(p.y, p.m - 1, p.d + (7 - dow)));
  const h = Math.max(0, Math.floor((end - ms) / 3600000));
  return { days: Math.floor(h / 24), hours: h % 24 };
}

// ---------- game of the day ----------

export function hash32(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return h >>> 0;
}
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function blockPerm(ids, b) {
  const a = ids.slice();
  const r = rng(hash32(`arcade-gotd:${b}`));
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// Deterministic from the day key. Days are cut into blocks of n days; each block is a seeded shuffle
// of all games, so every game comes once per block. If a block would start with the game that ended the
// previous block, its first two entries swap: the same game never comes on two consecutive days.
// Returns the game id, or null for an empty registry.
export function gameOfDay(key, registry) {
  const ids = (Array.isArray(registry) ? registry : [])
    .map(g => g && typeof g.id === 'string' ? g.id : null).filter(Boolean);
  const uniq = [...new Set(ids)].sort();
  const n = uniq.length;
  const i = dayIndex(key);
  if (!n || !Number.isFinite(i)) return null;
  if (n === 1) return uniq[0];
  if (n === 2) return uniq[(((i + hash32('arcade-gotd')) % 2) + 2) % 2];
  const b = Math.floor(i / n);
  const perm = blockPerm(uniq, b);
  if (perm[0] === blockPerm(uniq, b - 1)[n - 1]) [perm[0], perm[1]] = [perm[1], perm[0]];
  return perm[i - b * n];
}

// ---------- tiers ----------

// Highest tier index (0..4) whose threshold the score reaches, -1 for none or bad input.
export function tierFor(score, tiers) {
  if (!Array.isArray(tiers) || typeof score !== 'number' || !Number.isFinite(score)) return -1;
  let best = -1;
  for (let i = 0; i < 5 && i < tiers.length; i++) {
    if (typeof tiers[i] === 'number' && Number.isFinite(tiers[i]) && score >= tiers[i]) best = i;
  }
  return best;
}

// ---------- state ----------

export function newState() {
  return { v: 1, id: '', nick: '', stars: {}, endless: {}, days: {}, streak: { n: 0, last: null }, log: [] };
}

const isObj = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const num = x => (typeof x === 'number' && Number.isFinite(x) ? x : 0);

function normState(s) {
  const base = newState();
  if (!isObj(s)) return base;
  const st = {
    v: 1,
    id: typeof s.id === 'string' ? s.id : '',
    nick: typeof s.nick === 'string' ? s.nick : '',
    stars: {}, endless: {}, days: {},
    streak: { n: 0, last: null },
    log: Array.isArray(s.log) ? s.log.filter(isObj).slice(-LOG_MAX) : [],
  };
  if (isObj(s.stars)) for (const g in s.stars) {
    if (!isObj(s.stars[g])) continue;
    st.stars[g] = {};
    for (const l in s.stars[g]) st.stars[g][l] = Math.max(0, Math.min(3, Math.floor(num(s.stars[g][l]))));
  }
  if (isObj(s.endless)) for (const d in s.endless) {
    if (!isObj(s.endless[d])) continue;
    st.endless[d] = {};
    for (const g in s.endless[d]) st.endless[d][g] = Math.max(-1, Math.min(4, Math.floor(num(s.endless[d][g]))));
  }
  if (isObj(s.days)) for (const d in s.days) {
    const x = s.days[d];
    if (!isObj(x)) continue;
    const games = {};
    if (isObj(x.games)) for (const g in x.games) games[g] = num(x.games[g]);
    const b = isObj(x.bonus) ? x.bonus : {};
    st.days[d] = { pts: num(x.pts), games, bonus: { v3: num(b.v3), v5: num(b.v5), streak: num(b.streak) } };
  }
  if (isObj(s.streak)) {
    st.streak.n = Math.max(0, Math.floor(num(s.streak.n)));
    st.streak.last = typeof s.streak.last === 'string' ? s.streak.last : null;
  }
  // Runs per day that got the points for just playing. Only present once there was one.
  const plays = normPlays(s.plays);
  if (plays) st.plays = plays;
  const best = normBest(s);
  if (best) st.best = best;
  // The one-time hint at the name chip was shown (js/chip.js). Only present once it was.
  if (s.hintSeen === true) st.hintSeen = true;
  // Results waiting for the server (section 7.6, js/online.js). Only present once something was queued.
  if (Array.isArray(s.outbox)) {
    st.outbox = s.outbox.filter(o => isObj(o) && isObj(o.msg) && typeof o.t === 'number' && Number.isFinite(o.t)).slice(-OUTBOX_MAX);
  }
  return st;
}

function normPlays(x) {
  if (!isObj(x)) return null;
  const out = {};
  for (const d in x) {
    if (!isObj(x[d])) continue;
    out[d] = {};
    for (const g in x[d]) out[d][g] = Math.max(0, Math.min(PLAY_MAX, Math.floor(num(x[d][g]))));
  }
  return Object.keys(out).length ? out : null;
}

// Endless records per game: { tier: best medal ever (-1..4), score, day, dayScore } (score = record, dayScore = best run
// of `day`). States from before 2026-12-23 have none: the medals are read back from the endless days and the history,
// the scores behind them are unknown (null) until the next run.
function normBest(s) {
  const out = {};
  const score = x => (typeof x === 'number' && Number.isFinite(x) && x >= 0 ? x : null);
  if (isObj(s.best)) {
    for (const g in s.best) {
      const b = s.best[g];
      if (!isObj(b)) continue;
      out[g] = {
        tier: Math.max(-1, Math.min(4, Math.floor(typeof b.tier === 'number' && Number.isFinite(b.tier) ? b.tier : -1))),
        score: score(b.score), day: typeof b.day === 'string' ? b.day : null, dayScore: score(b.dayScore),
      };
    }
  } else {
    const medal = (g, tier) => {
      if (typeof g !== 'string' || !(tier >= 0)) return;
      if (!out[g]) out[g] = { tier: -1, score: null, day: null, dayScore: null };
      out[g].tier = Math.max(out[g].tier, Math.min(4, Math.floor(tier)));
    };
    if (isObj(s.endless)) for (const d in s.endless) if (isObj(s.endless[d])) for (const g in s.endless[d]) medal(g, num(s.endless[d][g]));
    if (Array.isArray(s.log)) for (const e of s.log) {
      if (isObj(e) && e.kind === 'endless' && typeof e.text === 'string') medal(e.game, TIER_NAMES.indexOf(e.text.split(' ')[0]));
    }
  }
  return Object.keys(out).length ? out : null;
}

function validMsg(msg, registry) {
  if (!isObj(msg)) return null;
  if (msg.source !== undefined && msg.source !== 'campus-arcade') return null;
  if (msg.type !== undefined && msg.type !== 'result') return null;
  if (typeof msg.game !== 'string') return null;
  const game = (Array.isArray(registry) ? registry : []).find(g => g && g.id === msg.game);
  if (!game) return null;
  const okScore = x => typeof x === 'number' && Number.isFinite(x) && x >= 0 && x <= MAX_SCORE;
  if (msg.score !== undefined && !okScore(msg.score)) return null;
  if (msg.mode === 'level') {
    if (!Number.isInteger(msg.level) || msg.level < 1 || msg.level > 99) return null;
    if (!Number.isInteger(msg.stars) || msg.stars < 0 || msg.stars > 3) return null;
    if (msg.won !== undefined && typeof msg.won !== 'boolean') return null;
    return game;
  }
  if (msg.mode === 'endless') return okScore(msg.score) ? game : null;
  if (msg.mode === 'free') return game;
  return null;
}

function ev(t, day, game, kind, pts, text) { return { t, day, game, kind, pts, text }; }

// Books an endless run into the records (mutates the copy `s`). True when it was the best of the day or ever.
function noteBest(s, g, score, tier, day) {
  s.best = s.best || {};
  const b = s.best[g] = s.best[g] || { tier: -1, score: null, day: null, dayScore: null };
  let better = tier > b.tier;
  b.tier = Math.max(b.tier, tier);
  if (b.score === null || score > b.score) { b.score = score; better = true; }
  // a result that arrives late (yesterday's, from the outbox) does not touch today's best
  if (b.day === null || day > b.day) { b.day = day; b.dayScore = score; better = true; }
  else if (b.day === day && score > b.dayScore) { b.dayScore = score; better = true; }
  return better;
}

// Points for just playing stand in the history as one line per game and day, or they would push everything else out.
function addToLog(log, events) {
  const out = log.slice();
  for (const e of events) {
    const last = out[out.length - 1];
    if (e.kind === 'play' && last && last.kind === 'play' && last.game === e.game && last.day === e.day) {
      const runs = (Number.isInteger(last.runs) ? last.runs : 1) + 1;
      out[out.length - 1] = { ...e, pts: num(last.pts) + e.pts, runs, text: `${runs} Runden gespielt` };
    } else out.push(e);
  }
  return out.slice(-LOG_MAX);
}

// Applies one result message. Never mutates `state`; returns the input state and [] when nothing changes. A run can
// change the state without points (a new record after the day's ten paid runs): compare the state, not the events.
export function applyResult(state, msg, now, registry) {
  const none = { state, events: [] };
  try {
    const game = validMsg(msg, registry);
    if (!game) return none;
    const t = toMs(now);
    const day = dayKey(t);
    const g = game.id;
    const s = normState(JSON.parse(JSON.stringify(isObj(state) ? state : newState())));
    const events = [];
    const top = gameOfDay(day, registry) === g;
    let base = 0, record = false;

    if (msg.mode === 'level') {
      const prev = (s.stars[g] && s.stars[g][msg.level]) || 0;
      const delta = msg.won === false ? 0 : Math.max(0, Math.min(3, msg.stars) - prev);
      if (delta) {
        (s.stars[g] = s.stars[g] || {})[msg.level] = prev + delta;
        base = 10 * delta;
        events.push(ev(t, day, g, 'stars', base, delta === 1 ? '1 neuer Stern' : `${delta} neue Sterne`));
      }
    } else if (msg.mode === 'endless') {
      const tier = tierFor(msg.score, game.tiers);
      const prevT = s.endless[day] && typeof s.endless[day][g] === 'number' ? s.endless[day][g] : -1;
      if (tier > prevT) {
        base = TIER_POINTS[tier] - (prevT >= 0 ? TIER_POINTS[prevT] : 0);
        (s.endless[day] = s.endless[day] || {})[g] = tier;
        events.push(ev(t, day, g, 'endless', base, `${TIER_NAMES[tier]} im Endlosmodus`));
      }
      record = noteBest(s, g, msg.score, tier, day);
    } else {
      return none; // 'free': no points
    }

    // Every finished run counts for something: no new stars, no new medal, still a little, ten times a day per game.
    if (!base) {
      const n = (s.plays && s.plays[day] && s.plays[day][g]) || 0;
      if (n < PLAY_MAX) {
        s.plays = s.plays || {};
        (s.plays[day] = s.plays[day] || {})[g] = n + 1;
        base = PLAY_POINTS;
        // One event also on the game's own day (doubled right here): two lines for 4 points would only fill the history.
        events.push(ev(t, day, g, 'play', top ? base * 2 : base, 'Runde gespielt'));
      } else if (!record) return none;
    }

    // drop daily entries older than 2 days
    const today = dayIndex(day);
    for (const box of [s.endless, s.plays || {}]) for (const d of Object.keys(box)) {
      const i = dayIndex(d);
      if (!Number.isFinite(i) || today - i > 2) delete box[d];
    }
    if (!base) return { state: s, events };

    const firstToday = !s.days[day] || !(s.days[day].pts > 0);
    const rec = s.days[day] = s.days[day] || { pts: 0, games: {}, bonus: { v3: 0, v5: 0, streak: 0 } };

    let gamePts = base;
    if (top) {
      gamePts = base * 2;
      if (events[0].kind !== 'play') events.push(ev(t, day, g, 'daily2x', base, 'Spiel des Tages: doppelt'));
    }
    rec.games[g] = (rec.games[g] || 0) + gamePts;
    rec.pts += gamePts;

    if (firstToday) {
      const n = s.streak.last === prevDay(day) ? s.streak.n + 1 : (s.streak.last === day ? Math.max(1, s.streak.n) : 1);
      s.streak = { n, last: day };
      const bonus = Math.min(25, 5 * (n - 1));
      rec.bonus.streak = bonus;
      if (bonus > 0) {
        rec.pts += bonus;
        events.push(ev(t, day, g, 'streak', bonus, `${n} Tage in Folge`));
      }
    }

    const played = Object.keys(rec.games).filter(k => rec.games[k] > 0).length;
    for (const v of VARIETY) {
      if (played < v.games || rec.bonus[v.key]) continue;
      rec.bonus[v.key] = v.pts; rec.pts += v.pts;
      events.push(ev(t, day, g, 'variety', v.pts, `${v.games} verschiedene Spiele`));
    }

    s.log = addToLog(s.log, events);
    return { state: s, events };
  } catch {
    return none;
  }
}

// ---------- queries ----------

function inPeriod(d, period, now) {
  if (period === 'all') return true;
  if (period === 'day') return d === dayKey(now);
  if (period === 'week') return isoWeekOfDay(d) === weekKey(now);
  if (period === 'month') return d.slice(0, 7) === monthKey(now);
  return false;
}

export function totals(state, now) {
  const s = normState(state);
  const out = { day: 0, week: 0, month: 0, all: 0 };
  for (const d in s.days) {
    const p = s.days[d].pts;
    for (const k of ['day', 'week', 'month', 'all']) if (inPeriod(d, k, now)) out[k] += p;
  }
  return out;
}

export function byGame(state, period, now) {
  const s = normState(state);
  const out = {};
  for (const d in s.days) {
    if (!inPeriod(d, period, now)) continue;
    const games = s.days[d].games;
    for (const g in games) out[g] = (out[g] || 0) + games[g];
  }
  return out;
}

export function starsOf(state, gameId) {
  const s = normState(state);
  const lv = s.stars[gameId];
  if (!lv) return 0;
  let n = 0;
  for (const l in lv) n += lv[l];
  return n;
}

// Endless record of a game: { tier, score, dayScore } (tier -1 = no medal, score null = unknown, dayScore = best run
// of today or null).
export function bestOf(state, gameId, now) {
  const b = (normState(state).best || {})[gameId];
  if (!b) return { tier: -1, score: null, dayScore: null };
  return { tier: b.tier, score: b.score, dayScore: b.day === dayKey(now) ? b.dayScore : null };
}

// Different games with points today and the next bonus for it: { played, goal, pts }, goal 0 when both are earned.
export function varietyOf(state, now) {
  const rec = normState(state).days[dayKey(now)];
  const played = rec ? Object.keys(rec.games).filter(k => rec.games[k] > 0).length : 0;
  const next = VARIETY.find(v => played < v.games);
  return { played, goal: next ? next.games : 0, pts: next ? next.pts : 0 };
}

// Days in a row with points; still alive when the last one was yesterday, otherwise 0.
export function streakOf(state, now) {
  const { n, last } = normState(state).streak;
  const today = dayKey(now);
  return last === today || last === prevDay(today) ? n : 0;
}

// ---------- nickname ----------

const NICK_RE = /^[\p{L}\p{N} _-]{3,16}$/u;
export function validNick(s) {
  return typeof s === 'string' && NICK_RE.test(s) && s.trim() === s && !/ {2}/.test(s);
}
export function cleanNick(s) {
  if (typeof s !== 'string') return '';
  return s.replace(/[^\p{L}\p{N} _-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 16).trim();
}

// ---------- storage wrapper ----------

let memory = null;

function storage() {
  try {
    const ls = globalThis.localStorage;
    return ls && typeof ls.getItem === 'function' ? ls : null;
  } catch { return null; }
}

function randomId() {
  const chars = '0123456789abcdefghijklmnopqrstuvwxyz';
  let out = '';
  try {
    const a = new Uint32Array(12);
    globalThis.crypto.getRandomValues(a);
    for (const x of a) out += chars[x % 36];
    return out;
  } catch {
    for (let i = 0; i < 12; i++) out += chars[Math.floor(Math.random() * 36)];
    return out;
  }
}
function defaultNick() { return 'Ersti-' + String(Math.floor(Math.random() * 10000)).padStart(4, '0'); }

export function load() {
  let s = null;
  try {
    const ls = storage();
    const raw = ls ? ls.getItem(KEY) : null;
    if (raw) s = normState(JSON.parse(raw));
  } catch { s = null; }
  if (!s) s = memory ? normState(memory) : newState();
  let fresh = false;
  if (!/^[0-9a-z]{12}$/.test(s.id)) { s.id = randomId(); fresh = true; }
  if (!validNick(s.nick)) { s.nick = defaultNick(); fresh = true; }
  if (fresh) save(s);
  else memory = s;
  return s;
}

export function save(state) {
  const s = normState(state);
  memory = s;
  try {
    const ls = storage();
    if (!ls) return false;
    ls.setItem(KEY, JSON.stringify(s));
    return true;
  } catch { return false; }
}

// Sets the nickname (cleaned). Returns the saved state, or null when the name is not valid.
export function setNick(nick) {
  try {
    const n = cleanNick(nick);
    if (!validNick(n)) return null;
    const s = load();
    s.nick = n;
    save(s);
    return s;
  } catch { return null; }
}
