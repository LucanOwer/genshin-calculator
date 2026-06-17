# genshin-calculator

A clean, easy to use Energy Recharge calculator for Genshin Impact, built to grow
into a full team builder (recommended weapons, recommended team comps) without a
rewrite. It aims to do what the KQM energy sheet does, with a real front end.

## Quick start

```bash
npm install
npm run dev        # start the web app (http://localhost:1420)
npm run build      # production build into dist/
npm test           # run the calc engine unit tests
```

Requires Node 20+. Desktop builds (Tauri) also need Rust, see below.

## Architecture

The app is built as three independent layers so the hard part (the maths) can be
tested on its own and the UI can change freely. The energy calculator is just the
first feature built on this stack; damage, reactions, and recommendations reuse
the same engine.

```
src/
  core/        Calc engine. Pure TypeScript, NO React or data-source imports.
    types.ts            Shared domain types (Element, StatKey, ParticleType).
    StatSheet.ts        Accumulates stat contributions, resolves final stats.
    energy/
      ParticleSource.ts     One particle/orb source and its base energy.
      FlatEnergySource.ts   Non-particle energy (kills, refunds, constellations).
      EnergyCalculator.ts   Required ER, energy generated, surplus per rotation.
      *.test.ts             Vitest unit tests for the maths.

  data/        Game data layer. Characters, weapons, artifacts (later).
    Character.ts          Character class (identity, burst cost, default rotation).
    characters/           One file per character, registered in index.ts.

  ui/          React components. Allowed to import core and data, never the reverse.
    EnergyCalculator.tsx  First vertical slice screen.
    components/           Small reusable pieces (Card, NumberField, ParticleRow).
```

### Why layered, and the one rule

`core` must never import from `ui` or `data`. This keeps the engine portable and
unit-testable, and means a recommendation feature is "run the engine in a loop
over candidate weapons/teams and rank the results", not a new system.

## The energy model (current)

Deterministic, matching the shape of the KQM sheet:

- Particle base values: same element 3.0, off element 1.0, non-elemental 2.0.
  Orbs are 3x. Off-field collection in a 4 person party gets 60%.
- Energy generated per rotation = Energy Recharge multiplier x (particle base +
  scalable flat energy) + fixed flat energy.
- Required ER is the minimum percent that fills the burst cost, floored at 100%.

Not yet modelled: particle fluid dynamics, wasted overflow past a full burst,
and exact per-character favonius/funnel timing. These are planned refinements.

## Roadmap

1. (done) Energy calc on a generalised stat model, Cyno as the first character.
2. Import real character/weapon/artifact data (genshin-db or Dimbreath data)
   instead of hand-authored stubs.
3. Enka.Network import: type a UID, pull your real characters and gear.
4. Buff/conditional system: teammate buffs, passives, weapon and artifact effects.
5. Damage + reactions: full KQM-sheet replacement.
6. Recommendations: best weapon and best team comp, by running the engine over
   candidates and ranking.

## Desktop builds (Tauri)

The app is a static web build, so it runs in any browser and deploys free to
GitHub Pages or Vercel. For a native desktop app we will wrap it with Tauri v2
(roughly a 5 MB binary, much smaller than Electron). That needs the Rust
toolchain installed; it is not set up yet to keep the web path zero-friction.
