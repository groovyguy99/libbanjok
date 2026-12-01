# Original-state port 05

This build registers all 154 inventoried character-state entries, including four-way init/update/end/interrupt dispatch. It compiles 771 original state/helper bodies and 307 original support bodies. These counts describe source coverage, not end-to-end fidelity.

Native assets now include seven models, 70 textures, 114 animation clips and 463 sound records (352 unique decoded PCM samples). The C library itself exposes skinned geometry and decoded sound data. The browser host consumes those APIs. Original eye/blink logic and scripted model scale, visibility, tint and bone modification requests affect native geometry.

Added paths include slopes/sliding and original drag selection, carry/walk/throw, original interrupt entry points, walrus sled movement, original scripted go-to/entrance/vanish/Mumbo sequences, surface-aware original footstep selection, and original sound-source lifecycle. A generic C host contract and independent consumer prepare for source-level SM64 integration.

Validation covers original movement and hit windows, delayed animation-marker launches, eggs/feathers, transformed movement/damage/death, swim/flight/climb, air/drowning, surface normals and sliding, damage/carry/climb/sled interrupts and throw release timing. Scripted go-to/look/transform/vanish/entrance run 360 ticks each with valid native mesh output. Native asset tests build 2,394 poses (seven forms × 114 clips × three phases), compare all 70 texture byte arrays and verify all 463 PCM hashes. Independent JavaScript reference poses match native CPU output within 0.02 BK units on the six regular gameplay forms. Browser offline audio renders nonzero output and gameplay sound requests reach WebAudio.

The source provenance checks compare extracted bodies against the vendored source, with explicit compatibility fixes for ignored arguments, missing returns, pointer width and decompiler pointer types. Those changes are visible in the generator and verifier. Whole original-game frame traces have not been compared.

A separate CMake consumer builds and runs. The native stress harness executes 36,000 randomized ticks across six forms under AddressSanitizer and UndefinedBehaviorSanitizer. Leak detection is disabled because LeakSanitizer is unsupported in this container. Windows DLL and consumer are cross-built and link-checked, not executed on Windows.

## Boundaries still requiring work

- Receiving-game world collision, moving platforms, materials, water volumes, pole detection, enemies, item actors and damage policy.
- Full actor lifecycle, NPC/dialogue callbacks, map transitions, save/progression queries and minigame systems. Current simplified objects and constant map/save queries do not implement the BK world.
- Original particle engine, N64 render effects, original RSP audio mixer and background sequence music. Some particle setters and timed sound fades remain reduced host adapters.
- Complete first-person/cutscene camera presentation and all environmental branches of scripted sequences.
- Original-game comparison traces and native Windows execution.
- Actual SM64 engine adapter, target build and in-game testing. No SM64 target source has been supplied in this conversation.

These limits prevent describing the requested full library or SM64 port as finished. The downloadable build is a tested experimental runtime and integration starting point.
