# Double Exposure — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/xuyesite/double-exposure-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/xuyesite/double-exposure-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Built for [make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

Two plates of the same scene, side by side. The second plate lies in
5–10 places: a lantern unlit, a fish turned around, a guest who was
never invited. Click a difference on either plate to ring it green on
both — before the clock runs out.

## Play

```sh
node serve.ts          # then open http://localhost:8080
```

No build step, no network, no assets: every prop is drawn in code and
every sound is synthesized with WebAudio. `game/index.html` also opens
directly in a desktop browser.

## What's in it

- **Six plates** — Lantern Festival, Aquarium Reef, Observatory Hill,
  Toy Workshop, Snow Cabin Village, Greenhouse Atrium. Difficulty
  rises three ways: more differences (5 → 10), less time per
  difference, and a growing share of quiet "detail" flips (lamp lit or
  dark, stripes, eyes) instead of loud colour swaps.
- **Seven kinds of lie** — recoloured, detail flipped, vanished,
  appeared, moved, resized, mirrored. Differences are dealt from a
  seed with guaranteed spacing, so replays never repeat a set.
- **Daily plate** — one date-seeded scene per day, identical for
  everyone who opens it that day.
- **Duo pass-and-play** — two players alternate taps on one mouse;
  every find and every mistake hands the turn over, most points wins.
- **True 2× lens** (`L`) — a magnifying inset sampled from the clean
  rendered frame, so it zooms the real pixels with no feedback.
- **Combo multiplier** — fast finds chain up to ×5 with a 12-second
  decay bar; the found-note climbs a pentatonic ladder as you streak.
- **Difference Codex** — a stamp album counting every kind of lie you
  have ever caught, persisted with stars/best scores in localStorage.
- Hints (`H`, gold pulse ring, score cost, cooldown), pause (`P`),
  wrong-tap time penalty with shake and red cross, win/lose
  settlements (stars, time bonus; pink dashed reveal on a loss).

## Structure

```
game/index.html        canvas shell (1280×720)
game/src/config.js     geometry, palette, difficulty curve, diff kinds
game/src/random.js     seeded RNG (daily plate, reproducible deals)
game/src/props.js      ~40 code-drawn props, each with a detail variant
game/src/scenes.js     six backdrops + prop placements
game/src/differences.js dealing, mutation, dual-centre hit testing
game/src/audio.js      WebAudio synth (combo ladder, win/lose stingers)
game/src/render.js     every screen; layout helpers shared with input
game/src/main.js       state, rules, modes, lens, staged screenshots
main.ts                hand-in: copies game/ + screenshots/, writes dossier
serve.ts               local static server (Node stdlib only)
vendor/makefun-game.ts kit library (unchanged)
screenshots/           four staged renders of the game itself
```

## Hand-in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed — see `LICENSE`.
