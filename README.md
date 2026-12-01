# libbanjok

Banjo and Kazooie from *Banjo-Kazooie* (N64) as a drop-in library, the way
[libsm64](https://github.com/libsm64/libsm64) packages Mario from *Super Mario 64*.

Like libsm64, the character code is C built from the decompilation (`n64decomp/banjo-kazooie`): movement and
physics, all 154 player states (walk, jump, Feathery Flap, Flap Flip, Talon Trot, Wonderwing, Beak Barge, Beak
Buster, eggs, swimming, flying, climbing, carrying and throwing), the Mumbo transformations (termite, pumpkin,
walrus, crocodile, bee), damage and animation. The models, animations, textures and sounds come from your own ROM:
`tools/setup.py` reads them out once. The host game supplies collision, input and a camera direction, draws the
triangles it gets back and plays the sounds it is told to.

No game data is in this repo. You need a Banjo-Kazooie (USA) 1.0 ROM.

## API

| libsm64 | libbanjok |
|---|---|
| `sm64_global_init(rom, texture_out)` | `tools/setup.py <ROM>` makes the assets; `bk_state_reset` starts Banjo |
| `sm64_static_surfaces_load` | `bk_host_tick` asks the host for floor, water, pole and wall contacts (`include/libbanjo_host.h`) |
| `sm64_mario_tick(id, inputs, state, geometry)` | `bk_host_tick` / `bk_state_input` + `bk_state_tick` (30 Hz), `bk_state_get` |
| `sm64_set_mario_*` | `bk_state_hurt`, `bk_state_transform`, `bk_state_script`, `bk_state_item`, `bk_state_carry/throw` |
| geometry buffers | `bk_mesh_build`, `bk_mesh_vertex_data`, `bk_mesh_draw_get`, `bk_mesh_texture_data` (RGBA8) |
| `sm64_audio_tick` | `bk_state_event_get` sound events + `bk_audio_sound_pcm` samples; the host mixes them |

## Quick start (Windows)

Needs Python 3, Node.js, git and Visual Studio 2022 or newer ("Desktop development with C++" plus "C++ Clang tools").

1. `python tools/setup.py "path/to/Banjo-Kazooie (USA).z64"` (once). It checks that the ROM is the US 1.0 version
   (any byte order) and makes Banjo's models, animations and sounds from it in `generated/`.
2. `build.bat` makes `build/banjo.dll` and the example hosts.

Link `banjo.dll`, include the headers in `include/`, and see "Native integration" below.

## Native integration

`include/libbanjo_states.h`: reset, input, contacts, 30 Hz tick, queries, interrupts, damage, resources, carrying and scripts.

`include/libbanjo_host.h`: `bk_host_tick` orchestrates input, floor/water/pole queries, native tick, receiving-engine collision correction and event delivery. `examples/foreign_host.c` is an independent C consumer using that contract.

`include/libbanjo_mesh.h`: triangle vertices, draw ranges, texture IDs and RGBA8 bytes. Vertices are world-space, Y up, in native BK units. Each vertex has ten floats: XYZ, RGBA, normalized UV and a reserved float. Query state model scale/alpha/visibility and let the mesh API apply them.

`include/libbanjo_audio.h`: PCM sample bytes and sound metadata. Sound events retain original pitch, scalar loudness and source start/update/stop lifecycle. The host must mix, loop and release sources; This is not original background sequence-music playback.

The runtime is a singleton with original global state, fixed 1/30-second simulation and no thread safety. Drain the 256-entry event queue every tick. Source headers describe the reduced experimental ABI. Private original symbols are prefixed through `generated/namespace.h` to avoid collisions when linked into another decomp.

Build the supplied generated sources with GCC or Clang:

```
cmake -S . -B build-cmake
cmake --build build-cmake -j
ctest --test-dir build-cmake --output-on-failure
```

The assets are made by `tools/setup.py` (it runs `tools/export_rom_assets.py`); the state sources by `python tools/build_states.py`.

## Validation and limits

Tested on Windows: the example hosts in `examples/` and Banjo running as a playable character in a Banjo-Tooie
PC port (Tooie floor and wall collision, camera-relative movement, the Mumbo transformations, damage and sound).
`docs/STATUS.json` lists what is covered.

The library is one Banjo at a time (a singleton with fixed 1/30-second ticks, not thread safe). Drain the
256-entry event queue every tick. World-dependent parts are left to the host: actors, map and save queries,
dialogue, camera requests and background music. Some particle effects are simplified.

`hosts/sm64coopdx` holds an older experimental adapter for SM64CoopDX; see its SM64_INTEGRATION.md.

## Provenance

Banjo-Kazooie decomp: `n64decomp/banjo-kazooie`, pinned `e8d31fa53645616fcac6e051543222b973a2edb0` (vendored license retained). Model parsing reference: noclip.website pinned `fd973ff240233c63883750a557c62baf6ff2a6c7`. VADPCM decoding: `depp/vadpcm` pinned `413d52043a928c5fac066ccda1e69b73c7f7132b`; decoder sources and MPL 2.0 license are in `third_party/vadpcm`. Check `tools/export_audio.py` for the precise upstream URL. New bridge/tools are covered by the root license; that license does not cover game assets.

## Not in this repository

This repository holds source only. The ROM and the exported model and sound data (`generated/native_mesh_assets.c`,
`generated/native_audio_assets.c`) are not included. `tools/setup.py` makes them from your own ROM.
