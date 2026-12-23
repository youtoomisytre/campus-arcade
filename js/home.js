// Home page: the wall of tiles.
import { SOON } from '../data/games.js';
import { initNav, ICONS, fmt } from './nav.js';
import { initChip } from './chip.js';
import { loadRegistry, coverUrl, playUrl, probeImage } from './paths.js';
import { load, totals, byGame, gameOfDay, dayKey, varietyOf } from './points.js';
import { progressOf, varietyText, medalSvg } from './progress.js';
import { flush } from './online.js';
import { startPresence, onPresence } from './presence.js';

flush();

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Placeholder colour per game (stable, warm palette that reads on yellow).
const PH = ['#e4572e', '#2e86ab', '#7b2cbf', '#2a9d8f', '#d1495b', '#3d5a80', '#c44536', '#118ab2', '#6a4c93', '#ef476f', '#1b998b', '#5f0f40'];
const norm = (s) => String(s).toLocaleLowerCase('de').normalize('NFD').replace(/[̀-ͯ]/g, '');

const params = new URLSearchParams(location.search);
// 'beliebt' = the old name of 'deine' in saved links
const asked = params.get('sort');
let sort = asked === 'neu' ? 'neu' : asked === 'deine' || asked === 'beliebt' ? 'deine' : null;
let query = params.get('q') || '';

const registry = await loadRegistry();
const state = load();
const now = new Date();
const gotd = gameOfDay(dayKey(now), registry);

const wall = document.getElementById('wall');
const empty = document.getElementById('wall-empty');
const sorted = document.getElementById('wall-sort');

// Stars of the campaign and the best medal of the endless mode, only once there is one of them.
function wonHtml(p) {
  if (!p.stars && p.tier < 0) return '';
  const stars = p.stars ? `<span class="st">★</span>${p.stars}${p.max ? `<small>/${p.max}</small>` : ''}` : '';
  return `<span class="won${p.max && p.stars >= p.max ? ' all' : ''}" aria-hidden="true">${p.tier >= 0 ? medalSvg(p.tier) : ''}${stars}</span>`;
}
function wonText(p) {
  return (p.stars ? `, ${p.stars}${p.max ? ` von ${p.max} Sternen` : p.stars === 1 ? ' Stern' : ' Sterne'}` : '') + (p.medal ? `, Medaille ${p.medal}` : '');
}

function tileFor(g, i) {
  const li = document.createElement('li');
  const p = progressOf(state, g, now);
  const big = g.id === gotd || g.size === 'big';
  li.innerHTML = `
    <a class="tile${big ? ' big' : ''}${g.id === gotd ? ' gotd' : ''}" href="${playUrl(g.id)}" style="--ph:${PH[i % PH.length]}"
       aria-label="${esc(g.name)}: ${esc(g.tag)}${g.id === gotd ? ' (Spiel des Tages, doppelte Punkte)' : ''}${wonText(p)}">
      <span class="ph" aria-hidden="true">${esc(g.name)}</span>
      ${g.id === gotd ? '<span class="ribbon" aria-hidden="true">Spiel des Tages <small>· doppelte Punkte</small></span>' : ''}
      ${wonHtml(p)}
      <span class="playing" aria-hidden="true" hidden><i class="dot"></i><span><span class="n"></span><span class="w"> gerade</span></span></span>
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
  li.dataset.aria = a.getAttribute('aria-label');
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
  else if (sort === 'deine') {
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
  // The two buttons are only pictures: say in words what the wall shows now.
  sorted.hidden = !sort;
  sorted.textContent = sort === 'neu' ? 'Neue Spiele zuerst'
    : sort === 'deine' ? (totals(state, now).all > 0 ? 'Deine Spiele, die mit den meisten Punkten zuerst' : 'Deine Spiele: noch keine Punkte, spiel eine Runde') : '';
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
initChip();

// "3 spielen gerade" on a tile. This player is on the home page, so everybody counted in a game is somebody else.
onPresence((p) => {
  for (const li of gameTiles) {
    const n = (p && p.games[li.dataset.id]) || 0;
    const a = li.firstElementChild, badge = a.querySelector('.playing');
    const text = n < 1 ? '' : n === 1 ? '1 spielt' : `${fmt(n)} spielen`;
    badge.hidden = n < 1;
    badge.querySelector('.n').textContent = text;
    a.setAttribute('aria-label', li.dataset.aria + (n < 1 ? '' : `, ${text} gerade`));
  }
});
startPresence();

const t = totals(state, now);
document.getElementById('today').textContent = fmt(t.day);
document.getElementById('week').textContent = fmt(t.week);
// The bonus for different games: dots for the games played today, and what the next one brings.
const v = varietyOf(state, now);
const dots = Array.from({ length: v.goal || 5 }, (_, i) => `<i${i < v.played ? ' class="on"' : ''}></i>`).join('');
document.getElementById('variety').innerHTML = `<span class="steps" aria-hidden="true">${dots}</span><span>${esc(varietyText(v))}</span>`;
