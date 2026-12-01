Current build: 0.5. This file is the historical scope plan. Current coverage and limitations are in README.md and research/ORIGINAL_STATE_PORT_05.md.

Current build: 0.4. See research/ORIGINAL_STATE_PORT_04.md for current coverage.

> Build 0.3 update: 33 original state entries and 160 move/helper bodies now execute. This earlier scope plan remains incomplete; see research/ORIGINAL_STATE_PORT.md for current results.

# Intended full character runtime

## Scope and current status

All original BK player abilities remain in scope: walking/running, crouching, ordinary and variable-height jumps, Flap Flip, Feathery Flap, Rat-a-Tat Rap, Claw Swipe, Roll, Beak Barge, Beak Buster, Talon Trot, forward/backward eggs, Shock Spring, flight, Beak Bomb, Wonderwing, Wading Boots, Turbo Trainers, climbing, surface and underwater swimming. Support includes damage, invulnerability, health, air, eggs/feathers, timers, death, carrying/throwing, and collection animations. Original transformations (termite, pumpkin, crocodile, walrus, bee, washing machine) and their relevant special states must be tracked as part of completeness.

Those capabilities have source coverage in the snapshot; they are **not playable in the probe**. Some state entries are cutscene, minigame, or map-specific behavior. Porting them requires explicit host equivalents; preserving a state name is not implementing its behavior.

## Phase 1: source boundary and assets — started

Completed: pinned source snapshot, state/callback inventory, preliminary lexical dependency inventory, compiling original timer/invulnerability/fall-damage modules, isolated gravity function, verified ROM version, raw extraction of 133 directly referenced character assets.

Remaining: compiler-derived dependency closure; data/global dependencies; complete startup/reset order; original state dispatch; original physics modes; model/animation decoding; sound banks and indirect assets; N64 endian/pointer/ABI removal; source-grounded unit and angle conversions.

## Phase 2: foreign-world walking and jumping

Port original stand/walk/crouch/jump states with their real supporting systems. Animation timing must run even without rendering, since transitions depend on animation markers. Implement native model/animation presentation and a deterministic input/physics tick. Integrate original collision queries against test geometry. Do not silently replace needed engine calls with no-ops; unsupported paths must be surfaced during development.

Acceptance: animated Banjo-Kazooie moves in a standalone foreign scene with no BK map loaded. Verify input traces, acceleration, stopping, turning, jump apex/airtime and early-release jumps. Test floors, slopes, ceilings, edges, walls, moving platforms, and water boundaries.

## Phase 3: remaining abilities and combat

Expand through the state inventory. Attack volumes produce host events; host contacts provide damage/material/object semantics. Eggs need projectile entities and collision; Wonderwing and flight need inventory consumption. Pads, climbables, water, hazards, and boots/trainers need explicit environment data. Port health/air/death logic and transformation states. Verify original timing and outcomes with recorded original-game traces before declaring equivalence.

## Phase 4: reusable C ABI and first receiving game

Expose opaque runtime handles, held/pressed/released input, camera-relative controls, state snapshots, render geometry or skeleton output, audio/event queues, world collision queries, and object interaction events. Enforce one physics authority and explicit coordinate conversions. Decide whether original globals can be contained per instance or whether the first stable version is single-instance.

The host adapter must handle moving platforms, contacts, projectile spawns/hits, pickups, switches, damage, transitions, pause and cutscenes. Exporting a DLL alone does not make arbitrary games compatible. Decide camera ownership per host; camera extraction is its own system.

Acceptance: the same runtime build runs in the standalone scene and a selected receiving game. Test state-by-state movement, attacks, damage and resources, water and climbing, pad abilities, transformations, collision edge cases, and map transitions. Windows build, controller support, packaging, and reproducible asset import are required before giving the user a playable Windows test.

## Open implementation decisions

- First receiving game: not chosen; defer until the standalone runtime works.
- Renderer bridge: decoded skeleton/mesh and texture output versus an adapted N64 display-list renderer; inspect model format before committing.
- Collision: preserve original character query/response semantics over host-provided geometry; do not assume a generic capsule controller matches BK.
- Audio: decode/sample or preserve an adapted original mixer after inspecting dependencies.

No phase has a promised completion date. This checkpoint provides actual runnable extracted support code and a reproducible starting point; completing the above remains engineering work.
