// The floating menu pill, shared by all pages. The name chip next to it is js/chip.js.
// initNav({ page, sort, onSort, onSearch }) renders into <header id="nav">.
// On the home page flame/sparkle call onSort('deine'|'neu'|null) and the search field calls onSearch(text);
// on other pages they lead to index.html?sort=... / index.html?q=...
import { SITE } from '../data/games.js';

export const ICONS = {
  flame: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#ff6a00" d="M12.3 2c.4 3-1.3 4.6-2.8 6.2C8 9.8 6.5 11.5 6.5 14.3A5.6 5.6 0 0 0 12 20a5.6 5.6 0 0 0 5.5-5.7c0-2.3-1-3.9-2-5.1-.2 1.3-.8 2.3-1.8 2.9.4-3.6-.4-7-1.4-10.1z"/><path fill="#ffc61a" d="M12 20a3 3 0 0 1-3-3.1c0-1.9 1.6-2.8 2.4-4.6.9 1.2 3.6 2.4 3.6 4.7A3 3 0 0 1 12 20z"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#f2a900" d="M10 2.5l1.7 5.2 5.3 1.8-5.3 1.8L10 16.5l-1.7-5.2L3 9.5l5.3-1.8z"/><path fill="#1d1b16" d="M18 13l.9 2.6 2.6.9-2.6.9L18 20l-.9-2.6-2.6-.9 2.6-.9zM18.5 2.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z"/></svg>',
  trophy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="#1d1b16" stroke-width="2" d="M7 5H3.5c0 3.6 1.5 5.5 4 5.8M17 5h3.5c0 3.6-1.5 5.5-4 5.8"/><path fill="#f2a900" stroke="#1d1b16" stroke-width="1.6" stroke-linejoin="round" d="M6.5 3h11v5.5a5.5 5.5 0 0 1-11 0z"/><path fill="#1d1b16" d="M10.8 13.5h2.4l.4 3.5h-3.2zM7.5 18h9v3h-9z"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="#1d1b16" stroke-width="2.6"/><path stroke="#1d1b16" stroke-width="3" stroke-linecap="round" d="M15.5 15.5L21 21"/></svg>',
  person: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.5" r="4.5" fill="#1d1b16"/><path fill="#1d1b16" d="M3.5 21c0-4.7 3.8-8 8.5-8s8.5 3.3 8.5 8z"/></svg>',
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" d="M15 4.5L7.5 12l7.5 7.5"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="11" rx="2.5" fill="currentColor"/><path fill="none" stroke="currentColor" stroke-width="2.4" d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
};

export function initNav({ page = '', sort = null, onSort = null, onSearch = null, query = '' } = {}) {
  const host = document.getElementById('nav');
  if (!host) return null;
  const home = page === 'home';
  const sortBtn = (key, icon, label) => home
    ? `<button type="button" class="pill-btn" data-sort="${key}" aria-pressed="${sort === key}" title="${label}" aria-label="${label}">${ICONS[icon]}</button>`
    : `<a class="pill-btn" href="index.html?sort=${key}" title="${label}" aria-label="${label}">${ICONS[icon]}</a>`;
  host.className = 'topbar';
  host.innerHTML = `
    <nav class="pill" aria-label="Hauptmenü">
      <a class="wordmark" href="index.html"${home ? ' aria-current="page"' : ''}>${SITE.name}</a>
      <span class="pill-sep" aria-hidden="true"></span>
      ${sortBtn('deine', 'flame', 'Deine Spiele')}
      ${sortBtn('neu', 'sparkle', 'Neu')}
      <a class="pill-btn" href="rangliste.html" title="Rangliste" aria-label="Rangliste"${page === 'board' ? ' aria-current="page"' : ''}>${ICONS.trophy}</a>
      <form class="pill-search" role="search" action="index.html">
        <label class="sr-only" for="q">Spiel suchen</label>
        <input id="q" name="q" type="search" placeholder="Spiel suchen" autocomplete="off" enterkeyhint="search">
      </form>
      <button type="button" class="pill-btn" data-search aria-expanded="false" aria-controls="q" title="Suche" aria-label="Suche">${ICONS.search}</button>
      <a class="pill-btn pill-profile" href="profil.html" title="Profil" aria-label="Profil"${page === 'profile' ? ' aria-current="page"' : ''}>${ICONS.person}</a>
    </nav>`;
  const pill = host.querySelector('.pill');
  const input = host.querySelector('#q');
  const sBtn = host.querySelector('[data-search]');
  const form = host.querySelector('form');

  const openSearch = (open) => {
    pill.classList.toggle('searching', open);
    sBtn.setAttribute('aria-expanded', String(open));
    if (open) input.focus();
    else if (home && onSearch) { input.value = ''; onSearch(''); }
  };
  sBtn.addEventListener('click', () => openSearch(!pill.classList.contains('searching')));
  input.addEventListener('keydown', (e) => { if (e.key === 'Escape') { openSearch(false); sBtn.focus(); } });
  if (home) {
    input.addEventListener('input', () => onSearch && onSearch(input.value));
    form.addEventListener('submit', (e) => e.preventDefault());
    if (query) { input.value = query; pill.classList.add('searching'); sBtn.setAttribute('aria-expanded', 'true'); }
    host.querySelectorAll('[data-sort]').forEach((b) => b.addEventListener('click', () => {
      const next = b.getAttribute('aria-pressed') === 'true' ? null : b.dataset.sort;
      host.querySelectorAll('[data-sort]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.sort === next)));
      onSort && onSort(next);
    }));
  }
  return { input };
}

/** German number format: 1.240 */
export const fmt = (n) => Math.round(Number(n) || 0).toLocaleString('de-DE');
