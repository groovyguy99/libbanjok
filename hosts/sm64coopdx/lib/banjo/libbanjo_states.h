#ifndef LIBBANJO_STATES_H
#define LIBBANJO_STATES_H
#include "libbanjo_probe.h"
#ifdef __cplusplus
extern "C" {
#endif
/* Experimental independent original-state runtime, version 0.7.
   Single instance, single thread. Native BK units, Y up, 30 Hz.
   Not the full game or full moveset. See generated/states/coverage.json.

   Tick contract:
   reset -> input(magnitude, WORLD yaw degrees, held button mask) ->
   contact(current grounded flag, water flag, queried floor height) -> tick ->
   read desired position/velocity -> host collision -> bk_demo_correct -> repeat.

   Button bits use original button INDEX values, not N64 controller bitmasks:
   Z=1<<1, A=1<<8, B=1<<9, C-left=1<<10, C-down=1<<11,
   C-up=1<<12, C-right=1<<13. Input MUST be called once per tick, including idle.
   Unsupported transitions latch getter 17 and stop further updates. */
BK_API void bk_state_reset(float x,float y,float z);
BK_API void bk_state_input(float magnitude,float world_yaw_degrees,int held_mask);
BK_API void bk_state_contact(int grounded,int in_water,float floor_height);
/* Optional host inputs, supplied after input/contact and before tick.
   Raw axes are controller-local (-1..1), required for swim/flight/climb steering.
   World yaw and magnitude remain camera-relative via bk_state_input. */
BK_API void bk_raw_axes(float x,float y);
BK_API void bk_state_water(int present,float surface_y);
BK_API void bk_state_wall(int touching,float nx,float ny,float nz,int material_flags);
BK_API void bk_state_camera(float pitch_degrees,float yaw_degrees);
BK_API void bk_state_pole(int touching,float x,float bottom_y,float z,float top_y,float radius);
/* Checked external state request for pads/scenarios. Returns 0 if uncompiled.
   The host owns when such a transition is appropriate. */
BK_API int bk_state_request(int original_state_id);
/* Test-host pickup: kind 1 boots, 2 trainers. Seconds must be positive. */
BK_API int bk_state_pickup(int kind,float seconds);
/* Apply original item caps/HUD logic. BK IDs: health=0x14, eggs=0xD, red=0xF, gold=0x10. */
BK_API int bk_state_item(int item,int delta);
/* Form 1 Banjo, 2 termite, 3 pumpkin, 4 walrus, 5 crocodile, 6 bee, 7 Wishy-Washy.
   Resets the runtime at its current position, then enters original form idle.
   This bypasses Mumbo's scripted world sequence. */
BK_API int bk_state_transform(int form);
/* Surface contact type 0..4 selects original drag (0,.07,.29,.15,.05).
   Normal is normalized by the adapter. flags are BK slope flags (0x10/0x40),
   not raw SM64 surface IDs. Host terrain mapping is required. */
BK_API void bk_state_surface(int contact_type,float nx,float ny,float nz,int flags,int dangerous);
BK_API int bk_state_interrupt(int id,int parameter,float x,float y,float z);
BK_API int bk_state_carry(int object_id,float target_x,float target_y,float target_z);
BK_API int bk_state_throw(void);
/* Object fields: 0 ID, 1..3 carried position, 4 release flag, 5 carried, 6 sled. */
BK_API float bk_state_object(int field);
BK_API void bk_audio_source_finished(int source);
BK_API void bk_state_tick(void);
/* Getter indices:
   0..2 position; 3..5 velocity; 6 invulnerability; 7 potential fall damage;
   8 fall reaction; 9 original move ID; 10 animation asset ID;
   11 original normalized animation phase; 12 yaw degrees;
   13 Kazooie upper visibility; 14 Kazooie feet; 15 rear; 16 eye selector;
   17 unsupported move error; 18 claw hit window; 19 roll hit window;
   20 egg count; 21 queued event count; 22 current marker radius;
   23 original model direction (2=Kazooie); 24 peck hit window;
   25 Beak Buster hit window; 26 Beak Barge hit window;
   27 Wonderwing state membership; 28 gold feathers; 29 health;
   30 pitch degrees; 31 roll degrees; 32 model Y displacement;
   33 red feathers; 34 Beak Bomb hit window; 35 underwater state membership;
   36 physics mode; 37 boots selector; 38 trainers selector; 39 form;
   40 original air resource (full=3600). */
BK_API float bk_state_get(int index);
/* Events are host requests: 1 sound, 2 effect, 3 particle/projectile spawn,
   4 ability used, 5 resource empty, 6 rumble, 7 eye animation request,
   9 input gating diagnostics, 10 unsupported collection,
   11 angular presentation, 12 radial interaction,
   13 sound-source lifecycle, 14 model adjustment, 15 marker mode,
   16 world interaction, 17 music, 18 feather UI,
   19 model shake, 20 death flow (id 2=return/respawn request),
   21 death camera, 22 item/HUD count, 23 progress dialogue,
   24 contact mode, 25 flight camera, 26 post-draw/asset requests,
   27 note-score update, 28 unhandled host interrupt.
   The audio/particle/render/gameplay host must service relevant requests.
   256-event queue; drain and clear EVERY tick. Fields 0=type,1=id,2=value; sound events also expose 3=level (0..32767),
   4=source handle (0=one-shot),5=action (0=start,1=update,2=stop).
   Sound value is pitch multiplier, not gain or playback sample rate.
   Event records are currently a reduced research ABI, not stable production API. */
BK_API float bk_state_event_get(int index,int field);
BK_API void bk_state_events_clear(void);
/* Script actions: 0=go to, 1=look, 2=Mumbo transformation, 3=vanish, 4=enter.
   Scripted world effects require receiving-engine event handling. */
BK_API int bk_state_script(int action,int form,float x,float y,float z,float seconds);
BK_API int bk_state_focus(int mode,float x,float y,float z);
/* Additional query fields: 42=model scale,43/44=eyes,45=alpha,46=visible,
   47/48/49=RGB multipliers. */
/* Host damage injection enters original form-specific OW and death states.
   Respects invulnerability/Wonderwing. Source/amount selection is host policy. */
BK_API void bk_state_hurt(int amount);
#ifdef __cplusplus
}
#endif
#endif
