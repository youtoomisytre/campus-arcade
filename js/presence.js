// "12 online" (CONTRACT.md 7.7): says every 50 to 60 s "I am here" while the page is visible and passes on what the
// server counted. Honesty rule: no server or no answer means null, and null means no number anywhere on the page.
import { enabled, ping } from './online.js';

const EVERY_MIN = 50000;
const EVERY_MAX = 60000;     // must stay well under the server's 90 s window
const RETRY_MIN = 60000;     // after an error: 1, 2, 4, 8, then every 10 minutes
const RETRY_MAX = 600000;
const STALE = 90000;         // an answer older than this says nothing about now

const listeners = new Set();
let now = null;              // { online, games } | null
let at = 0;                  // when `now` arrived
let nextAt = 0;
let retry = RETRY_MIN;
let timer = 0;
let game = null;
let started = false;
let busy = false;

const visible = () => document.visibilityState === 'visible';

function publish(value) {
  now = value;
  if (value) at = Date.now();
  for (const fn of listeners) { try { fn(now); } catch { /* one listener must not stop the others */ } }
}

function plan() {
  clearTimeout(timer);
  if (visible()) timer = setTimeout(tick, Math.max(0, nextAt - Date.now()));
}

async function tick() {
  if (busy || !visible()) return;
  busy = true;
  const r = await ping(game);
  busy = false;
  if (r.ok) {
    retry = RETRY_MIN;
    nextAt = Date.now() + EVERY_MIN + Math.random() * (EVERY_MAX - EVERY_MIN);
    publish({ online: r.online, games: r.games });
  } else {
    nextAt = Date.now() + retry;
    retry = Math.min(RETRY_MAX, retry * 2);
    publish(null);
  }
  plan();
}

/** Calls fn({ online, games } | null) now and after every change. */
export function onPresence(fn) { listeners.add(fn); fn(now); }

/** Starts the pings of this page. `gameId` = the game being played here, if any. Does nothing without a server. */
export function startPresence(gameId = null) {
  if (started || !enabled()) return;
  started = true;
  game = gameId;
  document.addEventListener('visibilitychange', () => {
    if (visible() && now && Date.now() - at > STALE) publish(null);
    plan();
  });
  addEventListener('online', () => { if (!now) { nextAt = Date.now(); plan(); } });
  plan();
}
