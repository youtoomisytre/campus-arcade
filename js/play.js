// Play page: one game in an iframe, side art around it, result hook -> points -> one slim line (js/runline.js).
import { ICONS } from './nav.js';
import { initChip } from './chip.js';
import { loadRegistry, gameUrl, sideUrl, probeImage } from './paths.js';
import { load, save, applyResult } from './points.js';
import { runLine } from './progress.js';
import { initRunLine } from './runline.js';
import { queue, flush } from './online.js';
import { startPresence } from './presence.js';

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

  const chip = initChip({ play: true }); // name, "Heute" and "Woche" in one pill; follows other tabs by itself
  startPresence(game.id);
  const line = initRunLine(frame);
  // A tap into the game closes the card like a tap anywhere else (only possible while the game is same-origin).
  // It also sends the line away: whoever taps after a run has read the result and starts the next one.
  frame.addEventListener('load', () => {
    try {
      frame.contentWindow.addEventListener('pointerdown', () => { chip.close(); line.leave(); }, true);
      frame.contentWindow.addEventListener('keydown', line.leave, true);
    } catch { /* other origin */ }
  });

  addEventListener('message', (e) => {
    if (!frame.contentWindow || e.source !== frame.contentWindow) return;
    const d = e.data;
    if (!d || typeof d !== 'object' || d.source !== 'campus-arcade' || d.type !== 'result') return;
    if (d.game !== game.id) console.warn(`[arcade] Ergebnis mit game="${d.game}" in ${game.id}: als ${game.id} gewertet`);
    const msg = { ...d, game: game.id };
    const now = new Date();
    const before = load();
    const { state, events } = applyResult(before, msg, now, registry);
    if (state !== before) save(state); // also without points: a new record is kept
    // The server recounts every result itself (section 7.1), so it gets each accepted one.
    if (queue(msg, now.getTime())) flush().then(chip.render);
    if (events.length) chip.render();
    line.show(runLine({ before, state, events, msg, game, now }));
  });

  addEventListener('pagehide', () => { flush(); });
}
