// The name chip at the top right (CONTRACT.md 2 and 7.7): face, nickname, today's points; a tap opens a small card
// with the name field, points, streak, place and a link to the profile. Next to it "12 online", only when the server
// really counted at least two people.
// Nav pages: the chip joins the menu pill in <header id="nav">. Play page: it fills <div id="me">.
import { load, save, totals, streakOf } from './points.js';
import { ICONS, fmt } from './nav.js';
import { avatarSvg } from './avatar.js';
import { bindNickForm, NICK_EVENT } from './nick.js';
import { enabled, flush, fetchBoard } from './online.js';
import { onPresence } from './presence.js';

const DEFAULT_NICK = /^Ersti-\d{4}$/;
const HINT = 'Das bist du. Tippe für deinen Namen.';
const RANK_MS = 60000;
const COUNT_MS = 800;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Shows a number; counts up when it has grown since the last time.
function setNumber(el, to) {
  const text = (n) => (el.dataset.plus ? '+' : '') + fmt(n);
  const from = el._n;
  if (from === to) return; // unchanged, or already counting towards it
  el._n = to;
  cancelAnimationFrame(el._raf || 0);
  if (from === undefined || to < from || calm() || document.hidden) { el.textContent = text(to); return; }
  const t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, Math.max(0, (t - t0) / COUNT_MS));
    el.textContent = text(from + (to - from) * (1 - (1 - k) ** 3));
    if (k < 1) el._raf = requestAnimationFrame(step);
  };
  el._raf = requestAnimationFrame(step);
}

export function initChip({ play = false } = {}) {
  let host = document.getElementById('me');
  if (!host) {
    host = document.createElement('div');
    host.id = 'me';
    host.className = 'mine';
    document.getElementById('nav').append(host);
  }
  host.innerHTML = `
    <span class="online" hidden><i class="dot" aria-hidden="true"></i><b></b><span class="w">&nbsp;online</span></span>
    <button type="button" class="me-chip" aria-haspopup="dialog" aria-expanded="false" aria-controls="me-card">
      <span class="face"></span>
      <span class="me-text">
        <span class="me-name"></span>
        ${play
    ? '<span class="me-sub">Heute <b data-n="day" data-plus="1"></b><span class="w"> · Woche <b data-n="week"></b></span></span>'
    : '<span class="me-pts"><span class="w">Heute&nbsp;</span><b data-n="day"></b></span>'}
      </span>
    </button>
    <p class="me-hint" role="status"></p>
    <div class="me-card" id="me-card" role="dialog" aria-label="Dein Name und deine Punkte" tabindex="-1" hidden>
      <form class="me-form" novalidate>
        <span class="face"></span>
        <label for="me-nick">Dein Name</label>
        <input id="me-nick" name="nick" type="text" minlength="3" maxlength="16" autocomplete="nickname" spellcheck="false"
               enterkeyhint="done" aria-describedby="me-msg" required>
        <button class="btn" type="submit">Speichern</button>
        <p id="me-msg" class="form-msg" role="status" aria-live="polite"></p>
      </form>
      <div class="me-stats">
        <div class="stat"><b data-n="day"></b><span>Punkte heute</span></div>
        <div class="stat"><b data-n="week"></b><span>diese Woche</span></div>
      </div>
      <ul class="me-lines">
        <li>${ICONS.flame}<span data-streak></span></li>
        <li data-rank hidden>${ICONS.trophy}<span></span></li>
        <li data-online hidden><i class="dot" aria-hidden="true"></i><span></span></li>
      </ul>
      <a class="me-link" href="profil.html">Zum Profil</a>
    </div>`;

  const $ = (sel) => host.querySelector(sel);
  const btn = $('.me-chip'), card = $('.me-card'), hint = $('.me-hint'), input = $('#me-nick'), msg = $('#me-msg');
  const rank = $('[data-rank]'), here = $('[data-online]'), online = $('.online');

  // On a phone pill and chip share one line: the number stays as long as both fit (css: .tight, .full).
  const bar = document.getElementById('nav');
  function fit() {
    btn.classList.remove('tight', 'full');
    if (!bar || !matchMedia('(max-width: 760px)').matches) return;
    const room = () => {
      const css = getComputedStyle(bar), pill = bar.querySelector('.pill');
      return bar.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight) - parseFloat(css.columnGap) - (pill ? pill.offsetWidth : 0);
    };
    if (btn.offsetWidth > room()) btn.classList.add('tight');
    if (btn.offsetWidth > room()) btn.classList.add('full');
  }
  let fitLater = 0;
  addEventListener('resize', fit);

  // ---------- numbers and name ----------
  let face = null;
  function render() {
    const s = load(), now = new Date();
    const t = totals(s, now);
    if (face !== s.nick) {
      face = s.nick;
      host.querySelectorAll('.face').forEach((f) => { f.innerHTML = avatarSvg(s.nick); });
      $('.me-name').textContent = s.nick;
    }
    host.querySelectorAll('[data-n]').forEach((el) => setNumber(el, t[el.dataset.n]));
    btn.classList.toggle('zero', !t.day); // on a phone the number appears with the first points of the day
    fit();
    clearTimeout(fitLater);
    fitLater = setTimeout(fit, COUNT_MS + 60); // the number may still be counting up to more digits
    const n = streakOf(s, now);
    $('[data-streak]').textContent = n > 0 ? `${n} ${n === 1 ? 'Tag' : 'Tage'} in Folge` : 'Heute noch keine Punkte';
    btn.setAttribute('aria-label', `${s.nick}, heute ${fmt(t.day)} Punkte. Name ändern und Punkte ansehen`);
  }

  // ---------- card ----------
  const isOpen = () => !card.hidden;
  let rankAt = 0;
  async function showRank() {
    if (!enabled() || Date.now() - rankAt < RANK_MS) return;
    const r = await fetchBoard('week');
    rank.hidden = !(r.ok && r.me);
    if (rank.hidden) return;
    rankAt = Date.now();
    rank.querySelector('span').textContent = `Platz ${fmt(r.me.rank)} von ${fmt(r.total)} diese Woche`;
  }
  function open() {
    hideHint();
    render();
    msg.textContent = '';
    input.removeAttribute('aria-invalid');
    input.value = load().nick;
    card.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    // With a mouse or keyboard the name can be typed at once; on a phone the keyboard waits for a tap into the field.
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      input.focus({ preventScroll: true });
      if (DEFAULT_NICK.test(input.value)) input.select();
    } else card.focus({ preventScroll: true });
    showRank();
  }
  function close(backToChip) {
    if (!isOpen()) return;
    card.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    if (backToChip) btn.focus({ preventScroll: true });
  }
  btn.addEventListener('click', () => (isOpen() ? close(true) : open()));
  // The tap that closes the card does nothing else: on the wall almost every spot outside is a link into a game.
  let swallow = false;
  document.addEventListener('pointerdown', (e) => {
    if (!hint.contains(e.target)) hideHint();
    swallow = isOpen() && !e.target.closest('.mine, .topbar, .back');
    if (!host.contains(e.target)) close(false);
  }, true);
  document.addEventListener('click', (e) => {
    if (!swallow || e.detail === 0) return; // detail 0 = keyboard
    swallow = false;
    e.preventDefault();
    e.stopPropagation();
  }, true);
  document.addEventListener('focusin', (e) => { if (!host.contains(e.target)) close(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    hideHint();
    if (isOpen()) { e.stopPropagation(); close(true); }
  });
  bindNickForm({ form: $('.me-form'), input, msg });

  // ---------- the one-time hint ----------
  let hintTimer = 0;
  function hideHint() { clearTimeout(hintTimer); hint.classList.remove('show'); }
  function showHint() {
    const s = load();
    if (document.hidden || isOpen() || s.hintSeen || !DEFAULT_NICK.test(s.nick)) return;
    s.hintSeen = true;
    save(s);
    hint.textContent = HINT;
    hint.classList.add('show');
    hintTimer = setTimeout(hideHint, 9000);
  }
  hint.addEventListener('click', open);
  if (!play) hintTimer = setTimeout(showHint, 900);

  // ---------- people online ----------
  onPresence((p) => {
    const n = p ? p.online : 0;
    online.hidden = n < 2;
    online.querySelector('b').textContent = n < 2 ? '' : fmt(n);
    here.hidden = n < 1;
    here.classList.toggle('many', n > 1);
    here.querySelector('span').textContent = n > 1 ? `${fmt(n)} online` : n === 1 ? 'Du bist gerade allein hier' : '';
  });

  render();
  flush().then((r) => { if (r && r.sent) render(); }); // the server may have replaced the name
  addEventListener(NICK_EVENT, render);
  addEventListener('storage', (e) => { if (e.key === 'arcade:v1') render(); });
  return { render, close: () => close(false) };
}
