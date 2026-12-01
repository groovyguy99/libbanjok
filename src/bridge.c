#include "shim.h"
#include "libbanjo_probe.h"
s32 bk_surface_flags;f32 bk_surface_normal[3]={0,1,0};
static const f32 tick_delta = 1.0f / 30.0f;
static s32 host_stable, host_water, host_flying;
f32 s_player_velocity[3], s_delta_position[3], s_next_position[3];
f32 s_gravity, s_terminal_velocity;
f32 time_getDelta(void) { return tick_delta; }
s32 host_transformation=1;
s32 bsStoredState_getTransformation(void) { return host_transformation; }
void ml_vec3f_copy(f32 dst[3], const f32 src[3]) { memcpy(dst, src, 3*sizeof(f32)); }
void ml_vec3f_scale(f32 v[3], f32 s) { for (int i=0;i<3;i++) v[i]*=s; }
void player_getPosition(f32 out[3]) { ml_vec3f_copy(out,s_next_position); }
void playerPosition_get(f32 out[3]) { player_getPosition(out); }
enum bsgroup_e player_movementGroup(void) { return (enum bsgroup_e)(host_flying?10:0); }
s32 player_isStable(void) { return host_stable; }
s32 player_getWaterState(void) { return host_water; }
void bk_probe_reset(const float pos[3]) {
    ml_vec3f_copy(s_next_position,pos);
    memset(s_player_velocity,0,sizeof(s_player_velocity));
    memset(s_delta_position,0,sizeof(s_delta_position));
    s_gravity=-2700.0f; s_terminal_velocity=-4000.0f;
    bk_surface_flags=0;bk_surface_normal[0]=bk_surface_normal[2]=0;bk_surface_normal[1]=1;host_stable=host_water=host_flying=0;host_transformation=1;
    stateTimer_init(); baiFrame_reset(); bafalldamage_init();
}
void bk_probe_teleport(const float pos[3]) {
    ml_vec3f_copy(s_next_position,pos); bafalldamage_init();
}
void bk_probe_set_environment(int32_t stable,int32_t water,int32_t flying) {
    host_stable=stable!=0; host_water=water; host_flying=flying!=0;
}
void bk_probe_set_motion(const float v[3],float gravity,float terminal) {
    ml_vec3f_copy(s_player_velocity,v); s_gravity=gravity; s_terminal_velocity=terminal;
}
void bk_probe_start_invulnerability(void) { baiFrame_start(); }
void bk_probe_tick(bk_probe_state *out) {
    /* This is a harness update order, not the original game's full loop. */
    func_802971DC(); stateTimer_update(); baiFrame_update(); bafalldamage_update();
    ml_vec3f_copy(out->position,s_next_position);
    ml_vec3f_copy(out->velocity,s_player_velocity);
    out->invulnerable=baiFrame_getState()==IFRAME_INVICIBLE;
    out->fall_reaction=bafalldamage_get_damage(&out->fall_damage);
}

/* Explicit adapters for the two additional original integration kernels.
   Demo passes a flat/no-slope environment; these are NOT original collision. */
f32 baphysics_target_yaw,baphysics_target_horizontal_velocity,baphysics_target_velocity[3],baphysics_acceleration;
static f32 host_drag=0.29f;
#ifndef BK_STATE_RUNTIME
f32 func_8029CED0(void){return host_drag;}
f32 get_slope_timer(void){return 0;}
#endif


s32 func_80294548(void) { return bk_surface_normal[1]<.9999f; }
void func_80294480(f32 v[3]) { ml_vec3f_copy(v,bk_surface_normal); }

s32 player_isActive(void) { return 1; }
f32 ml_map_f(f32 x,f32 a,f32 b,f32 c,f32 d) { f32 t=(x-a)/(b-a); if(t<0)t=0;if(t>1)t=1;return c+t*(d-c); }
void ml_vec3f_normalize_copy(f32 d[3],f32 s[3]) { f32 n=sqrtf(LENGTH_SQ_VEC3F(s));for(int i=0;i<3;i++)d[i]=n?s[i]/n:0; }
f32 ml_vec3f_dot_product(f32 a[3],f32 b[3]) { return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]; }
void ml_vec3f_scale_copy(f32 d[3],f32 s[3],f32 n) { for(int i=0;i<3;i++)d[i]=s[i]*n; }
void ml_vec3f_diff(f32 d[3],f32 s[3]) { for(int i=0;i<3;i++)d[i]-=s[i]; }
void ml_vec3f_diff_copy(f32 d[3],f32 a[3],f32 b[3]) { for(int i=0;i<3;i++)d[i]=a[i]-b[i]; }

#define BAD_DTOR (3.141592654/180.0)
void func_80256D0C(f32 val1, f32 val2, f32 x, f32 y, f32 z, f32 *dstX, f32 *dstY, f32 *dstZ)
{
    f32 tmp;

    val1 *= BAD_DTOR; // M_DTOR
    val2 *= BAD_DTOR;

    tmp   = y   * sinf(val1) + cosf(val1) * z;

    *dstX = tmp * sinf(val2) + cosf(val2) * x;
    *dstY = y   * cosf(val1) - sinf(val1) * z;
    *dstZ = tmp * cosf(val2) - sinf(val2) * x;
}

/* Scalar browser-test ABI. State orchestration and collision are supplied by
   the new demo host, separate from the original kernels. */
static bk_probe_state demo_out;
BK_API void bk_demo_reset(float x,float y,float z) { float p[3]={x,y,z};bk_probe_reset(p);memset(&demo_out,0,sizeof(demo_out));host_drag=.29f;memset(baphysics_target_velocity,0,sizeof(baphysics_target_velocity));baphysics_acceleration=0;baphysics_target_yaw=0;baphysics_target_horizontal_velocity=0; }
BK_API void bk_demo_motion(float x,float y,float z,float g,float terminal) { float v[3]={x,y,z};bk_probe_set_motion(v,g,terminal); }
BK_API void bk_demo_drive(float yaw,float speed,float drag) { baphysics_target_yaw=yaw;baphysics_target_horizontal_velocity=speed;host_drag=drag; }
BK_API void bk_demo_correct(float x,float y,float z,float vx,float vy,float vz) { s_next_position[0]=x;s_next_position[1]=y;s_next_position[2]=z;s_player_velocity[0]=vx;s_player_velocity[1]=vy;s_player_velocity[2]=vz; }
BK_API void bk_demo_tick(int mode) {
    if(mode==1)__baphysics_update_normal();
    else if(mode==2)__baphysics_update_no_gravity();
    else func_802971DC();
    stateTimer_update();baiFrame_update();bafalldamage_update();
    ml_vec3f_copy(demo_out.position,s_next_position);ml_vec3f_copy(demo_out.velocity,s_player_velocity);
    demo_out.invulnerable=baiFrame_getState()==IFRAME_INVICIBLE;
    demo_out.fall_reaction=bafalldamage_get_damage(&demo_out.fall_damage);
}
BK_API float bk_demo_get(int index) {
    if(index<0)return 0;
    if(index<3)return s_next_position[index];
    if(index<6)return s_player_velocity[index-3];
    if(index==6)return demo_out.invulnerable;
    if(index==7)return demo_out.fall_damage;
    return demo_out.fall_reaction;
}
