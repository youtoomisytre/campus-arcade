// Profile page: nickname, points, streak, stars per game, last 20 events.
import { GAMES } from '../data/games.js';
import { initNav, fmt } from './nav.js';
import { initChip } from './chip.js';
import { load, totals, starsOf, streakOf } from './points.js';
import { flush } from './online.js';
import { startPresence } from './presence.js';
import { bindNickForm, NICK_EVENT } from './nick.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nameOf = (id) => (GAMES.find((g) => g.id === id) || { name: id }).name;
const when = new Intl.DateTimeFormat('de-AT', { timeZone: 'Europe/Vienna', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });

initNav({ page: 'profile' });
initChip();
startPresence();
flush().then((r) => { if (r && r.sent) render(); }); // the server may have replaced the name

const input = document.getElementById('nick');

function render() {
  const s = load();
  const now = new Date();
  if (document.activeElement !== input) input.value = s.nick;
  const t = totals(s, now);
  for (const k of ['day', 'week', 'month', 'all']) document.getElementById(`s-${k}`).textContent = fmt(t[k]);
  document.getElementById('s-streak').textContent = streakOf(s, now);

  document.getElementById('stars').innerHTML = GAMES.map((g) => {
    const n = starsOf(s, g.id);
    const levels = Object.keys((s.stars || {})[g.id] || {}).length;
    return `<li><span>${esc(g.name)}${levels ? ` <span class="muted">· ${levels} ${levels === 1 ? 'Level' : 'Levels'}</span>` : ''}</span>
      <span class="v"><span class="stars" aria-hidden="true">★</span> ${n}<span class="sr-only"> Sterne</span></span></li>`;
  }).join('');

  const log = (s.log || []).slice(-20).reverse();
  document.getElementById('log').innerHTML = log.length
    ? log.map((e) => `<li><span>${esc(e.text)} <span class="muted">· ${esc(nameOf(e.game))}</span><br><span class="time">${Number.isFinite(e.t) ? when.format(new Date(e.t)) : esc(e.day || '')}</span></span><span class="v">+${fmt(e.pts)}</span></li>`).join('')
    : '<li class="empty">Noch keine Punkte. Such dir ein Spiel aus!</li>';
}

bindNickForm({ form: document.getElementById('nick-form'), input, msg: document.getElementById('nick-msg') });
addEventListener(NICK_EVENT, render); // saved here or in the card at the chip

render();
addEventListener('storage', (e) => { if (e.key === 'arcade:v1') render(); });
