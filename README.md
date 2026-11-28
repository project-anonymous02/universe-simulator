# Cosmos Lab — Universe Simulator

An interactive, browser-based gravitational sandbox built with React, TypeScript and Three.js. The initial release focuses on a stable foundation: deterministic scenarios, softened Newtonian N-body gravity, a 3D renderer, object inspection, and live physics controls.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Requires Node.js 20.19+ (Node 22 recommended).

## Commands

- `npm run typecheck` — strict TypeScript checks
- `npm test` — deterministic physics unit tests
- `npm run build` — production bundle

## Current capabilities

- Solar-system and procedural spiral-galaxy scenarios
- Interactive 3D scene with pointer-drag orbit, wheel zoom and click-to-inspect
- Newtonian pairwise gravity with Plummer softening
- Velocity-Verlet integration with bounded time steps
- Adjustable gravity and simulation speed
- Optional Hubble-like positional expansion (illustrative model)
- Object trails, telemetry, black-hole visual markers and runtime insertion
- Responsive desktop and mobile control layouts

## Architecture

```text
src/
  physics/       Pure simulation domain: vectors, deterministic random, scenarios, integrator
  rendering/     Three.js scene lifecycle, input, geometry and rendering
  ui/            React application state, controls, telemetry and responsive styling
```

The physics layer is independent of Three.js and React so it can be tested without a browser or GPU. Rendering owns GPU resources and explicitly disposes geometries, materials, observers and event listeners. React owns user-facing controls and publishes snapshots to the renderer.

## Physics model and limitations

The integrator uses velocity-Verlet and Plummer softening. The current force solver is direct O(N²), suitable for small educational systems rather than millions of stars. Bodies use normalized, arbitrary units; the scenario is not calibrated to real astronomical ephemerides. The expansion switch applies a simple position-proportional drift and is **not** a solution of the Friedmann equations. Black-hole rings are visual cues; relativistic lensing, accretion hydrodynamics, stellar evolution, collisions and general relativity are not implemented yet.

## Roadmap

1. Barnes–Hut octree for larger N-body scenes
2. Camera target/pan and object-follow mode
3. Collision detection, merge/accretion and conservation diagnostics
4. GPU instancing and shader-based star fields / accretion disks
5. Cosmology panel with scale factor, Hubble parameter and configurable FLRW models
6. Save/load scenarios and deterministic replay
7. Accessibility, performance profiling and browser-device QA

## License

MIT
