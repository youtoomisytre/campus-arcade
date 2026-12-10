// Profile page: nickname, points, streak, stars per game, last 20 events.
import { GAMES } from '../data/games.js';
import { initNav, fmt } from './nav.js';
import { load, setNick, totals, starsOf, dayKey, validNick, cleanNick } from './points.js';
import { enabled, flush, pushNick } from './online.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nameOf = (id) => (GAMES.find((g) => g.id === id) || { name: id }).name;
const when = new Intl.DateTimeFormat('de-AT', { timeZone: 'Europe/Vienna', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });

initNav({ page: 'profile' });
flush().then((r) => { if (r && r.sent) render(); }); // the server may have replaced the name

const input = document.getElementById('nick');
const msg = document.getElementById('nick-msg');

function render() {
  const s = load();
  const now = new Date();
  if (document.activeElement !== input) input.value = s.nick;
  const t = totals(s, now);
  for (const k of ['day', 'week', 'month', 'all']) document.getElementById(`s-${k}`).textContent = fmt(t[k]);
  const today = dayKey(now);
  const yesterday = dayKey(new Date(now.getTime() - 86400000));
  document.getElementById('s-streak').textContent = s.streak && (s.streak.last === today || s.streak.last === yesterday) ? s.streak.n : 0;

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

let busy = false;
document.getElementById('nick-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const n = cleanNick(input.value);
  if (!validNick(n) || n !== input.value.trim()) {
    msg.className = 'form-msg err';
    msg.textContent = validNick(n) ? `Nicht erlaubte Zeichen. Vorschlag: „${n}“` : 'Der Name braucht 3 bis 16 Zeichen: Buchstaben, Ziffern, Leerzeichen, - oder _.';
    input.setAttribute('aria-invalid', 'true');
    input.focus();
    return;
  }
  input.removeAttribute('aria-invalid');
  let name = n, later = false, replaced = false;
  if (enabled()) {
    if (busy) return;
    busy = true;
    msg.className = 'form-msg';
    msg.textContent = 'Wird gespeichert …';
    const r = await pushNick(n);
    busy = false;
    if (!r.ok && r.error === 'nick') {
      // The server refused the name as invalid: keep the old one.
      msg.className = 'form-msg err';
      msg.textContent = 'Diesen Namen nimmt die Rangliste nicht. Probier einen anderen.';
      input.value = load().nick;
      input.setAttribute('aria-invalid', 'true');
      input.focus();
      return;
    }
    if (r.ok && validNick(r.nick)) { replaced = r.nick !== n; name = r.nick; }
    else if (!r.ok && r.error !== 'unknown') later = true; // offline: saved here, sent with the next results
  }
  const s = setNick(name);
  msg.className = replaced ? 'form-msg err' : 'form-msg';
  msg.textContent = !s ? 'Konnte nicht speichern.'
    : replaced ? `Dieser Name geht nicht. Du heißt jetzt ${s.nick}.`
      : `Gespeichert: ${s.nick}${later ? ' (geht an die Rangliste, sobald sie erreichbar ist)' : ''}`;
  input.value = s ? s.nick : input.value;
  render();
});

render();
addEventListener('storage', (e) => { if (e.key === 'arcade:v1') render(); });
