// differences.js — deals a level: picks props far enough apart, then
// mutates the right-hand plate only. A difference records both centres
// (x,y on the left plate, x2,y2 on the right) so a moved prop can be
// clicked where it stands in either picture.

import { PANEL_W, PANEL_H } from './config.js';
import { MIRRORABLE } from './props.js';
import { SCENES } from './scenes.js';
import { makeRng, shuffled, pick } from './random.js';

const MIN_GAP = 90; // centres of two differences stay this far apart

function farFromAll(x, y, spots, gap) {
  return spots.every((s) => Math.hypot(s.x - x, s.y - y) >= gap);
}

function chooseType(rng, prop, detailShare) {
  const roll = rng();
  if (roll < detailShare) return 'detail';
  const loud = ['recolor', 'vanish', 'move', 'resize'];
  if (MIRRORABLE.has(prop.kind)) loud.push('mirror', 'mirror');
  return pick(rng, loud);
}

export function dealLevel(sceneIndex, diffCount, detailShare, seed) {
  const rng = makeRng(seed);
  const scene = SCENES[sceneIndex];
  const leftProps = scene.props.map((prop) => ({ ...prop }));
  const rightProps = scene.props.map((prop) => ({ ...prop }));
  const differences = [];
  const centres = [];

  // One "appeared" guest per level at most, placed in open space.
  let appearUsed = false;

  const candidates = shuffled(rng, leftProps.map((_, i) => i));
  for (const index of candidates) {
    if (differences.length >= diffCount) break;
    const prop = leftProps[index];
    if (!farFromAll(prop.x, prop.y, centres, MIN_GAP)) continue;

    let type = chooseType(rng, prop, detailShare);
    // Occasionally swap a loud type for an appearance elsewhere.
    if (!appearUsed && differences.length > 0 && rng() < 0.3) type = 'appear';

    const diff = {
      id: differences.length,
      type,
      kind: prop.kind,
      x: prop.x,
      y: prop.y,
      x2: prop.x,
      y2: prop.y,
      r: Math.max(32, prop.s * 0.66),
      found: false,
    };
    const twin = rightProps[index];

    if (type === 'recolor') {
      twin.c = (twin.c + 3) % 6;
    } else if (type === 'detail') {
      twin.v = twin.v ? 0 : 1;
    } else if (type === 'vanish') {
      twin.hidden = true;
    } else if (type === 'resize') {
      twin.s = Math.round(twin.s * (rng() < 0.5 ? 1.45 : 0.62));
      diff.r = Math.max(diff.r, twin.s * 0.66);
    } else if (type === 'mirror') {
      twin.flip = twin.flip ? 0 : 1;
    } else if (type === 'move') {
      const dx = (rng() < 0.5 ? -1 : 1) * (40 + rng() * 18);
      const dy = (rng() - 0.5) * 30;
      twin.x = Math.min(PANEL_W - 44, Math.max(44, twin.x + dx));
      twin.y = Math.min(PANEL_H - 44, Math.max(44, twin.y + dy));
      diff.x2 = twin.x;
      diff.y2 = twin.y;
    } else if (type === 'appear') {
      const spot = findOpenSpot(rng, leftProps, centres);
      if (!spot) {
        // No open space for a guest: fall back to recolouring this
        // prop instead of dealing a short level.
        diff.type = 'recolor';
        twin.c = (twin.c + 3) % 6;
        differences.push(diff);
        centres.push({ x: diff.x, y: diff.y });
        continue;
      }
      const guest = {
        kind: pick(rng, scene.props).kind,
        x: spot.x,
        y: spot.y,
        s: 52 + Math.round(rng() * 18),
        c: Math.floor(rng() * 6),
        v: rng() < 0.5 ? 1 : 0,
        flip: 0,
      };
      rightProps.push(guest);
      diff.kind = guest.kind;
      diff.x = guest.x;
      diff.y = guest.y;
      diff.x2 = guest.x;
      diff.y2 = guest.y;
      diff.r = Math.max(32, guest.s * 0.66);
      appearUsed = true;
    }

    differences.push(diff);
    centres.push({ x: diff.x, y: diff.y });
    if (diff.x2 !== diff.x || diff.y2 !== diff.y) {
      centres.push({ x: diff.x2, y: diff.y2 });
    }
  }

  return { leftProps, rightProps, differences };
}

function findOpenSpot(rng, props, centres) {
  for (let tries = 0; tries < 160; tries++) {
    const x = 56 + rng() * (PANEL_W - 112);
    const y = 56 + rng() * (PANEL_H - 112);
    if (!farFromAll(x, y, centres, MIN_GAP)) continue;
    if (!farFromAll(x, y, props, 66)) continue;
    return { x: Math.round(x), y: Math.round(y) };
  }
  return null;
}

// Which unfound difference (if any) a click at plate coordinates hits.
// Either centre counts, so moved props answer to both of their homes.
export function hitTest(differences, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const diff of differences) {
    if (diff.found) continue;
    const d = Math.min(
      Math.hypot(diff.x - x, diff.y - y),
      Math.hypot(diff.x2 - x, diff.y2 - y),
    );
    if (d <= diff.r && d < bestDist) {
      best = diff;
      bestDist = d;
    }
  }
  return best;
}
