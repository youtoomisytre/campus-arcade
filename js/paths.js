// Resolves URLs relative to the hub folder (works in dev under /@fs/... and from a GitHub Pages sub-folder).
import { GAMES } from '../data/games.js';

const isDeploy = () => typeof window !== 'undefined' && window.ARCADE_DEPLOY === true;

/** URL of a game's index.html: game.path in dev, g/<id>/index.html in the deploy folder. */
export function gameUrl(game) {
  return isDeploy() ? `g/${game.id}/index.html` : game.path;
}
export const coverUrl = (id) => `assets/covers/${id}.jpg`;
export const sideUrl = (id) => `assets/sides/${id}.jpg`;
export const playUrl = (id) => `play.html?g=${encodeURIComponent(id)}`;

/** Resolves true if the image loads, false otherwise (never shows a broken image). */
export function probeImage(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img.naturalWidth > 0);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

/** Registry with endless tiers from data/tiers/<id>.json where present (404 or bad JSON tolerated). */
export async function loadRegistry() {
  const tiers = await Promise.all(GAMES.map(async (g) => {
    try {
      const r = await fetch(`data/tiers/${g.id}.json`, { cache: 'no-cache' });
      if (!r.ok) return null;
      const j = await r.json();
      return Array.isArray(j.tiers) && j.tiers.length === 5 && j.tiers.every((n) => typeof n === 'number') ? j.tiers : null;
    } catch { return null; }
  }));
  return GAMES.map((g, i) => (tiers[i] ? { ...g, tiers: tiers[i] } : { ...g }));
}
