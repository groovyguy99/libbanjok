> Historical build-0.2 report. For the current original-state runtime, read ORIGINAL_STATE_PORT.md.

# Second-pass investigation and practical outcome

## Result

An independent host now displays the real Banjo-Kazooie model and original clips on new geometry while running several original physics/support functions through a native/Wasm boundary. This establishes asset and limited simulation portability. It does not establish full character portability. The complete original character controller remains unfinished.

## Source projects inspected

1. **n64decomp/banjo-kazooie**, pinned to `e8d31fa53645616fcac6e051543222b973a2edb0`.
   https://github.com/n64decomp/banjo-kazooie
2. **HarbourMasters/Lighthouse**, pinned to `4e8dfd23c64b143eb93ae9ee9fbae832cae2a2ef`.
   https://github.com/HarbourMasters/Lighthouse
3. **magcius/noclip.website**, pinned to `fd973ff240233c63883750a557c62baf6ff2a6c7`.
   https://github.com/magcius/noclip.website
4. **MittenzHugg/bk_asset_tool**, pinned to `280a9be0c750698e3bd3b51746a008e945ae3116`.
   https://github.com/MittenzHugg/bk_asset_tool

## Why the native port matters, and why it is not already libbanjo

Lighthouse provides native implementations and modern rendering/runtime infrastructure. Its CMake target is the full executable, with libultraship, Torch, graphics/audio libraries, resource extraction, platform services and whole-game code. It does not present a ready-made independent player library. Reusing its full runtime would preserve more behavior, but would also carry the surrounding game engine. A test that simply ran Lighthouse or Banjo: Recompiled in another window would not prove the character was extracted.

The current sandbox therefore does not embed or launch either port. Lighthouse remains a useful reference for native ABI and engine fixes, not an implemented backend in this deliverable.

## Player code boundary

The original `src/core2/bsmethods.c` table provides initialization, update, end and interrupt callbacks. The audit records 154 entries across 45 implementation files. A lexical scan identifies 464 unique external function references across those files. Ten names did not resolve in the C definition index; they may be macros, signatures outside the scanner's pattern, or other non-indexed definitions. These counts are not an exhaustive compiler dependency closure.

Additional dependencies include globals and data tables, animation controllers, input zones, ability gating, ground/material classification, actor/projectile systems, camera state, world flags, progress, sound sources, particles, player markers and map-specific transitions.

Examples inspected:

- `bs/jump.c` chooses jump variants from the previous state, climb state and water state; animation subranges and markers drive transitions. It also handles release-to-cut-jump gravity. A single initial velocity does not reproduce this state.
- `bs/bFlip.c` launches on an animation marker and changes gravity, terminal velocity, yaw and animation duration. Those event dependencies must be preserved.
- `bs/bShock.c` depends on spring-pad contact, animation subranges, temporary model displacement and sound-source lifetime.
- `bs/bFly.c`, `bs/bTrot.c`, and `bs/bWhirl.c` include mode-specific transitions and resource behavior; merely triggering their animation clips is insufficient.
- `ba/physics.c` computes intended movement. It relies on slope/material responses and does not by itself implement the complete character-vs-world collision pipeline.
- `modelappendages.c` controls visible Kazooie parts, eyes, shoes and other mesh variants. Rendering all branches together produces incorrect overlapping parts. The demo includes explicit simplified selector handling based on these rules.

## Assets and renderer

The supplied ROM matches the known US 1.0 SHA-1. The asset table is at ROM offset 0x5E90, with 5,575 entries including the terminal entry. Each record uses big-endian offsets and flags. Compressed records use Rare's 0x1172 signature, an uncompressed length and raw deflate stream.

The extractor validated 133 directly referenced character asset records. Of these, 107 animation records were decoded. This selection does not cover every indirect dependency or the full sound engine.

Noclip's BK geometry parser provides display-list decoding, textures, mesh-node hierarchy and bone setup. The independent exporter produced 5,184 staged vertices, 5,883 indices, 19 decoded textures and a 63-bone high-detail model. Staged vertices include unused or duplicated data; these are parser output counts, not an optimized mesh specification.

Animation data consists of per-bone rotation/scale/translation tracks with packed keyframe times and fixed-point values. The demo samples these tracks linearly and composes the hierarchy around original bone offsets. It uses a simplified WebGL shader and mesh-selector logic. It does not implement every original material, blending, animation transition, effect or event rule.

## What was actually extracted into executable C

Three complete support modules are compiled with adapter headers: invulnerability, state timers and fall-damage tracking. The original normal/no-gravity/gravity-only integration functions are retained. The yaw-vector function is retained. Bridge functions supply time, position and basic environment state; no original move-state callbacks execute in this sandbox.

The flat normal integration test uses a host-selected drag coefficient of 0.29, grounded in the material table in `commonParticle.c`. It is not a complete material lookup. Slope queries explicitly report no slope. Foreign-world collision is a newly written swept-substep AABB test, not original BK collision response.

## What remains before a full libsm64-style claim

The principal next task is a compiler-derived dependency closure followed by a real original state dispatcher, animation/event controller, original collision-response semantics, actor/projectile and damage interfaces, resources/abilities, complete audio extraction/playback, original swimming/flight/climbing, pads, transformations and death/respawn behavior. Every imported dependency needs either its original implementation or a deliberately defined host contract. Silent dummy returns would create a superficially runnable but incorrect controller.

The native Windows DLL has been cross-built but not executed on Windows. It exposes the extracted probe, not a finished all-moves character API. An actual receiving-game integration needs its own geometry/material/object/input/audio/render adapters.

## Test evidence and limits

`browser-tests.json` records automated tests against the generated offline HTML using Chromium with software WebGL on Linux. These checks exercise the new sandbox's basic flow. They do not compare movement traces to an original console/game reference, validate all combat timing, or visually approve every animation.

`tests/probe.c` checks source-extracted core functions independently. Windows binary format inspection confirms a PE32+ DLL; it does not substitute for native Windows execution.

The deliverable is useful as an integration research test. The requested full original character library has not been achieved in this pass.
