// What a player has reached and what is missing to the next step, as short German texts (CONTRACT.md "Round 3").
// Pure code (no DOM, no storage), used by the wall, the line after a run and the leaderboard page.
import { TIER_NAMES, tierFor, bestOf, starsOf, varietyOf } from './points.js';
import { fmt } from './nav.js';

/** Stars and endless medal of one game. `game` comes from loadRegistry() (with tiers and levels where known). */
export function progressOf(state, game, now) {
  const b = bestOf(state, game.id, now);
  const tiers = Array.isArray(game.tiers) ? game.tiers : [];
  const max = 3 * (game.levels || 0);
  const all = starsOf(state, game.id);
  // The thresholds may have moved since the medal was won: a medal stays, a record that is worth more now counts.
  const tier = Math.max(b.tier, tierFor(b.score, tiers));
  const at = tiers[tier + 1];
  return {
    stars: max ? Math.min(all, max) : all, max, tier, medal: tier < 0 ? '' : TIER_NAMES[tier], score: b.score,
    next: at === undefined ? null : { name: TIER_NAMES[tier + 1], at, missing: b.score === null ? null : Math.max(0, at - b.score) },
    any: all > 0 || tier >= 0 || b.score !== null,
  };
}

/** "Rekord 5.400 · noch 2.600 bis Gold" */
export function recordText(p) {
  if (!p.next && p.tier >= 0 && p.score === null) return 'Alle Medaillen geholt';
  const goal = !p.next ? (p.tier >= 0 ? 'alle Medaillen geholt' : '')
    : p.next.missing === null ? `${p.next.name} ab ${fmt(p.next.at)}` : `noch ${fmt(p.next.missing)} bis ${p.next.name}`;
  const have = p.score !== null ? `Rekord ${fmt(p.score)}` : p.medal ? `${p.medal} geholt` : 'Noch kein Rekord';
  return goal ? `${have} · ${goal}` : have;
}

/** The bonus for different games on one day: "Heute 2 von 3 Spielen, dann +20 Punkte" */
export function varietyText(v) {
  return v.goal ? `Heute ${v.played} von ${v.goal} Spielen, dann +${v.pts} Punkte` : `Heute ${fmt(v.played)} Spiele, alle Boni geholt`;
}

const starWord = (n) => (n === 1 ? '1 Stern' : `${n} Sterne`);

function levelText(state, events, msg, game) {
  const have = ((state.stars || {})[game.id] || {})[msg.level] || 0;
  const fresh = events.find((e) => e.kind === 'stars');
  if (fresh) return have < 3 ? [fresh.text, `noch ${starWord(3 - have)}`] : [fresh.text];
  if (!have) return [`Level ${msg.level} noch offen`];
  return [have < 3 ? `noch ${starWord(3 - have)} in Level ${msg.level}` : 'schon alle 3 Sterne'];
}

function endlessText(before, state, events, msg, game, now) {
  const old = bestOf(before, game.id, now);
  const p = progressOf(state, game, now);
  const tiers = Array.isArray(game.tiers) ? game.tiers : [];
  const medal = events.find((e) => e.kind === 'endless');
  // the next medal that would bring points today
  const t = Math.max(tierFor(msg.score, tiers), tierFor(old.dayScore, tiers));
  const goal = tiers[t + 1] === undefined ? [] : [`noch ${fmt(tiers[t + 1] - msg.score)} bis ${TIER_NAMES[t + 1]}`];
  if (medal) return [medal.text.split(' ')[0], ...goal];
  if (old.score !== null && msg.score > old.score) return ['neuer Rekord', ...goal];
  if (old.dayScore === null) return goal;
  if (msg.score > old.dayScore) return ['Bestwert heute', ...goal];
  if (msg.score === old.dayScore) return goal;
  return [`noch ${fmt(old.dayScore - msg.score)} bis zum Bestwert heute`];
}

/**
 * The line after a run, in small pieces: { pts, why: [..], more: [..] }. `why` = what the run brought or what was
 * missing, `more` = bonuses in the points and the way to the next bonus. `before`/`state` = the state around applyResult.
 */
export function runLine({ before, state, events, msg, game, now }) {
  const pts = events.reduce((n, e) => n + (Number(e.pts) || 0), 0);
  let why = [];
  if (msg.mode === 'level' && Number.isInteger(msg.level)) why = levelText(state, events, msg, game);
  else if (msg.mode === 'endless' && Number.isFinite(msg.score)) why = endlessText(before, state, events, msg, game, now);
  else return { pts: 0, why: msg.mode === 'free' ? ['Freies Spiel, ohne Punkte'] : [], more: [] }; // broken message: no line
  const more = [];
  for (const e of events) {
    if (e.kind === 'daily2x') more.push('Spiel des Tages: doppelt');
    if (e.kind === 'streak') more.push(`${e.text} +${fmt(e.pts)}`);
    if (e.kind === 'variety') more.push(`${e.text} +${fmt(e.pts)}`);
  }
  const v = varietyOf(state, now);
  if (v.goal) more.push(varietyText(v));
  return { pts, why, more };
}

/** Medal picture (SVG) for a tier 0..4; the name of the medal always stands next to it or in the label. */
const METAL = [['#d08a4e', '#8f5524'], ['#c9d0d8', '#7d8791'], ['#ffcb2e', '#a87400'], ['#a7e3dc', '#3d8a86']];
export function medalSvg(tier) {
  if (tier >= 4) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#7fd4ff" stroke="#1c6fa8" stroke-width="1.8" stroke-linejoin="round" d="M7 4h10l4.5 6L12 21 2.5 10z"/><path fill="none" stroke="#1c6fa8" stroke-width="1.4" stroke-linejoin="round" d="M2.5 10h19M8.5 10L12 4l3.5 6L12 21z"/></svg>';
  }
  const [fill, line] = METAL[Math.max(0, tier)];
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#d7263d" d="M6 2h5l2.5 8h-5z"/><path fill="#2e6bd6" d="M18 2h-5l-2.5 8h5z"/><circle cx="12" cy="15" r="6.8" fill="${fill}" stroke="${line}" stroke-width="1.8"/><path fill="${line}" d="M12 10.9l1.25 2.6 2.85.4-2.05 2 .5 2.85L12 17.4l-2.55 1.35.5-2.85-2.05-2 2.85-.4z"/></svg>`;
}
