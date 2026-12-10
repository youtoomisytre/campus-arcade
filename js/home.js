// Home page: the wall of tiles.
import { SOON } from '../data/games.js';
import { initNav, ICONS, fmt } from './nav.js';
import { loadRegistry, coverUrl, playUrl, probeImage } from './paths.js';
import { load, totals, byGame, gameOfDay, dayKey } from './points.js';
import { flush } from './online.js';

flush();

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Placeholder colour per game (stable, warm palette that reads on yellow).
const PH = ['#e4572e', '#2e86ab', '#7b2cbf', '#2a9d8f', '#d1495b', '#3d5a80', '#c44536', '#118ab2', '#6a4c93', '#ef476f', '#1b998b', '#5f0f40'];
const norm = (s) => String(s).toLocaleLowerCase('de').normalize('NFD').replace(/[̀-ͯ]/g, '');

const params = new URLSearchParams(location.search);
let sort = ['beliebt', 'neu'].includes(params.get('sort')) ? params.get('sort') : null;
let query = params.get('q') || '';

const registry = await loadRegistry();
const state = load();
const now = new Date();
const gotd = gameOfDay(dayKey(now), registry);

const wall = document.getElementById('wall');
const empty = document.getElementById('wall-empty');

function tileFor(g, i) {
  const li = document.createElement('li');
  const big = g.id === gotd || g.size === 'big';
  li.innerHTML = `
    <a class="tile${big ? ' big' : ''}${g.id === gotd ? ' gotd' : ''}" href="${playUrl(g.id)}" style="--ph:${PH[i % PH.length]}"
       aria-label="${esc(g.name)}: ${esc(g.tag)}${g.id === gotd ? ' (Spiel des Tages, doppelte Punkte)' : ''}">
      <span class="ph" aria-hidden="true">${esc(g.name)}</span>
      ${g.id === gotd ? '<span class="ribbon" aria-hidden="true">Spiel des Tages <small>· doppelte Punkte</small></span>' : ''}
      <span class="label" aria-hidden="true"><b>${esc(g.name)}</b><span>${esc(g.tag)}</span></span>
    </a>`;
  const a = li.firstElementChild;
  probeImage(coverUrl(g.id)).then((ok) => {
    if (!ok) return;
    const img = document.createElement('img');
    img.src = coverUrl(g.id); img.alt = ''; img.decoding = 'async';
    a.prepend(img);
    a.classList.add('has-cover');
  });
  li.dataset.id = g.id;
  li.dataset.name = norm(g.name);
  return li;
}

function soonTile(s) {
  const li = document.createElement('li');
  const label = s.name && s.name !== 'Bald' ? s.name : '';
  li.innerHTML = `<div class="tile soon" role="img" aria-label="${esc(label ? label + ': bald' : 'Neues Spiel kommt bald')}">
    <span class="ph">${ICONS.lock}<span>${label ? esc(label) + '<br>' : ''}Bald</span></span></div>`;
  li.dataset.soon = '1';
  li.dataset.name = norm(label);
  return li;
}

const gameTiles = registry.map((g, i) => tileFor(g, i));
const soonTiles = SOON.map(soonTile);

function order() {
  let list = registry.slice();
  if (sort === 'neu') list.reverse();
  else if (sort === 'beliebt') {
    const pts = byGame(state, 'all', now);
    list = list.map((g, i) => ({ g, i, p: pts[g.id] || 0 })).sort((a, b) => b.p - a.p || a.i - b.i).map((x) => x.g);
  } else {
    // default: registry order, game of the day placed third so it sits near the top centre
    const k = list.findIndex((g) => g.id === gotd);
    if (k > -1) { const [g] = list.splice(k, 1); list.splice(Math.min(2, list.length), 0, g); }
  }
  return list.map((g) => gameTiles[registry.indexOf(g)]);
}

function render() {
  wall.replaceChildren(...order(), ...soonTiles);
  filter();
}

function filter() {
  const q = norm(query.trim());
  let shown = 0;
  for (const li of wall.children) {
    const hit = !q || (!li.dataset.soon && li.dataset.name.includes(q));
    li.firstElementChild.classList.toggle('hidden', !hit);
    if (hit && !li.dataset.soon) shown++;
  }
  empty.hidden = shown > 0;
}

initNav({
  page: 'home', sort, query,
  onSort: (s) => { sort = s; render(); },
  onSearch: (q) => { query = q; filter(); },
});
render();

const t = totals(state, now);
document.getElementById('today').textContent = fmt(t.day);
document.getElementById('week').textContent = fmt(t.week);
