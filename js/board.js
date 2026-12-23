// Leaderboard page. Without a server (ARCADE_API empty) there are no places: the page shows the player's own records per
// game and says so (never invented rows). With a server it shows the server's top 50 (section 7.6) and falls back to the
// records when the call fails.
// Player names come from other people: they only ever go into the page via textContent (the face is made of numbers).
import { GAMES } from '../data/games.js';
import { initNav, fmt } from './nav.js';
import { initChip } from './chip.js';
import { avatarSvg } from './avatar.js';
import { NICK_EVENT } from './nick.js';
import { startPresence } from './presence.js';
import { load, totals, byGame, streakOf, weekEndsIn, dayKey, weekKey, monthKey } from './points.js';
import { enabled, flush, fetchBoard } from './online.js';
import { loadRegistry, playUrl, coverUrl } from './paths.js';
import { progressOf, recordText, medalSvg } from './progress.js';

const LABEL = { day: 'Dein Tag', week: 'Deine Woche', month: 'Dein Monat' };
const NOBODY = { day: 'Noch niemand hat heute Punkte.', week: 'Noch niemand hat diese Woche Punkte.', month: 'Noch niemand hat diesen Monat Punkte.' };
const OWN = 'Hier stehen nur deine eigenen Werte von diesem Gerät. Medaillen gibt es im Endlosmodus.';
const SOON = 'Die gemeinsame Rangliste startet bald.';
const OFFLINE = 'Rangliste gerade nicht erreichbar.';
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nameOf = (id) => (GAMES.find((g) => g.id === id) || { name: id }).name;

initNav({ page: 'board' });
initChip();
startPresence();
// Vienna wall clock as a UTC-encoded ms value (for day/month countdowns; week uses the points engine).
function viennaCivil(now) {
  const p = {};
  for (const { type, value } of new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Vienna', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).formatToParts(now)) p[type] = +value;
  return { ms: Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second), y: p.year, m: p.month, d: p.day };
}

function countdown(period, now) {
  if (period === 'week') {
    const w = weekEndsIn(now);
    return `Woche endet in ${w.days} T ${w.hours} Std`;
  }
  const c = viennaCivil(now);
  const end = period === 'day' ? Date.UTC(c.y, c.m - 1, c.d + 1) : Date.UTC(c.y, c.m, 1);
  const min = Math.max(0, Math.floor((end - c.ms) / 60000));
  if (period === 'day') return `Tag endet in ${Math.floor(min / 60)} Std ${min % 60} Min`;
  const h = Math.floor(min / 60);
  return `Monat endet in ${Math.floor(h / 24)} T ${h % 24} Std`;
}

// Does the Vienna day key `day` fall into the period that contains `now`?
function dayInPeriod(day, period, now) {
  const at = new Date(`${day}T12:00:00Z`); // noon UTC is the same calendar day in Vienna
  if (Number.isNaN(at.getTime())) return false;
  if (period === 'day') return day === dayKey(now);
  if (period === 'week') return weekKey(at) === weekKey(now);
  return monthKey(at) === monthKey(now);
}

let period = 'week';
let seq = 0;

const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
};

// One row; every piece of text goes in via textContent.
function rowEl(r, showRank) {
  const li = el('li', r.me ? 'me' : '');
  const who = el('span', '', String(r.nick || '?'));
  if (r.me) who.append(' ', el('span', 'muted', '(du)'));
  const avatar = el('span', 'face');
  avatar.innerHTML = avatarSvg(String(r.nick || '?'));
  li.append(el('span', 'rank', showRank && r.rank ? String(r.rank) : '–'), avatar, who, el('span', 'pts', fmt(r.pts)));
  return li;
}
function lineEl(text, cls = 'muted') {
  const li = el('li', cls === 'loading' ? 'loading' : '');
  li.append(el('span'), el('span'), el('span', 'muted', text), el('span'));
  return li;
}

// ---------- own records ----------
const registry = loadRegistry(); // a promise: the rest of the page does not wait for it
async function showRecords(state, now, first) {
  const rows = (await registry).map((g, i) => ({ g, i, p: progressOf(state, g, now) }));
  // games with something in them first, the one closest to its next medal on top
  const near = ({ p }) => (p.next ? (p.score || 0) / p.next.at : 0);
  rows.sort((a, b) => b.p.any - a.p.any || near(b) - near(a) || b.p.stars - a.p.stars || a.i - b.i);
  document.getElementById('records-note').textContent = `${first} ${OWN}`;
  document.getElementById('recs').innerHTML = rows.map(({ g, p }) => {
    const pct = !p.next ? (p.tier >= 0 ? 100 : 0) : Math.max(p.score ? 3 : 0, Math.min(100, ((p.score || 0) / p.next.at) * 100));
    return `<li><a class="rec${p.any ? '' : ' none'}" href="${playUrl(g.id)}">
      <img src="${coverUrl(g.id)}" alt="" width="54" height="54" loading="lazy" decoding="async">
      <span class="rec-name">${esc(g.name)}</span>
      <span class="rec-stars">${p.stars || p.any ? `<span class="stars" aria-hidden="true">★</span> ${p.stars}${p.max ? `/${p.max}` : ''}<span class="sr-only"> Sterne</span>` : ''}</span>
      <span class="rec-medal">${p.medal ? `${medalSvg(p.tier)}<span class="sr-only">Medaille ${p.medal}</span>` : '<i aria-hidden="true"></i>'}</span>
      <span class="rec-bar" aria-hidden="true"><i style="width:${pct.toFixed(0)}%"></i></span>
      <span class="rec-text">${esc(recordText(p))}</span>
    </a></li>`;
  }).join('');
  document.querySelectorAll('.rec img').forEach((img) => img.addEventListener('error', () => { img.style.visibility = 'hidden'; }));
}
function showPlaces(on) {
  document.getElementById('ranks').hidden = !on;
  document.getElementById('records').hidden = on;
}

if (!enabled()) document.getElementById('ranks').hidden = true; // no empty card while the records load

async function render() {
  const now = new Date();
  const state = load();
  const my = ++seq;
  document.getElementById('countdown').textContent = countdown(period, now);
  const list = document.getElementById('rows');
  const myrank = document.getElementById('myrank');

  let res = null;
  if (enabled()) {
    if (!list.children.length || list.dataset.p !== period) {
      list.replaceChildren(lineEl('Lädt …', 'loading'));
      myrank.hidden = true;
    }
    list.setAttribute('aria-busy', 'true');
    res = await fetchBoard(period);
    if (my !== seq) return; // a newer render took over
    list.removeAttribute('aria-busy');
  }

  if (res && res.ok) {
    list.dataset.p = period;
    list.replaceChildren(...(res.rows.length ? res.rows.map((r) => rowEl(r, true)) : [lineEl(NOBODY[period])]));
    const meInTop = res.rows.some((r) => r.me);
    myrank.hidden = !(res.me && !meInTop);
    myrank.textContent = res.me && !meInTop ? `Dein Platz: ${fmt(res.me.rank)} von ${fmt(res.total)}` : '';
    showPlaces(true);
  } else {
    delete list.dataset.p;
    list.replaceChildren();
    myrank.hidden = true;
    await showRecords(state, now, res ? OFFLINE : SOON);
    if (my !== seq) return;
    showPlaces(false);
  }
  const me = { pts: totals(state, now)[period] };

  const per = byGame(state, period, now);
  const games = Object.keys(per).filter((k) => per[k] > 0).sort((a, b) => per[b] - per[a]);
  document.getElementById('games').innerHTML = games.length
    ? games.map((g) => `<li><span>${esc(nameOf(g))}</span><span class="v">${fmt(per[g])}</span></li>`).join('')
    : '<li class="empty">Noch keine Punkte in diesem Zeitraum.</li>';

  document.getElementById('h-side').textContent = LABEL[period];
  document.getElementById('side-pts').textContent = fmt(me ? me.pts : 0);
  const n = streakOf(state, now);
  document.getElementById('side-streak').textContent = n > 0 ? `${n} ${n === 1 ? 'Tag' : 'Tage'} in Folge` : 'Heute noch keine Punkte';

  const bonus = (state.log || []).filter((e) => e && ['daily2x', 'variety', 'streak'].includes(e.kind) && dayInPeriod(e.day, period, now));
  document.getElementById('bonus').innerHTML = bonus.length
    ? bonus.slice().reverse().map((e) => `<li><span>${esc(e.text)}${e.kind === 'daily2x' ? ` <span class="muted">(${esc(nameOf(e.game))})</span>` : ''}</span><span class="v">+${fmt(e.pts)}</span></li>`).join('')
    : '<li class="empty">Noch keine Boni.</li>';
}

document.querySelectorAll('.switch button').forEach((b) => b.addEventListener('click', () => {
  period = b.dataset.p;
  document.querySelectorAll('.switch button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  render();
}));
render();
flush().then((r) => { if (r && r.sent) render(); });
setInterval(() => { document.getElementById('countdown').textContent = countdown(period, new Date()); }, 30000);
addEventListener('storage', (e) => { if (e.key === 'arcade:v1') render(); });
addEventListener(NICK_EVENT, () => render());
