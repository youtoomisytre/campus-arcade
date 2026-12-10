// Leaderboard page. Without a server (ARCADE_API empty) the local provider returns only the player (never invented
// rows). With a server it shows the server's top 50 (section 7.6) and falls back to the local view when the call fails.
// Player names come from other people: they only ever go into the page via textContent.
import { GAMES } from '../data/games.js';
import { initNav, fmt } from './nav.js';
import { load, totals, byGame, weekEndsIn, dayKey, weekKey, monthKey, board as localBoard } from './points.js';
import { enabled, flush, fetchBoard } from './online.js';

const provider = localBoard;
const LABEL = { day: 'Dein Tag', week: 'Deine Woche', month: 'Dein Monat' };
const NOBODY = { day: 'Noch niemand hat heute Punkte.', week: 'Noch niemand hat diese Woche Punkte.', month: 'Noch niemand hat diesen Monat Punkte.' };
const OFFLINE = 'Rangliste gerade nicht erreichbar.';
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nameOf = (id) => (GAMES.find((g) => g.id === id) || { name: id }).name;

initNav({ page: 'board' });
// "startet bald" is only true while there is no server.
if (enabled()) { const n = document.getElementById('note'); n.hidden = true; n.textContent = ''; }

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
  const avatar = el('span', 'avatar', ([...String(r.nick || '?')][0] || '?').toLocaleUpperCase('de'));
  avatar.setAttribute('aria-hidden', 'true');
  li.append(el('span', 'rank', showRank && r.rank ? String(r.rank) : '–'), avatar, who, el('span', 'pts', fmt(r.pts)));
  return li;
}
function lineEl(text, cls = 'muted') {
  const li = el('li', cls === 'loading' ? 'loading' : '');
  li.append(el('span'), el('span'), el('span', 'muted', text), el('span'));
  return li;
}

async function render() {
  const now = new Date();
  const state = load();
  const my = ++seq;
  document.getElementById('countdown').textContent = countdown(period, now);
  const list = document.getElementById('rows');
  const myrank = document.getElementById('myrank');
  const note = document.getElementById('note');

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
    note.hidden = true;
  } else {
    // Phase-1 view: only the player's own row.
    const { rows, total } = await provider.getBoard(period);
    if (my !== seq) return;
    delete list.dataset.p;
    list.replaceChildren(...(rows.length ? rows.map((r) => rowEl(r, total > 1)) : [lineEl('Noch keine Einträge.')]));
    myrank.hidden = true;
    if (res) { note.textContent = OFFLINE; note.hidden = false; }
  }
  const me = { pts: totals(state, now)[period] };

  const per = byGame(state, period, now);
  const games = Object.keys(per).filter((k) => per[k] > 0).sort((a, b) => per[b] - per[a]);
  document.getElementById('games').innerHTML = games.length
    ? games.map((g) => `<li><span>${esc(nameOf(g))}</span><span class="v">${fmt(per[g])}</span></li>`).join('')
    : '<li class="empty">Noch keine Punkte in diesem Zeitraum.</li>';

  document.getElementById('h-side').textContent = LABEL[period];
  document.getElementById('side-pts').textContent = fmt(me ? me.pts : 0);
  const today = dayKey(now);
  const yesterday = dayKey(new Date(now.getTime() - 86400000));
  const n = state.streak && (state.streak.last === today || state.streak.last === yesterday) ? state.streak.n : 0;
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
