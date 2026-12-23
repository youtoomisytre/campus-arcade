// A small round face made from a nickname: the same name always gives the same face. Pure code, no picture service.
// The name itself never gets into the markup (only numbers do), so the result is safe for innerHTML.
import { hash32 } from './points.js';

const SKIN = ['#ff8a5c', '#5cc8ff', '#a78bfa', '#4fd1a5', '#ff7fa8', '#ffb020', '#7bd45c', '#6d9bff', '#ff6f61', '#3fc1c9'];
const INK = '#1d1b16';
const line = (d, w = 3.2) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot = (x, r = 3.4) => `<circle cx="${x}" cy="28" r="${r}" fill="${INK}"/>`;

const EYES = [
  dot(23) + dot(41),
  dot(23) + line('M36.5 28.5h9'),                                                  // wink
  line('M18.5 29.5q4.5-5.5 9 0') + line('M36.5 29.5q4.5-5.5 9 0'),                 // happy
  dot(23, 2.6) + dot(41, 2.6) + `<g fill="none" stroke="${INK}" stroke-width="2.6"><circle cx="23" cy="28" r="7.4"/><circle cx="41" cy="28" r="7.4"/><path d="M30.4 27q1.6-1.4 3.2 0"/></g>`, // glasses
  `<circle cx="23" cy="28" r="6" fill="#fff"/><circle cx="41" cy="28" r="6" fill="#fff"/>` + dot(24.4, 3) + dot(42.4, 3), // wide awake
  line('M18.5 27h9') + line('M36.5 27h9'),                                         // tired
];
const MOUTHS = [
  line('M23 41q9 8 18 0'),
  `<path d="M22 39.5h20q-1.5 11-10 11t-10-11z" fill="${INK}"/><path d="M26.5 48.4q5.5-3.8 11 0-2.4 2.1-5.5 2.1t-5.5-2.1z" fill="#ff6f61"/>`,
  line('M25 43.5h14'),
  line('M24 43.5q8 2.5 15-3.5'),
  `<ellipse cx="32" cy="44" rx="4" ry="4.8" fill="${INK}"/>`,
];

/** SVG markup of the face for a name. */
export function avatarSvg(name) {
  const h = hash32(`face:${name}`);
  const h2 = hash32(`more:${name}`);
  const skin = SKIN[h % SKIN.length];
  const eyes = EYES[(h >>> 8) % EYES.length];
  const mouth = MOUTHS[(h >>> 16) % MOUTHS.length];
  const cheeks = h2 % 3 === 0 ? '<g fill="#fff" opacity=".45"><circle cx="15.5" cy="37" r="3.6"/><circle cx="48.5" cy="37" r="3.6"/></g>' : '';
  return `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle cx="32" cy="32" r="32" fill="${skin}"/>${cheeks}${eyes}${mouth}</svg>`;
}
