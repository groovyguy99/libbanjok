# Build 0.4: independent original-state runtime

This is a playable, expanded partial port, not the complete requested libsm64 equivalent.

## What executes

103 original init/update/end state entries are registered. 480 extracted move/helper bodies are verified against the pinned decompilation. An additional 162 support bodies are checked separately. These counts describe source extraction; they do not certify every dependency, branch or environmental interaction.

The port runs original dispatch, animation clock/markers and duration scaling, stick zones, input gates, yaw/pitch/roll, ability tests, timers, invulnerability, fall damage, flap queues, rebound tables, resource caps/consumption, air depletion/recovery and drowning callbacks. The normal, no-gravity, gravity-only, constant-velocity and climbing physics paths are selected according to the original mode.

Normal-form coverage includes ground movement, jump/fall/landing, crouch, skid, attacks, eggs, Talon Trot, Wonderwing, flight takeoff/flapping/Beak Bomb and crash/recoil, swimming/diving/surfacing, climbing/exits, Shock Spring, wading boots, Turbo Trainers, damage, splat and death.

Termite, pumpkin, walrus, crocodile and bee have their original movement, jump/fall, hurt/death and bounce callbacks compiled. Crocodile bite/eating and bee flight are included. Original models for all six forms and 113 decoded animation clips are available in the independent renderer. Selecting a form resets resources and bypasses Mumbo's scripted transformation sequence.

## Evidence

- Native tests cover existing movement/attacks and the added water, flight, climbing, spring, damage and reset paths.
- Transformation tests exercise all five forms through walking, jumping, landing, hurt/death; crocodile bite and bee flight are also exercised.
- Original air tests verify depletion, surface recovery and the original drowning state.
- Chromium direct-file Wasm tests check movement chains, hit/resource timing, six rendered models, supported transitions, and submission of all 113 clips without JavaScript errors. Clip submission is not a visual approval of every animation.
- 36,000 randomized flat-host ticks across all six forms passed AddressSanitizer and UndefinedBehaviorSanitizer. LeakSanitizer was disabled because the container cannot inspect process tasks; no leak-test claim is made.
- A separate C executable runs the library without the browser. Windows DLL/client are cross-built and inspected, not executed on Windows here.
- Source hashes and exact coverage are in generated/states/coverage.json and research/*provenance.json.

## Compatibility adjustments

Move excerpts remove file-local static linkage and ignored bastick_getZone arguments. func_802A716C explicitly returns its original mapped-speed expression (the decompilation omitted return). The camera vector argument &D_8037D338 becomes D_8037D338, retaining its address with a valid pointer type. item_adjustByDiffWithHud explicitly returns the original item_adjustByDiff result. Host func_80294684 and func_802FAFE8 signatures expose the value expected by their original callers, whose decompiled definitions were void. The crocodile post-draw callback uses an opaque third pointer consistently with its actual callback definition. Original Flap Flip function-address behavior and bee pointer comparisons remain present.

## Host boundary and limitations

The API is a singleton, one thread, 30 ticks/second in native BK units, Y up. Input, camera aim, water surface, floor/wall contacts and poles come from the receiving host. The original air-resource constant remains 60 units/second and 3600 units full, independently of host tick frequency.

The demo's substepped box/pool/pole collision, target behavior, projectile travel, camera and geometry interpolation are new host code. Full original collision/material semantics, slopes, dangerous surfaces, map hazards, object actors and trigger ordering are not implemented. The world is deliberately a simple test scene. Model blending, joint adjustments, particles, material/LOD geometry and post-draw carried food are incomplete. Inspecting model screenshots is not an original-game rendering comparison.

Original sound/music/rumble/particle/camera calls queue host requests; original audio is not played. Resource and air logic now use original functions, but save-progress/cheats/map state are host defaults. The full original interrupt system is absent; drowning has an explicit host interrupt route. Damage source and amount selection are host policy. The demo leaves respawn/reset to R after death.

Mumbo sequences, scripted transformations, walrus sled gameplay, complete transformed water/map interactions, carry/throw, dialogue, collections/cutscenes, minigames and all actor interactions are unfinished. Unsupported original transitions latch an error; unsupported explicit requests are rejected. No retail receiving game has been integrated. No original-game frame-by-frame comparison has established complete movement fidelity. Windows execution remains unverified.

## Reproduction

Run tools/build_states.py, tools/test_states.py, tools/test_extended_states.py, tools/test_transformations.py, tools/test_air.py, tools/verify_original_sources.py and tools/verify_support_sources.py. Supply a Zig executable to build_states.py for Windows/Wasm. npm install && npm run build:demo rebuilds the self-contained HTML from the included model/animation JSON and Wasm. Test scripts and evidence are included. No raw ROM is included.

Pinned decompilation: n64decomp/banjo-kazooie e8d31fa53645616fcac6e051543222b973a2edb0. Parser: noclip.website fd973ff240233c63883750a557c62baf6ff2a6c7. Upstream source/license and third-party notices are included. New-code licensing does not cover game assets.
