# libbanjok progress

libbanjok is LibBanjo 0.7: Banjo and Kazooie from Banjo-Kazooie as a C library (`banjo.dll` / `libbanjo_states.a`)
for other games. README.md describes the library itself. This file records what was done
in this folder and what is left.

## Folder layout

- Library source: `src/`, `generated/`, `include/`, `vendor/`, `third_party/`, `tools/`, `tests/`, `examples/`.
- `hosts/sm64coopdx/`: the SM64CoopDX v1.5.1 integration (commit 8cd6e5977d9f920d51ca71f2c61801d019ed79c6):
  `sm64coopdx-banjo.patch`, the changed source files, SM64_INTEGRATION.md, the launch scripts and the validation
  evidence. The built test package (sm64coopdx.exe and friends) is archived separately in
  `../libbanjok_archive/BanjoinSM64Test_package_2026-11-30.tar.gz`.

## Building on Windows

- `build.bat` builds `build/banjo.dll`, `banjo_foreign_host.exe`, `banjo_audio_host.exe` and `banjo_form_probe.exe`
  with clang (GNU driver) and Ninja from the Visual Studio environment.
- Two fixes were needed for Windows: `player_getTransformation` is declared `u32` in `src/state_adapters.c` (it
  conflicted with the generated header under the Microsoft ABI), and `-Wno-microsoft-enum-forward-reference` is
  added on WIN32. The math library `m` is only linked on other systems.
- Tested: `banjo_foreign_host` and `banjo_audio_host` both pass on Windows 11.

## Transformations (2026-11-30)

- `tests/form_probe.c` runs a form on flat ground and dumps meshes; `tools/render_mesh.py` draws them into a
  contact sheet. Modes: 0 direct `bk_state_transform`, 1 Mumbo's sequence `bk_state_script(2, form)`, 2 Mumbo's
  sequence and back to Banjo.
- Result: Mumbo's sequence works in the library for every form, both ways. Banjo rises with a red tint and
  sparkles, shrinks, the model is swapped, the new form grows back, the tint fades and it lands. It takes about
  7.7 seconds (230 ticks). Afterwards each form walks with its own clips (termite 95, pumpkin 160, walrus 288,
  crocodile 224, bee 477). Wishy-Washy goes to its own idle state (0x33). Changing back uses each form's own drone
  state (termite 0x92, crocodile 0x94, walrus 0x95, bee 0x9D).
- The problem was in the SM64 host: D-pad right called `bk_state_transform`, which swaps the model at once with no
  sequence. `hosts/sm64coopdx/src/game/banjo_adapter.c` (and the patch) now call `bk_state_script(2, ...)`:
  Banjo changes into the next form, any other form changes back to Banjo, and presses are ignored while a
  sequence is playing.
- Not yet tested: the SM64CoopDX executable has not been rebuilt with this change. This PC has no MSYS2 and Docker
  Desktop is not running, so `sm64coopdx.exe` in the archived package still has the instant swap.
- Note for hosts: a floor with `contact_type` 0 has no drag, so the character can never speed up. Use 2 for normal
  ground (the examples do).

## Tooie host (2026-12-01)

- The library's Banjo is now a playable character in the Banjo-Tooie recompilation (TestReTooie). He is the sixth
  slot of the character wheel ("BK Banjo"). The host code is `src/jim/banjo_player.cpp` there; a copy is in the
  archive as `tooie_host_bkbanjo_DATE.tar.gz`.
- How the host works: it ticks the library at 30 Hz with `bk_host_tick`. Floors and walls come from Tooie's own
  collision (floor cast from 50 units up, `contact_type` 2; walls checked at two heights in steps of at most 10
  units). The stick is turned into a world direction from Tooie's camera. Tooie's body follows Banjo, so
  loading zones, warps and the camera work as for Tooie's player.
- His mesh is drawn each frame from `bk_mesh_build(0, 0)` into a display list with RGBA16 texture pages (70
  textures), rotated by his yaw about his feet. Scale 1.0 matches Tooie's Banjo (env `TOOIE_BKBANJO_SCALE`).
- Sound: library sound events are mixed with `examples/pcm_mixer.c` and played at 32000 Hz through SDL. The C header
  needs `extern "C"` when it is included from C++.
- Damage: each honeycomb Tooie takes away becomes `bk_state_hurt(1)` (knock-back, blinking); a honeycomb picked up
  gives `bk_state_item(0x14, 1)`. While one of his attacks runs, enemies within 150 units are beaten.
- Transformations: keys 1-7 or D-pad Up start Mumbo's sequence (`bk_state_script(2, form)`); presses during a
  change-back are ignored.
- Wheel card: `tests/form_probe.c` mode 3 dumps a clip at chosen phases (`form_probe DIR 3 CLIP COUNT LOOPS`), and
  `tools/make_wheel_card.py DIR OUT.png YAW` turns DIR/idle (clip 111, 1 loop) and DIR/walk (clip 12, 2 loops) into
  the 3840x256 card. The card used is yaw 200.
- Tested in the game (Mayahem Temple, screenshots and log): picking him on the wheel; standing, walking (both
  forward and stick-right, facing the right way), jump, claw, crouch, Beak Buster, termite change and back;
  taking hits (hurt animation, honeycombs go down); his claw beats a spawned Ugger. Sound was started (audio on)
  but was not listened to in these runs.
- Facing fix (later on 2026-12-01): `bk_mesh_build` already turns the mesh by the yaw (src/mesh.c), so a host must
  not turn it again. The Tooie host did, which made Banjo face sideways to the way he walked. Fixed and checked with
  the stick held up, right, down and left (jimtests/b7.txt); the other wheel characters were checked the same way.
- All transformations were checked in Tooie (jimtests/b8.txt, b9.txt): termite, pumpkin, walrus, crocodile and bee
  are textured and use their own idle, walk and jump clips, and each changes back to Banjo. The washing machine
  (form 7) is textured and changes both ways, but it has no walking in the library (it stays in place).
- Not tested: swimming, climbing, flying, eggs.

## Known limits

- See README.md "Native integration" and research/ORIGINAL_STATE_PORT_05.md: world collision, enemies, items,
  cutscene camera and the world-side effects of scripted sequences belong to the receiving game.
- The Mumbo sequence asks the host for particles and sounds through events; a host must draw those itself.
