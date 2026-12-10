// Play page: one game in an iframe, side art around it, result hook -> points -> toast.
import { ICONS, fmt } from './nav.js';
import { loadRegistry, gameUrl, sideUrl, probeImage } from './paths.js';
import { load, save, applyResult, totals } from './points.js';
import { queue, flush } from './online.js';

flush();

const id = new URLSearchParams(location.search).get('g');
const registry = await loadRegistry();
const game = registry.find((g) => g.id === id);
if (!game) {
  location.replace('index.html');
} else {
  start(game);
}

function start(game) {
  document.title = `${game.name} · Campus Arcade`;
  document.getElementById('title').textContent = game.name;
  document.querySelector('.back').innerHTML = ICONS.back;
  if (game.side === 'dark') {
    document.body.classList.remove('facets');
    document.body.classList.add('dark');
    document.querySelector('meta[name="theme-color"]').content = '#121014';
  }

  const stage = document.getElementById('stage');
  probeImage(sideUrl(game.id)).then((ok) => {
    // absolute URL: a url() inside a custom property would resolve against css/site.css
    if (ok) stage.style.setProperty('--side', `url("${new URL(sideUrl(game.id), location.href).href}")`);
  });

  const frame = document.getElementById('game');
  frame.title = `Spiel: ${game.name}`;
  frame.src = gameUrl(game);

  const todayEl = document.getElementById('today');
  const weekEl = document.getElementById('week');
  const updatePill = (state) => {
    const t = totals(state, new Date());
    todayEl.textContent = `+${fmt(t.day)}`;
    weekEl.textContent = fmt(t.week);
  };
  updatePill(load());

  const toastEl = document.getElementById('toast');
  let toastTimer = 0;
  const showToast = (events) => {
    const sum = events.reduce((n, e) => n + (Number(e.pts) || 0), 0);
    if (sum <= 0) return;
    const lines = events.map((e) => e.kind === 'stars' || e.kind === 'endless' ? e.text : `${e.text} +${fmt(e.pts)}`);
    toastEl.innerHTML = '';
    const b = document.createElement('b');
    b.textContent = `+${fmt(sum)} Punkte · ${game.name}`;
    const s = document.createElement('span');
    s.textContent = lines.join(' · ');
    toastEl.append(b, s);
    toastEl.classList.remove('show');
    void toastEl.offsetWidth; // restart the slide-in
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 4200);
  };

  addEventListener('message', (e) => {
    if (!frame.contentWindow || e.source !== frame.contentWindow) return;
    const d = e.data;
    if (!d || typeof d !== 'object' || d.source !== 'campus-arcade' || d.type !== 'result') return;
    if (d.game !== game.id) console.warn(`[arcade] Ergebnis mit game="${d.game}" in ${game.id}: als ${game.id} gewertet`);
    const msg = { ...d, game: game.id };
    const now = new Date();
    const { state, events } = applyResult(load(), msg, now, registry);
    if (events.length) save(state);
    // The server recounts every result itself (section 7.1), so it gets each accepted one.
    if (queue(msg, now.getTime())) flush();
    if (!events.length) return;
    updatePill(state);
    showToast(events);
  });

  // Another tab may have earned points meanwhile.
  addEventListener('storage', (e) => { if (e.key === 'arcade:v1') updatePill(load()); });
  addEventListener('pagehide', () => { flush(); });
}
