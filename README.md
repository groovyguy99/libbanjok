# LibBanjo development source — 0.7

This folder is libbanjok. See PROGRESS.md for the Windows build, the transformation tests and the SM64CoopDX host in hosts/sm64coopdx.

For native SDK usage see the raw package’s top-level README.md. The browser sandbox described below is a separate earlier test. Version 0.7 corrects original texture scale/shift and addressing, and supplies standalone PCM mixer/host examples.

A playable experimental extraction of Banjo-Kazooie's character states into a native C library and WebAssembly. **This is not yet a complete, fidelity-verified replacement for libsm64.** All 154 entries in the original state table are registered; world-dependent branches still rely on the documented host boundary.

Open `LibBanjo_Test.html` at the ZIP root in Opera GX, Chrome or Edge. It works offline without installation. Click Sound or press a gameplay key to unlock audio. The browser test uses the native C mesh API and native decoded PCM data.

This build contains 771 verified original move/helper function bodies, 307 verified support bodies, seven character models (including Wishy-Washy), 114 animation clips, 70 RGBA textures and 463 decoded sound records. The original animation clock/markers, input counters, movement physics, interrupts, surface/sliding logic, eye timing, carrying/throwing, sled states and scripted character sequences execute in C. The CPU skinning and host audio mixer are new implementations, not the original N64 renderer or RSP mixer.

## Quick start (Windows)

Needs Python 3, Node.js, git and Visual Studio 2022 or newer ("Desktop development with C++" plus "C++ Clang tools").

1. `python tools/setup.py "path/to/Banjo-Kazooie (USA).z64"` (once). It checks that the ROM is the US 1.0 version
   (any byte order) and makes Banjo's models, animations and sounds from it in `generated/`.
2. `build.bat` makes `build/banjo.dll` and the example hosts.

Link `banjo.dll`, include the headers in `include/`, and see "Native integration" below.

## Playing the sandbox

Choose Ground, Water, Flight, Climb, Spring, Boots, Trainers, Carry/throw, Walrus sled or Mumbo transform. The form dropdown switches directly between the five regular transformation forms. Switching scenarios resets resources.

- WASD/arrows move. Space jumps; press again in air for Feathery Flap.
- Hold Shift, then Space: Flap Flip. X: claw, running roll or airborne peck.
- Hold Shift, then X: Beak Barge. Tap C or Shift in air: Beak Buster.
- Hold Shift, then E/Q: forward/backward eggs.
- Hold Shift, then T/G: Talon Trot/Wonderwing; keep Shift held.
- Water: X dives/uses fast strokes; Space uses A strokes or jumps at the surface.
- Flight: W/S tilt, A/D turn, Space flaps, X uses Beak Bomb after its cooldown.
- Climb: W/S moves up/down, A/D around pole, Space jumps off.
- Carry: X throws. Crocodile: X bites. Bee: Space twice enters flight.
- H applies damage; R resets; P pauses; V exits animation preview.
- Drag to orbit; wheel to zoom. Basic gamepad stick/A/B/Z mapping is included.

The animation explorer previews assets independently of gameplay coverage. The sandbox's blocks, enemies, projectiles, camera and collision solver are test-host code. Orange carry props are host geometry. Boggy's course, sled actors, full particles, NPC dialogue and map scripts are not recreated here.

## Native integration

`include/libbanjo_states.h`: reset, input, contacts, 30 Hz tick, queries, interrupts, damage, resources, carrying and scripts.

`include/libbanjo_host.h`: `bk_host_tick` orchestrates input, floor/water/pole queries, native tick, receiving-engine collision correction and event delivery. `examples/foreign_host.c` is an independent C consumer using that contract.

`include/libbanjo_mesh.h`: triangle vertices, draw ranges, texture IDs and RGBA8 bytes. Vertices are world-space, Y up, in native BK units. Each vertex has ten floats: XYZ, RGBA, normalized UV and a reserved float. Query state model scale/alpha/visibility and let the mesh API apply them.

`include/libbanjo_audio.h`: PCM sample bytes and sound metadata. Sound events retain original pitch, scalar loudness and source start/update/stop lifecycle. The host must mix, loop and release sources; `demo/audio.js` provides a working WebAudio implementation. This is not original background sequence-music playback.

The runtime is a singleton with original global state, fixed 1/30-second simulation and no thread safety. Drain the 256-entry event queue every tick. Source headers describe the reduced experimental ABI. Private original symbols are prefixed through `generated/namespace.h` to avoid collisions when linked into another decomp.

Build the supplied generated sources with GCC or Clang:

```
cmake -S . -B build-cmake
cmake --build build-cmake -j
ctest --test-dir build-cmake --output-on-failure
```

For source regeneration: `python tools/build_states.py [absolute-path-to-zig]`. Zig additionally cross-builds Windows x64 and WebAssembly. Python 3 is required. Asset regeneration needs the user's verified US 1.0 ROM; see `tools/extract_assets.py`, `tools/export_animations.py`, `tools/export_audio.py`, and the native exporters. The raw ROM is not included. Existing generated assets suffice for CMake builds.

Browser bundling requires Node, esbuild and gl-matrix: bundle `demo/main.js` to `demo/app.js`, then run `python tools/package_demo.py`. The release includes generated offline HTML so users do not need build tools.

## Validation and limits

See `research/ORIGINAL_STATE_PORT_05.md`, `docs/STATUS.json` and the JSON evidence in `research/`. Native regression tests, CMake independent-host test, browser gameplay/render/audio checks and ASan/UBSan stress checks were run. Windows binaries were cross-built and link-checked; they have not been executed on Windows here.

State registration and source-body verification do not establish full original-game behavior. The host currently uses simplified actors, fixed map/save queries and presentation adapters. Some particle parameters, camera requests, dialogue callbacks, world progression and audio fade controls remain reduced or unimplemented. Full world collision/material behavior and original-game trace comparisons are outstanding.

**An experimental SM64CoopDX v1.5.1 local-player adapter now exists in the separate SM64 test package.** It has been launched and smoke-tested in the Linux game. The Windows target is cross-built, with Windows execution still unverified. Full game-wide compatibility remains unfinished. See that package’s SM64_INTEGRATION.md. Version 0.6 additionally exposes original item adjustment and fixes the Windows raw-axis export.

## Provenance

Banjo-Kazooie decomp: `n64decomp/banjo-kazooie`, pinned `e8d31fa53645616fcac6e051543222b973a2edb0` (vendored license retained). Model parsing reference: noclip.website pinned `fd973ff240233c63883750a557c62baf6ff2a6c7`. VADPCM decoding: `depp/vadpcm` pinned `413d52043a928c5fac066ccda1e69b73c7f7132b`; decoder sources and MPL 2.0 license are in `third_party/vadpcm`. Check `tools/export_audio.py` for the precise upstream URL. New bridge/tools are covered by the root license; that license does not cover game assets.

## Not in this repository

This repository holds source only. The ROM and the exported model and sound data (`generated/native_mesh_assets.c`,
`generated/native_audio_assets.c`) are not included. `tools/setup.py` makes them from your own ROM.
