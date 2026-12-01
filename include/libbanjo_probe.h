#ifndef LIBBANJO_PROBE_H
#define LIBBANJO_PROBE_H
/* Experimental source extraction probe, NOT a playable character runtime.
   Original global state permits one instance only. Calls are not thread safe.
   Units and axes are native BK: Y up. Fixed tick is 1/30 second.
   Call reset before use; host supplies stable/water/flying state.
   Gravity probe intentionally has no collision or move state dispatch. */
#include <stdint.h>
#if defined(LIBBANJO_STATIC)
#define BK_API
#elif defined(_WIN32)
#if defined(LIBBANJO_IMPORT)
#define BK_API __declspec(dllimport)
#else
#define BK_API __declspec(dllexport)
#endif
#else
#define BK_API __attribute__((visibility("default")))
#endif
#ifdef __cplusplus
extern "C" {
#endif
typedef struct {
    float position[3];
    float velocity[3];
    int32_t invulnerable;
    int32_t fall_damage;
    int32_t fall_reaction;
} bk_probe_state;
BK_API void bk_probe_reset(const float position[3]);
BK_API void bk_probe_set_environment(int32_t stable, int32_t water, int32_t flying);
BK_API void bk_probe_set_motion(const float velocity[3], float gravity, float terminal_velocity);
/* Teleport resets the fall origin as well. */
BK_API void bk_probe_teleport(const float position[3]);
/* Starts the original default 0.6-second invulnerability timer. */
BK_API void bk_probe_start_invulnerability(void);
BK_API void bk_probe_tick(bk_probe_state *out);
/* Experimental scalar ABI used by the independent demo host. Original normal,
   gravity-only, and no-gravity integration kernels; no original move dispatch.
   mode 0=gravity-only, 1=normal, 2=no-gravity. Mode 2 requires original target
   velocity/acceleration configuration and is not used by this demo.
   All arguments must be finite. get indexes: 0..2 position, 3..5 velocity,
   6 invulnerability, 7 fall damage, 8 fall reaction. */
BK_API void bk_demo_reset(float x,float y,float z);
BK_API void bk_demo_motion(float vx,float vy,float vz,float gravity,float terminal);
BK_API void bk_demo_drive(float yaw_degrees,float target_speed,float drag);
BK_API void bk_demo_correct(float x,float y,float z,float vx,float vy,float vz);
BK_API void bk_demo_tick(int mode);
BK_API float bk_demo_get(int index);
#ifdef __cplusplus
}
#endif
#endif
