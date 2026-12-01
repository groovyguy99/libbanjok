# Historical build 0.3 report

The current report is ORIGINAL_STATE_PORT_04.md. This file describes the earlier 33-state build.

# Build 0.3: original state execution

This build replaces the demo's authored movement controller with original C move callbacks. It is a substantial extraction milestone, **not a completed full-moveset library**.

## Compiled and exercised

33 original state entries now have their initialization, update and end callbacks registered. The extraction contains 160 original move/helper function bodies. Source verification checks the bodies against the pinned decompilation with only two listed compatibility transformations: removing file-local `static` on extracted helper definitions, and removing ignored arguments to `bastick_getZone`, whose original definition accepts none. Original source defects, including the function-address condition in Flap Flip, are preserved and produce compiler warnings.

The runtime also uses the original immediate state dispatcher, animation clock and marker predicates, animation-duration scaling, yaw/pitch/roll controllers, stick-zone logic, ability gates, input action predicates, flags and timers. Original Animation metadata accessors are extracted; mesh interpolation and presentation remain with the rendering host. The original anti-piracy IO check is supplied its expected platform value instead of reading N64 hardware.

State coverage includes idle, creep/slow/normal/fast/mud walk, jump, landing, fall, crouch, skid, Claw Swipe, Roll, Flap Flip, Feathery Flap, Rat-a-Tat Rap, Beak Barge, Beak Buster, forward/backward eggs, Talon Trot entry/idle/walk/jump/exit, Wonderwing entry/idle/walk/jump/exit, fall tumble, splat and death. See the exact identifiers in `generated/states/coverage.json`.

This count describes registered original callbacks. It does not mean every original dependency, environmental branch, interrupt or map interaction is implemented. Only init/update/end dispatch is currently exposed; a complete original interrupt system is not.

## Native library boundary

`include/libbanjo_states.h` documents the C ABI. `build/libbanjo_states.dll` is the Windows x64 library, `build/libbanjo_states.so` the Linux library, and `build/libbanjo_states.wasm` the freestanding browser build. The same original source is compiled for all three. Wasm imports only host sine, cosine and atan2 functions. Windows binary format and exports were inspected; native Windows execution remains unverified.

Callers supply input and world contacts, tick at 30 Hz, read the desired motion, resolve collision and return the corrected motion. Getters expose original animation asset/phase, move ID, visibility, hit windows, resources and errors. Event requests are queued for the host. The API is single-instance and experimental, with no stable production ABI promise.

The test world reports flat material type 2. Surface-specific overrides are stored by material rather than globally applying another material's drag. Slopes, dangerous-ground behavior, water and other unimplemented environments are not claimed. Unsupported original state transitions latch an explicit error and stop; the library does not silently substitute an available move.

## Adapters still matter

World collision is the test host's substepped box collision, not BK's complete original collision-response system. Actor contact/filter handling is a reduced host contract, with explicit host target flags instead of a retail Actor memory layout. The sample targets, projectile travel and camera are test code. Animation blend presentation and several mesh adjustment requests are simplified.

Original sound calls now occur at the original markers and queue sound requests, but no original sound engine or samples are played by this host. Particle, rumble, camera and music calls also produce host requests; the browser does not implement every presentation request.

Ability flags are configured learned for testing. Resource storage is an adapter; original egg and Wonderwing callbacks decide when to consume it. Fall/splat and death callbacks are original, while direct damage injection is a test helper and does not implement the original OW/recoil path. The original death routine requests return/respawn through an event; the demo leaves reset to R.

The normal physics kernels remain from the prior extraction, with host-provided contacts and flat-surface queries. There has been no frame-by-frame comparison against the original N64 game, so full movement fidelity is not established by source reuse alone.

## Evidence

- `tools/verify_original_sources.py`: checks 160 extracted move bodies against source; records hashes in `original-function-provenance.json`.
- `tools/test_states.py`: native tests of idle/walk/jump/landing, delayed Flap Flip launch, timed claw hit windows, egg-marker consumption, Talon Trot jump/exit, flap, peck, barge, buster, Wonderwing depletion, and long-fall tumble/splat/death.
- `browser-original-state-tests.json`: direct-file Chromium software-WebGL checks of the independent Wasm host, including resource timing, supported transitions and explicit unsupported water transition.
- All 107 animation clips were evaluated and submitted without JavaScript errors. This is not individual visual approval of every clip.

## Still unfinished

Flight and Beak Bomb, swimming/diving, climbing, spring/flight pads, transformations, wading boots and trainers as world pickups, the full original damage/health/air systems, original audio playback, all original collision/material semantics, complete actor/object interactions, scripted collection/dialogue/cutscenes and integration into a receiving retail game.

This build makes the feasibility case stronger by executing original movement and attack states outside the game. It does not fulfill the complete requested library yet.
