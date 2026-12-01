#ifndef BK_STATE_SHIM
#define BK_STATE_SHIM
#define BK_WITH_GAME_ENUMS
#define _SQ2(x,y) ((x)*(x)+(y)*(y))
void bk_math_init(void);
void bk_footsteps_reset(void);
enum bsdroneenter_state_e;
#define UNK_TYPE(x) uintptr_t
#define BAD_DTOR (3.141592654/180.0)
#define MAX(a,b) ((a)>(b)?(a):(b))
#define MIN(a,b) ((a)<(b)?(a):(b))
#include "ultra64.h"
#include "enums.h"
#include "bsint.h"
typedef enum ba_drone_type_e{
    BA_DRONE_NONE,
    BA_DRONE_GOTO,
    BA_DRONE_LOOK,
    BA_DRONE_UNKNOWN_3,
    BA_DRONE_TRANSFORM,
    BA_DRONE_ENTER,
    BA_DRONE_VANISH
} BaDroneType;
#include "shim.h"
#include "libbanjo_probe.h"
#include "core2/anctrl.h"
#include "core2/ba/anim.h"
#include "core2/ba/physics.h"
#include "core2/ba/timer.h"
#include "core2/yaw.h"
#include "core2/abilityprogress.h"
enum common_particle_e {COMMON_PARTICLE_1_EGG_HEAD=1,COMMON_PARTICLE_4_EGG_ASS=4};
#ifndef TRUE
#define TRUE 1
#define FALSE 0
#endif
#define IO_READ(addr) 0x10000003
#define mvmt_dir_forwards 1
#include "core2/ba/model.h"
/* Explicit host object flags, not a retail Actor memory layout. */
typedef struct HostActor Actor;
typedef struct HostActorMarker {Actor *actor;int id;} ActorMarker;
struct HostActor{ s32 unk138_31,unk124_0,unk138_20,unk138_21,unk138_22,unk38_31;ActorMarker *marker;union{f32 position[3];struct{f32 position_x,position_y,position_z;};};f32 yaw;};
typedef struct {u32 flags;} BKCollisionTriangle;
typedef void Gfx;
typedef void Mtx;
typedef void Vtx;
typedef void BKModelBin;
typedef struct{f32 unk0;u8 unk4;f32 unk8;} Struct_core2_7060_0;
typedef enum {BA_LOOKAT_STATE_0_NONE,BA_LOOKAT_STATE_1_UNKNOWN,BA_LOOKAT_STATE_2_UNKNOWN,BA_LOOKAT_STATE_3_UNKNOWN,BA_LOOKAT_STATE_4_UNKNOWN} BaLookAtState;
enum model_render_depth_mode_e {MODEL_RENDER_DEPTH_FULL=1};
typedef struct {s32 unused;} ParticleEmitter;
typedef struct{float min[3],max[3];} ParticleSettingsVelocity,ParticleSettingsAcceleration;
typedef struct{ParticleSettingsVelocity velocity;ParticleSettingsAcceleration acceleration;} ParticleSettingsVelocityAcceleration;
typedef void BoneTransformList;
typedef struct struct_5d_s{ s32 unk0; f32 unk4[3]; f32 unk10; void (*unk14)(struct struct_5d_s *,s32); void (*unk18)(struct struct_5d_s *,s32);u8 unk1C,unk1D,unk1E,unk1F;} Struct5Ds;

#include "state_prototypes.h"
#include "state_external.h"
#include "support_prototypes.h"
extern s32 baphysics_type;
void bk_apply_pose_modifier(float scales[128][3]);
extern f32 baphysics_default_gravity,baphysics_default_terminal_velocity;
f32 ml_clamp_f(f32,f32,f32);
f32 climb_getRadius(void);
void climb_getBottom(f32 v[3]);
f32 ml_mapRange_f(f32,f32,f32,f32,f32);
void func_80299338(void);
void bk_set_stick(f32,f32);
bool can_view_first_person(void);
bool can_dive(void);
void baflag_clear(enum misc_flag_e);
void baflag_clearAll(void);
AnimCtrl *baanim_getAnimCtrlPtr(void);
void bs_clearState(void);
s32 bs_getState(void);
void bs_updateState(void);
void (*bsList_getEndMethod(s32 id))(void);
void (*bsList_getInitMethod(s32 id))(void);
void (*bsList_getUpdateMethod(s32 id))(void);
void (*bsList_getInterruptMethod(s32 id))(void);
f32 anim_getTimer(Animation*);
f32 anim_getDuration(Animation*);
enum asset_e anim_getIndex(Animation*);
void anim_setTimer(Animation*,f32);
void anim_setDuration(Animation*,f32);
void anim_setIndex(Animation*,enum asset_e);
void anim_resetSmooth(Animation*);
void anim_resetNow(Animation*);
f32 ml_min_f(f32,f32);
void bk_state_event(s32 type,s32 id,f32 value);
void bk_sound_event(int,float,int,int,int);
void bk_audio_reset(void);
void bk_audio_update(void);
BK_API float bk_state_get(int index);
#define FUNC_8030E624(id,v,rate) func_8030E760(id,v,rate)
extern f32 s_player_velocity[3],s_next_position[3],s_gravity,s_terminal_velocity;
#endif
