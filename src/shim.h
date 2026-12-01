#ifndef LIBBANJO_SHIM_H
#define LIBBANJO_SHIM_H
#include <stdint.h>
#include <stdbool.h>
#include <string.h>
#include <math.h>
typedef float f32;
typedef int32_t s32;
typedef int16_t s16;
typedef uint8_t u8;
#include "core2/statetimer.h"
#include "core2/ba/iFrame.h"
#ifndef BK_WITH_GAME_ENUMS
enum { TRANSFORM_2_TERMITE=2, TRANSFORM_3_PUMPKIN, TRANSFORM_4_WALRUS, TRANSFORM_5_CROC, TRANSFORM_6_BEE };
enum bsgroup_e { BSGROUP_A_FLYING=10 };
enum { BSWATERGROUP_0_NONE=0 };
#endif
f32 time_getDelta(void);
s32 bsStoredState_getTransformation(void);
void player_getPosition(f32 out[3]);
void playerPosition_get(f32 out[3]);
void ml_vec3f_copy(f32 dst[3], const f32 src[3]);
void ml_vec3f_scale(f32 v[3], f32 scale);
enum bsgroup_e player_movementGroup(void);
s32 player_isStable(void);
s32 player_getWaterState(void);
void baiFrame_startWithValue(f32 value);
void baiFrame_reset(void);
void baiFrame_start(void);
void baiFrame_update(void);
s32 baiFrame_getState(void);
void bafalldamage_init(void);
void bafalldamage_update(void);
s32 bafalldamage_get_damage(s32 *damage);
extern f32 s_player_velocity[3], s_delta_position[3], s_next_position[3];
extern f32 s_gravity, s_terminal_velocity;
void func_802971DC(void);

extern f32 baphysics_target_yaw,baphysics_target_horizontal_velocity,baphysics_target_velocity[3],baphysics_acceleration;
f32 func_8029CED0(void);
s32 func_80294548(void);
void func_80294480(f32 v[3]);
f32 get_slope_timer(void);
s32 player_isActive(void);
f32 ml_map_f(f32,f32,f32,f32,f32);
void func_80256D0C(f32,f32,f32,f32,f32,f32*,f32*,f32*);
void ml_vec3f_normalize_copy(f32[3],f32[3]);
f32 ml_vec3f_dot_product(f32[3],f32[3]);
void ml_vec3f_scale_copy(f32[3],f32[3],f32);
void ml_vec3f_diff(f32[3],f32[3]);
void ml_vec3f_diff_copy(f32[3],f32[3],f32[3]);
#define mlAbsF(x) fabsf(x)
#define LENGTH_SQ_VEC3F(x) ((x)[0]*(x)[0]+(x)[1]*(x)[1]+(x)[2]*(x)[2])
void __baphysics_update_normal(void);
void __baphysics_update_no_gravity(void);
#endif
