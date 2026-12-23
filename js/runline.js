// The slim line after a run (CONTRACT.md "Round 3"): "+2 Punkte · noch 1.300 bis Bronze".
// Beside the game when there is room: two or three short rows under the name chip. Otherwise it hangs on the edge of the game
// window as one row of 24 px, clear of the game's buttons and headlines, and shows its pieces one page after the other.
// It never takes taps.
import { fmt } from './nav.js';

const BESIDE_MIN = 220;    // free strip beside the game that is wide enough for the line
const START_MS = 400;      // the game reports first and puts its end card up right after that
const BESIDE_MS = 6000;
const PAGE_MS = [3400, 2800]; // first page, every further page
const READ_MS = 1200;      // a tap into the game does not send the line away before that
const HIGH = 24;           // height of the line on the edge of the game, and the least it can do with
const THIN = 18;
const CORNER = 58;         // the games leave this much free at the top left for the back button

export function initRunLine(frame) {
  const el = document.getElementById('runline');
  const box = frame.parentElement; // the game window
  let timer = 0, watch = 0, since = 0, over = false;

  const hide = () => { clearTimeout(timer); clearInterval(watch); el.classList.remove('show'); frame.style.transform = ''; since = 0; };
  const plan = (fn, ms) => { clearTimeout(timer); timer = setTimeout(fn, ms); };

  function row(pieces, first) {
    const r = document.createElement('span');
    r.className = 'row';
    pieces.forEach((p, i) => {
      if (i) r.append(' · ');
      const n = document.createElement(first && i === 0 ? 'b' : 'span');
      n.textContent = p;
      r.append(n);
    });
    return r;
  }

  // As many pieces per page as fit side by side; a page never breaks inside a piece.
  const pen = document.createElement('canvas').getContext('2d');
  function pages(pieces) {
    const css = getComputedStyle(el);
    pen.font = `900 ${css.fontSize} ${css.fontFamily}`; // a little wider than the real text, so it always fits
    const max = box.clientWidth - CORNER - 8 - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight);
    const out = [];
    for (const p of pieces) {
      const cur = out[out.length - 1];
      if (cur && pen.measureText([...cur, p].join(' · ')).width <= max) cur.push(p); else out.push([p]);
    }
    return out;
  }

  // How many pixels at this edge (at most HIGH) hold no button and no headline of the game? Known only for games built
  // from page elements; a game that draws them itself counts as free.
  function room(edge) {
    let free = HIGH;
    try {
      const doc = frame.contentDocument, w = box.clientWidth, h = box.clientHeight;
      const y0 = edge === 'top' ? 0 : h - HIGH, y1 = y0 + HIGH;
      for (const n of doc.querySelectorAll('button, a[href], [role="button"], h1, h2')) {
        const r = n.getBoundingClientRect();
        if (r.width < 2 || r.bottom <= y0 || r.top >= y1 || r.right <= CORNER || r.left >= w - 8) continue;
        if (n.checkVisibility && !n.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
        const x = (Math.max(r.left, CORNER) + Math.min(r.right, w - 8)) / 2, y = (Math.max(r.top, y0) + Math.min(r.bottom, y1)) / 2;
        const hit = doc.elementFromPoint(x, y);
        if (hit && hit !== n && !n.contains(hit) && !hit.contains(n)) continue; // lies behind something else
        free = Math.min(free, Math.max(0, Math.floor(edge === 'top' ? r.top : h - r.bottom)));
      }
    } catch { /* other origin */ }
    return free;
  }
  // The upper edge if it is free, else the lower one, else the better one with a thinner line. If buttons stand close to
  // both edges, the game moves down by a few pixels into its own lower margin and the line becomes a bar above it.
  function place() {
    const top = room('top'), low = top < HIGH ? room('bottom') : 0;
    const best = Math.max(top, low);
    const bar = best < THIN && top + low >= THIN;
    const h = bar ? Math.min(HIGH, top + low) : best >= THIN ? best : HIGH;
    el.classList.toggle('low', !bar && low > top);
    el.classList.toggle('bar', bar);
    el.style.setProperty('--h', `${h}px`);
    frame.style.transform = bar ? `translateY(${h - top}px)` : '';
  }

  function show({ pts, why, more }) {
    const pieces = [...(pts > 0 ? [`+${fmt(pts)} Punkte`] : []), ...why];
    if (!pieces.length && !more.length) return;
    hide();
    plan(() => start(pieces, more), START_MS);
  }

  function start(pieces, more) {
    over = innerWidth - box.getBoundingClientRect().right - 36 < BESIDE_MIN;
    el.classList.toggle('over', over);
    const home = over ? box : document.body;
    if (el.parentElement !== home) home.append(el);

    if (!over) {
      el.replaceChildren(...[pieces, ...more.map((m) => [m])].filter((x) => x.length).map((x, i) => row(x, i === 0)));
      void el.offsetWidth; // restart the slide-in
      el.classList.add('show');
      since = performance.now();
      plan(hide, BESIDE_MS);
      return;
    }
    const list = [...pages(pieces), ...more.map((m) => [m])];
    let i = 0;
    const turn = () => {
      if (i >= list.length) { hide(); return; }
      el.replaceChildren(row(list[i], i === 0));
      place();
      if (i === 0) {
        void el.offsetWidth;
        el.classList.add('show');
        since = performance.now();
        watch = setInterval(place, 400); // the end card may still be building up, or the next run may bring its buttons
      }
      plan(turn, PAGE_MS[i ? 1 : 0]);
      i++;
    };
    turn();
  }

  // The next run begins under the line: away with it, but not before the first words could be read. (A tap in the
  // moment before the line shows is nearly always the last one of the old run, so it does not count.)
  function leave() {
    if (!since || !over) return;
    plan(hide, Math.max(0, READ_MS - (performance.now() - since)));
  }
  return { show, leave };
}
