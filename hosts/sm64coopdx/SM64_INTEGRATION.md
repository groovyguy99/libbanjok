# Banjo and Kazooie in SM64CoopDX — test 02

This is an actual native integration into SM64CoopDX v1.5.1, based on source commit `8cd6e5977d9f920d51ca71f2c61801d019ed79c6`. It runs the extracted original BK character code instead of approximating its moves in Lua.

## Run on Windows

1. Extract the entire ZIP into a separate folder.
2. Put your unmodified US Super Mario 64 `.z64` ROM beside `sm64coopdx.exe`. The original game's ROM loader can also accept a dragged ROM if it prompts.
3. Run `START_BANJO.bat`. It opens a local test session with the Peach/Lakitu intro skipped. Saves/configuration stay in this folder's `save` directory.

The supplied BK assets are already decoded into the native runtime. No second BK ROM selection is needed in this test. Both raw ROM files are excluded from the download. The launcher suppresses the upstream updater so it does not replace the modified executable.

## Changes in test 02

- Native UVs now preserve the original half scale and tile shifts; texture
  addressing uses original clamp/mirror/repeat instead of always repeating.
- Audio output negotiates the device format and converts the 32 kHz game mix
  to it. If the default backend/device fails, other real playback drivers and
  available output devices are attempted before falling back to silence.
- `save/banjo-audio.log` records the selected driver, format, failures and
  playback activity. Both SM64 music/effects and Banjo effects share this output.
- `START_BANJO_COMPAT_AUDIO.bat` requests DirectSound as an optional alternate
  Windows route if the normal launcher is still silent. It does not change
  system audio settings or saved game settings.

The texture mapping is independently verified against original draw metadata.
Audio conversion/queueing is tested with an SDL dummy device, not physical
speakers. The new Windows executable is cross-built and needs a target-PC
retest; no claim of confirmed Windows playback is made.

## Controls

Buttons below are the game's A/B/Z/L/C/D-pad bindings. You can rebind them in CoopDX settings; USB controllers use those same bindings.

| Action | Game buttons | Default keyboard |
| --- | --- | --- |
| Move | Stick | WASD |
| Jump / airborne flap | A | L |
| Claw / running roll / airborne peck | B | Comma |
| Crouch / airborne Beak Buster | Z | K |
| Flap Flip | Hold Z, press and hold A | K + L |
| Beak Barge | Hold Z, press B | K + Comma |
| Forward / backward egg | Z + C-up / C-down | K + Up / Down |
| Talon Trot | Z + C-left; keep Z held | K + Left |
| Wonderwing | Z + C-right; keep Z held | K + Right |
| Toggle Banjo / Mario | D-pad left | Delete |
| Mumbo transformation: Banjo → next form (termite, pumpkin, walrus, crocodile, bee); any form → Banjo | D-pad right | Page Down |
| Test Shock Spring | L shoulder + A; hold A through charge | Left Shift + L |
| Test flight takeoff | L shoulder + B | Left Shift + Comma |
| Test Wading Boots / Turbo Trainers | L shoulder + C-up / C-down | Left Shift + Up / Down |
| Pause | Start | Space |

In flight, use the stick to steer/tilt, A to flap and B for Beak Bomb after takeoff. Z exits through Beak Buster. Water uses A/B strokes. Crocodile B bites; bee A twice enters flight. Camera C-button presses are suppressed while using Z/L ability combinations. The resource overlay shows eggs, red/gold feathers and underwater air. The ordinary SM64 lives, stars and coin HUD remains.

The special pad shortcuts and form cycling are test conveniences because SM64 has no BK pads or Mumbo huts. Direct form switching resets that form's native test resources.

## What is implemented

- Original native character movement, input counters, animation timing and attack windows through the portable runtime.
- SM64 floor normals, floor/ceiling/wall collision with substeps, platform displacement, water queries and a pole-contact adapter.
- Native skinned mesh, textures, eyes and transformations through SM64 display lists, with the engine's character shadow.
- Original decoded voice/effect samples mixed into the game's audio output, synchronized with its audio path.
- Contact attacks mapped to SM64's attack types. Native egg markers spawn projectiles using the original ten-frame egg sprite and source-grounded launch constants. SM64 owns their collision, enemy-hit mapping and rebound handling.
- Native health and item caps, SM64 damage/healing input, an original death-flow warp request, and inventory preservation across ordinary reinitialization.
- Flight camera mode, six regular character forms and shortcuts for abilities without matching SM64 world objects.

The underlying runtime has 154 registered state entries, 771 verified original state/helper bodies and 307 original support bodies. Registration is source coverage, not proof that every original environmental branch works in SM64.

## Verification

The Linux build was launched in the actual game, with real keyboard events sent through X11. The recorded test covers ground movement, ordinary jump, crouch, claw, Flap Flip, egg state/spawn, Talon Trot, Wonderwing, takeoff/flight, form cycling and Mario/Banjo toggle. Native audio produced nonzero mixed samples. All recorded grounded frames matched the queried floor height within the 0.1-unit test tolerance. The JSON result is included under `Validation`.

The Windows x64 EXE and DLL build and link successfully. Their imports were checked: the native runtime DLL is included, and remaining DLL dependencies are Windows system components. **Windows gameplay has not been executed here.** A Wine launch attempt was blocked by this environment's socket permissions before the game could start. The Windows download is for testing on your machine, not a claim of Windows runtime verification.

The native core previously passed its original-state regression suite and 36,000 ASan/UBSan stress ticks. The new item API was checked against original health caps. This does not replace target-game level and boss testing.

## Remaining work

This is a revised SM64 integration test. Full game-wide compatibility remains unfinished. In particular:

- Full SM64 level, enemy, boss, warp, collection and dialogue compatibility has not been exhaustively tested. Cutscenes hand back to SM64 while retaining Banjo's last pose; full BK collection/cutscene animation mapping is not complete.
- Carry/throw and sled logic exist in the library but are not fully attached to SM64 world entities. BK-specific minigames and map scripts have no complete SM64 equivalents.
- Egg collision/ricochet and attack mapping are receiving-engine implementations, not the full original BK actor engine. Complete BK particle effects, music and render effects are not reproduced.
- Multiplayer synchronization of native forms, attacks and egg objects is not implemented. This package is for local-player testing.
- Full camera/material behavior and original-game trace fidelity remain to be validated.

## Source and reproduction

`Source_Changes/sm64coopdx-banjo.patch` applies to the exact upstream commit above. New/modified source files are also included in that folder. `Native_Runtime_Source` supplies the portable C runtime, generated assets and upstream notices. The package contains no compiler or ROM.

For a Linux build, rebuild the runtime using `python tools/build_states.py`, copy `build/libbanjo_states.so` into the patched target's `lib/banjo`, then use the normal CoopDX Makefile. Python's runtime builder can additionally cross-build Windows using Zig. The target Windows build used MinGW-w64 GCC/G++ 13.2 and static SDL2/GLEW. C and C++ objects must use the same MinGW CRT/STL toolchain; do not mix the target's Zig C objects with GCC C++ objects.

Copy the runtime DLL and its import library to target `lib/banjo`; name the import library `libbanjo_states.a`. Build the target with `WINDOWS_BUILD=1 BANJO_CROSS=1 DISCORD_SDK=0 TARGET_ARCH=x86-64 EXTRA_CFLAGS=-DLIBBANJO_IMPORT`, an appropriate `SDLCONFIG`, and `BANJO_EXTRA_LIBS=-lcomdlg32`. `WINDRES` can select a cross resource compiler. Retain the upstream Lua/CoopNet archives and ordinary platform build dependencies. `BANJO_CROSS` disables the redundant syntax-only compiler pass and uses the bundled zlib-compatible Miniz codec. MSVC has not been validated.

Native assets are already generated as C arrays, so CMake/Python compilation does not require the ROM. Raw asset regeneration and asset-to-source comparison tests require the user's ROM and decoded JSON caches; see the bundled extraction/export tools. This package omits the duplicate browser demo and decoded JSON caches; Build 05 remains the standalone browser sandbox.

Upstreams: https://github.com/coop-deluxe/sm64coopdx ; https://github.com/n64decomp/banjo-kazooie . Original source and game assets retain their respective terms. Dependency notices are included under `Licenses` and in the native source tree.
