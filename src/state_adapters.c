#include "state_shim.h"
/* Original state callbacks are kept intact. This file defines the host
   boundary: contacts/input/resources and queued presentation events.
   Unsupported transitions latch an error instead of substituting a move. */
s32 baphysics_type;
f32 baphysics_default_gravity=-2700,baphysics_default_terminal_velocity=-4000;
extern AnimCtrl *playerAnimCtrl;
static Animation animation;
static AnimCtrl ctrl;
static u32 held_mask,old_mask;
static int host_buttons[BUTTON_max];
static f32 floor_y;
extern s32 host_transformation;
static int host_frame;
static int host_collidable=1;
static int wading_boots;
static float turbo_duration=20;
static int surface_material=2;
static void host_object_before(void);
static void host_climb_before(void),host_climb_after(void),reset_host_extensions(void);
static float model_extra_y,model_scale=1,left_eye,right_eye;
static int model_alpha=255,model_visible=1,requested_form=1;static float model_rgb[3]={255,255,255};
static void (*pose_callback)(void);
static void (*animation_modifier)(uintptr_t,uintptr_t);
static float water_y;
static int water_present;
static s32 state_error,upper,feet,ass,eye,events_count;
extern s32 D_80385F30[0x2c],D_80385FE0,D_80385FE4,D_80385FE8;
extern f32 D_80385FEC,D_8037C2E4;
#define items D_80385F30
static s32 used_abilities;
static struct {s32 type,id;f32 value,level,source,action;} events[256];
static f32 marker_radius=30,ideal_pitch,ideal_roll,model_y;
static int model_direction=PLAYER_MODEL_DIR_BANJO,turbo_shoes;
static float upper_timer;
static int upper_pending;
static float material_drag[5];
static int material_override[5];
static struct {s32 id;void (*init)(void),(*update)(void),(*end)(void),(*interrupt)(void);} dispatch[]={
#include "dispatch.inc"
};
static int dispatch_index(s32 state){for(unsigned i=0;i<sizeof(dispatch)/sizeof(dispatch[0]);i++)if(dispatch[i].id==state)return (int)i;return -1;}
void (*bsList_getEndMethod(s32 id))(void){int i=dispatch_index(id);return i<0?NULL:dispatch[i].end;}
void (*bsList_getInitMethod(s32 id))(void){int i=dispatch_index(id);if(i<0&&id)state_error=id;return i<0?NULL:dispatch[i].init;}
void (*bsList_getUpdateMethod(s32 id))(void){int i=dispatch_index(id);if(i<0)state_error=id;return i<0?NULL:dispatch[i].update;}
void bk_state_event(s32 type,s32 id,f32 value){if(events_count<256){events[events_count].level=22000;events[events_count].source=0;events[events_count].action=0;events[events_count].type=type;events[events_count].id=id;events[events_count].value=value;events_count++;}}

f32 ml_min_f(f32 a,f32 b){return a<b?a:b;}
f32 ml_max_f(f32 a,f32 b){return a>b?a:b;}
int ml_min_w(int a,int b){return a<b?a:b;}
f32 ml_clamp_f(f32 v,f32 lo,f32 hi){return v<lo?lo:v>hi?hi:v;}
f32 ml_mapRange_f(f32 x,f32 a,f32 b,f32 c,f32 d){return c+(x-a)/(b-a)*(d-c);}
f32 ml_interpolate_f(f32 t,f32 a,f32 b){return a+t*(b-a);}
f32 mlNormalizeAngle(f32 a){while(a<0)a+=360;while(a>=360)a-=360;return a;}
f32 mlDiffDegF(f32 a,f32 b){f32 d=b-a;while(d>180)d-=360;while(d< -180)d+=360;return d;}
void ml_vec3f_clear(f32 v[3]){v[0]=v[1]=v[2]=0;}
int func_8025801C(f32 v[3],f32 *out){if(v[0]==0&&v[2]==0)return 0;*out=atan2f(v[0],v[2])*57.29577951f;return 1;}



f32 bastick_getAngleRelativeToBanjo(void){return bastick_getAngle();}

bool ability_hasLearned(enum ability_e id){return id>=0&&id<0x14;}
void ability_setUsedWithDialog(enum ability_used_e id){used_abilities|=1<<id;bk_state_event(4,id,0);}




void climb_release(void){bk_state_event(8,0,0);}
bool player_inWater(void){return player_getWaterState()!=0;}



bool player_isFallTumbling(void){s32 damage;return !player_isStable()&&bafalldamage_get_damage(&damage)!=0;}
f32 playerPosition_getY(void){return s_next_position[1];}
f32 func_80294438(void){return floor_y;}

bool func_8028B394(void){return 0;}

void code_14420_setUpdateTypes(enum baanim_update_type_e anim,enum yaw_state_e yaw,s32 control,BaPhysicsType physics){baanim_setUpdateType(anim);yaw_setUpdateState(yaw);func_8029957C(control);baphysics_set_type(physics);}
static struct {float remaining;GenFunction_0 f0;GenFunction_3 f3;int args[3];} timed[32];
static void timed_update(void){for(int i=0;i<32;i++)if(timed[i].f0||timed[i].f3){timed[i].remaining-=time_getDelta();if(timed[i].remaining<=0){GenFunction_0 f0=timed[i].f0;GenFunction_3 f3=timed[i].f3;int a=timed[i].args[0],b=timed[i].args[1],c=timed[i].args[2];memset(&timed[i],0,sizeof(timed[i]));if(f0)f0();else f3(a,b,c);}}}
void timedFunc_set_0(float delay,GenFunction_0 callback){for(int i=0;i<32;i++)if(!timed[i].f0&&!timed[i].f3){timed[i].remaining=delay;timed[i].f0=callback;return;}bk_state_event(28,100,delay);}
void timedFunc_set_3(float delay,GenFunction_3 callback,int a,int b,int c){for(int i=0;i<32;i++)if(!timed[i].f0&&!timed[i].f3){timed[i].remaining=delay;timed[i].f3=callback;timed[i].args[0]=a;timed[i].args[1]=b;timed[i].args[2]=c;return;}bk_state_event(28,101,delay);}
static int input_held(s32 id){return bakey_held(id)!=0;}
















void modelAppendages_setKazooiesUpperHalfVisibility(bool show){upper=show;}
void modelAppendages_setKazooiesAssVisibility(bool show){ass=show;}
void modelAppendages_setKazooiesFeetAndShoesVisibility(bool show){feet=show;}





void baMotor_80250D94(f32 a,f32 b,f32 c){(void)b;(void)c;bk_state_event(6,0,a);}
void func_802915CC(f32 value){marker_radius=value;}
void func_802915B8(void){marker_radius=30;}





void func_802927E0(f32 yaw,f32 speed){bk_state_event(2,1,yaw+speed);}
void func_802929F8(void){bk_state_event(2,2,0);}
void func_8029C348(void){bk_state_event(2,3,0);}














int commonParticle_new(enum common_particle_e id,int arg){bk_state_event(3,id,arg);return events_count;}
BK_API void bk_state_reset(float x,float y,float z){bk_math_init();memset(timed,0,sizeof(timed));reset_host_extensions();surface_material=2;D_8037C2E4=0;func_8029CF6C();wading_boots=0;turbo_duration=20;host_frame=0;host_collidable=1;model_scale=1;model_alpha=255;model_visible=1;requested_form=1;animation_modifier=NULL;pose_callback=NULL;for(int i=0;i<3;i++)model_rgb[i]=255;baeyes_reset();func_80290070();model_direction=PLAYER_MODEL_DIR_BANJO;turbo_shoes=0;upper_timer=0;model_y=0;memset(material_override,0,sizeof(material_override));for(int i=0;i<8;i++)batimer_set(i,0);bk_demo_reset(x,y,z);memset(&ctrl,0,sizeof(ctrl));memset(&animation,0,sizeof(animation));ctrl.animation=&animation;playerAnimCtrl=&ctrl;memset(items,0,sizeof(items));items[ITEM_14_HEALTH]=8;items[ITEM_15_HEALTH_TOTAL]=8;items[ITEM_17_AIR]=3600;items[ITEM_16_LIFE]=3;D_80385FE0=D_80385FE4=D_80385FE8=0;D_80385FEC=0;items[ITEM_D_EGGS]=100;items[ITEM_F_RED_FEATHER]=50;items[ITEM_10_GOLD_FEATHER]=10;held_mask=old_mask=0;memset(host_buttons,0,sizeof(host_buttons));bakey_reset();floor_y=y;state_error=upper=feet=ass=events_count=used_abilities=0;eye=1;baphysics_type=0;bs_clearState();baflag_clearAll();bainput_reset();bastick_reset();yaw_init();pitch_reset();roll_reset();anctrl_reset(&ctrl);baanim_setDurationRange(.01,100);baanim_setVelocityMapRanges(0,1000,.1,10);bk_probe_set_environment(1,0,0);bacarry_init();func_80296C30();func_80296CB4(BA_REBOUND_1_UNK);basfx_reset();bk_footsteps_reset();bs_setState(BS_1_IDLE);}
BK_API void bk_state_input(float amount,float world_yaw,int buttons){old_mask=held_mask;held_mask=(u32)buttons;for(int i=0;i<BUTTON_max;i++)host_buttons[i]=(held_mask&(1u<<i))?host_buttons[i]+1:0;bakey_update();bk_set_stick(ml_clamp_f(amount,0,1),world_yaw);}
BK_API void bk_state_contact(int stable,int water,float floor){bk_probe_set_environment(stable,water?(bsbswim_underwater()?2:1):0,bsbfly_inSet(bs_getState())||bs_getState()==BS_8C_BEE_FLY);floor_y=floor;if(stable){baflag_clear(BA_FLAG_12_HAS_FLAPPED);baflag_clear(BA_FLAG_5_HAS_PECKED);}}
BK_API void bk_state_tick(void){if(state_error)return;if(upper_timer>0){upper_timer-=time_getDelta();if(upper_timer<=0)upper=upper_pending;}timed_update();host_object_before();host_climb_before();balookat_update();bs_updateState();if(state_error)return;if(baphysics_type==BA_PHYSICS_NORMAL)baphysics_set_target_yaw(yaw_getIdeal());if(baphysics_type==BA_PHYSICS_INVERTED_YAW)baphysics_set_target_yaw(mlNormalizeAngle(yaw_getIdeal()+180));if(baphysics_type==BA_PHYSICS_AIRBORN&&bastick_distance()>0)baphysics_set_target_yaw(bastick_getAngleRelativeToBanjo());switch(baphysics_type){case BA_PHYSICS_GOTO:__baphysics_update_goto();break;case BA_PHYSICS_TRANSFORM:__baphysics_update_transform();break;case BA_PHYSICS_NONE:case BA_PHYSICS_FREEZE:break;case BA_PHYSICS_CLIMB:__baphysics_update_climb();break;case BA_PHYSICS_NO_GRAVITY:__baphysics_update_no_gravity();break;case BA_PHYSICS_UNK8:func_8029737C();break;case BA_PHYSICS_UNK4:func_8029740C();break;case BA_PHYSICS_UNK1:func_802971DC();break;default:__baphysics_update_normal();break;}host_climb_after();func_80294BDC();basfx_update();bk_audio_update();func_803465E4();host_frame++;bainput_update();stateTimer_update();baiFrame_update();bafalldamage_update();func_802993C8();pitch_update();roll_update();func_80290108();baeyes_update();baAnim_update();if(pose_callback){void(*callback)(void)=pose_callback;pose_callback=NULL;callback();}}
BK_API float bk_state_get(int index){if(index<6)return bk_demo_get(index);if(index==6)return baiFrame_getState()==IFRAME_INVICIBLE;if(index==7){s32 d;bafalldamage_get_damage(&d);return d;}if(index==8){s32 d;return bafalldamage_get_damage(&d);}if(index==9)return bs_getState();if(index==10)return anctrl_getIndex(&ctrl);if(index==11)return anctrl_getAnimTimer(&ctrl);if(index==12)return yaw_get();if(index==13)return upper;if(index==14)return feet;if(index==15)return ass;if(index==16)return (int)(1+7*right_eye);if(index==17)return state_error;if(index==18)return bsclaw_hitboxActive();if(index==19)return bstwirl_hitboxActive();if(index==20)return items[ITEM_D_EGGS];if(index==21)return events_count;if(index==22)return marker_radius;if(index==23)return model_direction;if(index==24)return bsbpeck_hitboxActive();if(index==25)return bsbbuster_hitboxActive();if(index==26)return bsbbarge_hitboxActive();if(index==27)return bs_getState()>=BS_1A_WONDERWING_ENTER&&bs_getState()<=BS_1E_WONDERWING_EXIT;if(index==28)return items[ITEM_10_GOLD_FEATHER];if(index==29)return items[ITEM_14_HEALTH];if(index==30)return pitch_get();if(index==31)return roll_get();if(index==32)return model_y+model_extra_y;if(index==33)return items[ITEM_F_RED_FEATHER];if(index==34)return bsbfly_bombHitboxActive();if(index==35)return bsbswim_underwater();if(index==36)return baphysics_type;if(index==37)return wading_boots;if(index==38)return turbo_shoes;if(index==39)return host_transformation;if(index==40)return items[ITEM_17_AIR];if(index==42)return model_scale;if(index==43)return left_eye;if(index==44)return right_eye;if(index==45)return model_alpha/255.f;if(index==46)return model_visible;if(index>=47&&index<=49)return model_rgb[index-47]/255.f;return 0;}
BK_API float bk_state_event_get(int index,int field){if(index<0||index>=events_count)return 0;return field==0?events[index].type:field==1?events[index].id:field==2?events[index].value:field==3?events[index].level:field==4?events[index].source:field==5?events[index].action:0;}
BK_API void bk_state_events_clear(void){events_count=0;}


void func_80292864(f32 angle,f32 speed){bk_state_event(2,5,angle+speed);}
void func_80292974(f32 angle,f32 speed,f32 height){bk_state_event(2,6,angle+speed+height);}
void func_8032728C(f32 pos[3],f32 radius,s32 kind,int (*filter)(Actor*)){Actor host_target={0,0};if(filter(&host_target))bk_state_event(12,kind,radius);(void)pos;}












void baModel_80292048(s32 index,f32 pitch,f32 yaw,f32 roll){bk_state_event(14,index,pitch+yaw+roll);}
void baMarker_8028D638(s32 kind,s32 radius){bk_state_event(15,kind,(f32)radius);}
void baModel_setDirection(enum player_model_direction_e dir){model_direction=dir;}
void modelAppendages_setKazooiesUpperHalfVisibilityAndTimer(bool show,f32 timer){if(timer<=0)upper=show;upper_pending=show;upper_timer=timer;}
void modelAppendages_setTurboTrainersVisibility(bool show){turbo_shoes=show;}
bool modelAppendages_hideTurboTrainers(void){return turbo_shoes!=0;}
void func_8029C22C(void){bk_state_event(2,7,0);}
void func_8029C3E8(f32 lo,f32 hi){bk_state_event(2,8,(lo+hi)*.5f);}


f32 get_turbo_duration(void){return turbo_duration;}
void func_803219F4(s32 kind){bk_state_event(16,kind,0);}


void func_8025A55C(s32 id,s32 time,s32 channel){bk_state_event(17,id,(f32)(time+channel));}
void midichannel_incOrDecCounter(bool enabled){bk_state_event(17,0,enabled);}
void func_8025A7DC(enum comusic_e id){bk_state_event(17,id,0);}
void func_802D8BE4(bool gold){bk_state_event(18,gold,0);}
void coMusicPlayer_playMusic(enum comusic_e id,s32 volume){bk_state_event(17,id,(f32)volume);}
void comusic_8025AB44(enum comusic_e id,s32 a,s32 b){bk_state_event(17,id,(f32)(a+b));}
void func_8029445C(f32 pos[3]){pos[0]=s_next_position[0];pos[1]=floor_y;pos[2]=s_next_position[2];}
void func_802BB3DC(s32 joint,f32 displacement,f32 duration){bk_state_event(19,joint,displacement+duration);}
/* The host owns the camera, and this build exposes no dive environment yet. */
bool can_view_first_person(void){return false;}
bool can_dive(void){return player_inWater();}

static f32 damage_origin[3]={0,0,-1};
void func_80292900(f32 yaw,f32 speed){bk_state_event(2,9,yaw+speed);}
void func_8029B930(void){bk_state_event(20,1,0);}
void func_80294980(f32 dst[3]){ml_vec3f_copy(dst,damage_origin);}
int func_80257F18(f32 src[3],f32 target[3],f32 *yaw){f32 delta[3]={target[0]-src[0],0,target[2]-src[2]};return func_8025801C(delta,yaw);}
void func_8029151C(s32 id){bk_state_event(15,id,1);}
void ncbadie_func_802BF2C0(f32 duration){bk_state_event(21,0,duration);}
void func_8029C984(void){bk_state_event(17,COMUSIC_1A_DEATH,1);}
void baMarker_collisionOff(void){host_collidable=0;bk_state_event(15,0,0);}
void baMarker_collisionOn(void){host_collidable=1;bk_state_event(15,0,1);}



void func_8029B890(void){bk_state_event(20,2,0);}
bool floor_isCurrentFloorunk59(void){return water_present;}
f32 floor_getCurrentFloorYPosition(void){return water_present?water_y:floor_y;}
void func_80291548(void){bk_state_event(15,0,2);}
void baModel_setYDisplacement(f32 value){model_y=value;}



/* Explicit host contracts for water, camera aim and wall contacts. These are
   supplied by the receiving game, not emulations of BK world/actor systems. */
static float wall_normal[3],camera_pitch,camera_yaw;
static int wall_hit;
static u32 random_seed=1;
static BKCollisionTriangle wall_triangle,floor_triangle;
static ParticleEmitter host_particle;
BK_API void bk_state_water(int present,float surface){water_present=present;water_y=surface;}
BK_API void bk_state_wall(int hit,float nx,float ny,float nz,int flags){wall_hit=hit;wall_normal[0]=nx;wall_normal[1]=ny;wall_normal[2]=nz;wall_triangle.flags=(u32)flags;}
BK_API void bk_state_camera(float pitch,float yaw){camera_pitch=pitch;camera_yaw=yaw;}
BK_API int bk_state_request(int id){/* External pads/host transitions, checked against compiled table. */if(state_error||dispatch_index(id)<0)return 0;bs_setState(id);return state_error==0;}
void func_80256E24(f32 d[3],f32 pitch,f32 yaw,f32 x,f32 y,f32 z){func_80256D0C(pitch,yaw,x,y,z,d,d+1,d+2);}
void ml_vec3f_normalize(f32 v[3]){float n=sqrtf(v[0]*v[0]+v[1]*v[1]+v[2]*v[2]);if(n>0)ml_vec3f_scale(v,1/n);}
s32 globalTimer_getTime(void){return host_frame;}
s32 globalTimer_getTimeMasked(s32 mask){return host_frame&mask;}
f32 randf(void){random_seed=random_seed*1664525u+1013904223u;return (random_seed>>8)*(1.0f/16777216.0f);}
f32 randf2(f32 lo,f32 hi){return lo+(hi-lo)*randf();}
enum level_e level_get(void){return LEVEL_1_MUMBOS_MOUNTAIN;}
enum map_e gsworld_getMap(void){return MAP_1_SM_SPIRAL_MOUNTAIN;}
bool player_isInRBB(void){return false;}
void progressDialog_showDialogMaskZero(enum file_progress_e flag){bk_state_event(23,flag,0);}
void func_80294378(s32 mode){bk_state_event(24,mode,0);}
void func_802906A4(s32 mode){bk_state_event(24,mode,1);}
s32 func_80294524(void){return water_present&&playerPosition_getY()>=water_y-135;}
s32 func_80294530(void){return wall_hit;}
void func_802944D0(f32 v[3]){ml_vec3f_copy(v,wall_normal);}
u32 func_80294684(void){return 0;}
BKCollisionTriangle *func_802946F0(void){return wall_hit?&wall_triangle:NULL;}
BKCollisionTriangle *func_8029463C(void){return player_isStable()?&floor_triangle:NULL;}
f32 func_8029494C(void){return ml_max_f(0,-s_player_velocity[1]);}
void func_80294A64(f32 p[3]){ml_vec3f_copy(damage_origin,p);}
void viewport_getLookVector(f32 v[3]){func_80256E24(v,camera_pitch,camera_yaw+180,0,0,1);}
void viewport_getRotation_vec3f(f32 v[3]){v[0]=camera_pitch;v[1]=camera_yaw;v[2]=0;}
void func_80293D48(f32 a,f32 b){bk_state_event(25,1,a+b);}
void func_80293D74(void){bk_state_event(25,0,0);}
void func_802914CC(s32 id){bk_state_event(15,id,3);}
void ncbafly_func_802BFE50(f32 a,f32 b,f32 c){bk_state_event(25,2,a+b+c);}
void ncbafly_func_802BFE74(bool active){bk_state_event(25,3,active);}
void ncDynamicCam5_func_802BF590(f32 v[3]){bk_state_event(25,4,v[1]);}
void func_803541C0(s32 id){bk_state_event(2,id,0);}
void func_803541CC(s32 id){bk_state_event(2,id,0);}
void func_80354030(f32 pos[3],f32 size){bk_state_event(2,10,size);(void)pos;}




void baModel_8029223C(f32 v[3]){playerPosition_get(v);v[1]+=60;}
void baModel_80292260(f32 v[3]){baModel_8029223C(v);}
ParticleEmitter *func_8029B950(f32 pos[3],f32 radius){bk_state_event(3,5,radius);(void)pos;return &host_particle;}
void particleEmitter_setParticleVelocityRange(ParticleEmitter *p,f32 a,f32 b,f32 c,f32 d,f32 e,f32 f){(void)p;(void)a;(void)b;(void)c;(void)d;(void)e;(void)f;}
void particleEmitter_emitN(ParticleEmitter *p,s32 n){(void)p;bk_state_event(3,6,n);}
void func_8029C304(s32 id){bk_state_event(2,11,id);}
void func_8029C4E4(bool id){bk_state_event(2,12,id);}

static float pole_bottom[3],pole_top,pole_radius=35;
static int pole_touch;
extern u8 D_8037D3D8;
BK_API void bk_state_pole(int touching,float x,float bottom,float z,float top,float radius){pole_touch=touching;pole_bottom[0]=x;pole_bottom[1]=bottom;pole_bottom[2]=z;pole_top=top;pole_radius=ml_max_f(radius,1);}
void climb_getBottom(f32 v[3]){ml_vec3f_copy(v,pole_bottom);}
f32 climb_getBottomY(void){return pole_bottom[1];}
f32 climb_getTopY(void){return pole_top;}
f32 climb_getRadius(void){return pole_radius;}
u8 func_8029825C(void){return 2;}
f32 ml_mapAbsRange_f(f32 x,f32 a,f32 b,f32 c,f32 d){return (x<0?-1:1)*ml_map_f(mlAbsF(x),a,b,c,d);}
void baModel_80292158(f32 y){model_extra_y=y;}
f32 baModel_80292230(void){return model_extra_y;}
void playerPosition_addY(f32 y){s_next_position[1]+=y;}




f32 func_8029B56C(f32 y,f32 target,f32 vy,f32 g){float discriminant=vy*vy+2*g*(target-y);return discriminant>=0&&g!=0?(-vy-sqrtf(discriminant))/g:1;}

static void host_climb_before(void){if(pole_touch&&bsclimb_inSet(bs_getState()))bs_checkInterrupt(BS_INTR_C_CLIMB);}
static void host_climb_after(void){if(baphysics_type==BA_PHYSICS_CLIMB){s_next_position[1]=ml_clamp_f(s_next_position[1],pole_bottom[1],pole_top);}}
static void reset_host_extensions(void){water_present=wall_hit=pole_touch=0;water_y=camera_pitch=camera_yaw=model_extra_y=0;random_seed=1;memset(wall_normal,0,sizeof(wall_normal));baflap_reset();bk_audio_reset();}
bool isPlayerInHazard(void){return false;}
void baModel_80292078(s32 joint,f32 displacement){bk_state_event(14,joint,displacement);}
void modelAppendages_setWadingBootsVisibility(bool visible){wading_boots=visible;}
BK_API int bk_state_pickup(int kind,float duration){if(state_error||duration<=0)return 0;if(kind==1){func_802A6388(duration);bs_setState(BS_25_LONGLEG_ENTER);return 1;}if(kind==2){turbo_duration=duration;baflag_set(BA_FLAG_10_TOUCHING_TURBO_TRAINERS);bs_setState(BS_14_BTROT_ENTER);return 1;}return 0;}
/* Transformation host selection. The original Mumbo/cutscene actor sequence
   is not reproduced by selecting a form in the test host. */
extern s32 host_transformation;
BK_API int bk_state_transform(int form){static const int idle[]={0,BS_1_IDLE,BS_35_ANT_IDLE,BS_48_PUMPKIN_IDLE,BS_67_WALRUS_IDLE,BS_5E_CROC_IDLE,BS_85_BEE_IDLE,BS_33_WASHY_UNKNOWN};if(form<1||form>7||state_error)return 0;float x=s_next_position[0],y=s_next_position[1],z=s_next_position[2];bk_state_reset(x,y,z);host_transformation=form;bs_setState(idle[form]);return 1;}








void player_getRotation(f32 v[3]){v[0]=pitch_get();v[1]=yaw_get();v[2]=roll_get();}
void func_8028E9C4(s32 bone,f32 v[3]){(void)bone;playerPosition_get(v);v[1]+=40;}
void modelRender_setDepthMode(enum model_render_depth_mode_e mode){(void)mode;}
BKModelBin *modelRender_draw(Gfx **gdl,Mtx **mtx,f32 p[3],f32 rot[3],f32 scale,f32 *extra,BKModelBin *model){(void)gdl;(void)mtx;(void)p;(void)rot;(void)extra;bk_state_event(26,0,scale);return model;}
void baModel_setPostDraw(void (*draw)(Gfx**,Mtx**,void*)){bk_state_event(26,1,draw!=NULL);}
enum asset_e func_80294974(void){return ASSET_34E_MODEL_BANJOKAZOOIE_HIGH_POLY;}
void *assetcache_get(enum asset_e id){bk_state_event(26,id,1);return NULL;}
s32 assetcache_release(void *asset){(void)asset;return 0;}
void func_8025A2FC(s32 id,s32 duration){bk_state_event(17,id,duration);}
void comusic_playTrack(enum comusic_e id){bk_state_event(17,id,1);}
void func_8025AB00(void){bk_state_event(17,0,0);}
/* Item/world gates for this independent host. Cheats, save progress and map
   hazards are absent. Original resource caps/air update execute above them. */
bool func_802E4A08(void){return false;}
s32 ucode_stub3(void){return 0;}
bool volatileFlag_get(enum volatile_flags_e flag){(void)flag;return false;}
bool fileProgressFlag_get(enum file_progress_e flag){(void)flag;return false;}
void code_73640_printItemCount(enum item_e item){bk_state_event(22,item,item_getCount(item));}
s32 itemscore_noteScores_get(enum level_e level){(void)level;return 0;}
void itemscore_noteScores_update(s32 count){bk_state_event(27,0,count);}
s32 gsworld_getUnk0(void){return 2;}
s32 ncCamera_getType(void){return 1;}
bool func_8028F070(void){return true;}
int func_8028EC04(void){return host_transformation!=1||items[ITEM_14_HEALTH]==0||bs_getState()==BS_54_SWIM_DIE;}
int gctransition_done(void){return 1;}
bool func_80347A4C(void){return true;}
s32 levelSpecificFlags_get(s32 flag){(void)flag;return 0;}
s32 getGameMode(void){return 0;}
s32 volatileflag_func_80320708(void){return 1;}
bool volatileflag_stub2(void){return true;}
s32 randi2(s32 lo,s32 hi){return lo+(s32)(randf()*(hi-lo));}
int func_802FAFE8(enum item_e item){(void)item;return 1;}

void func_80346CE8(void){D_80385FE4=0;}
BK_API void bk_state_hurt(int amount){
 int state=bs_getState();
 if(amount<=0||items[ITEM_14_HEALTH]==0||state==BS_54_SWIM_DIE||baiFrame_getState()==IFRAME_INVICIBLE||bk_state_get(27)||!host_collidable)return;
 float p[3]={s_next_position[0],s_next_position[1],s_next_position[2]-1};
 func_80296CB4(BA_REBOUND_1_UNK);func_80296CC0(p);
 int extra=ml_min_w(amount,items[ITEM_14_HEALTH])-1;
 if(extra>0)item_adjustByDiffWithHud(ITEM_14_HEALTH,-extra);
 int response=bs_checkInterrupt(BS_INTR_20);
 if(response==2)baiFrame_start();else if(extra>0)item_adjustByDiffWithHud(ITEM_14_HEALTH,extra);
}


void bk_sound_event(int id,float pitch,int level,int source,int action){int index=events_count;bk_state_event(1,id,pitch);if(index<256){events[index].level=level;events[index].source=source;events[index].action=action;}}
extern s32 bk_surface_flags;
extern f32 bk_surface_normal[3];
extern f32 D_8037C2E4;

BK_API void bk_state_surface(int material,float nx,float ny,float nz,int flags,int dangerous){
 float n=sqrtf(nx*nx+ny*ny+nz*nz);if(n<=0||ny<=0)return;
 bk_surface_normal[0]=nx/n;bk_surface_normal[1]=ny/n;bk_surface_normal[2]=nz/n;
 bk_surface_flags=flags;surface_material=material>=0&&material<5?material:2;
 if(dangerous)baflag_set(BA_FLAG_13_TOUCHING_DANGEROUS_GROUND);else baflag_clear(BA_FLAG_13_TOUCHING_DANGEROUS_GROUND);
}
u32 func_80294660(void){return bk_surface_flags|1;}
u32 func_80294610(u32 mask){return bk_surface_flags&mask;}
f32 func_802944A8(void){return atan2f(sqrtf(bk_surface_normal[0]*bk_surface_normal[0]+bk_surface_normal[2]*bk_surface_normal[2]),bk_surface_normal[1])*57.29577951f;}
void func_80352CF4(f32 pos[3],f32 velocity[3],f32 size,f32 lifetime){(void)pos;(void)velocity;bk_state_event(2,20,size+lifetime);}
static Struct5Ds footsteps;
extern Struct5Ds *D_8037D190;
void bk_footsteps_reset(void){memset(&footsteps,0,sizeof(footsteps));D_8037D190=&footsteps;footsteps.unk1F=1;footsteps.unk1C=sfxsource_createSfxsourceAndReturnIndex();footsteps.unk1D=sfxsource_createSfxsourceAndReturnIndex();}
s32 func_802944F4(void){return surface_material;}
f32 func_8033DE30(s32 type){static const float values[]={0,.07f,.29f,.15f,.05f};return type>=0&&type<5?values[type]:.29f;}
s32 func_803246B4(enum map_e map,s32 flags){(void)map;(void)flags;return 2;}
void func_8029C5E8(void){func_8029AE1C();}
s32 controller_getStartButton(s32 controller){(void)controller;return host_buttons[0];}
s32 controller_copySideButtons(s32 controller,s32 *dst){(void)controller;memcpy(dst,host_buttons+BUTTON_Z,3*sizeof(s32));return 0;}
void controller_copyDpadButtons(s32 controller,s32 *dst){(void)controller;memcpy(dst,host_buttons+BUTTON_D_UP,4*sizeof(s32));}
void controller_copyFaceButtons(s32 controller,s32 *dst){(void)controller;memcpy(dst,host_buttons+BUTTON_A,6*sizeof(s32));}
int gctransition_8030BDC0(void){return 0;}
static Actor host_object;
static ActorMarker host_marker={&host_object,1};
static float throw_target[3];
static int sled_visible;
Actor *marker_getActor(ActorMarker *marker){return marker?marker->actor:&host_object;}

void baModel_getPosition(f32 p[3]){playerPosition_get(p);p[1]+=60;}
void get_throw_target_position(f32 p[3]){ml_vec3f_copy(p,throw_target);}
void func_80294A8C(int enabled){bk_state_event(15,1,enabled);}


void func_8029C674(void){bk_state_event(25,5,1);}
void func_8029C6D0(void){}
void func_8029C748(void){bk_state_event(25,5,0);}
ParticleEmitter *func_802F1EC8(f32 p[3]){return func_8029B950(p,0);}
void baModel_80292554(f32 p[3]){playerPosition_get(p);}
void baModel_80292578(f32 p[3]){playerPosition_get(p);}
void func_8025A58C(s32 id,s32 duration){bk_state_event(17,id,duration);}
f32 func_8029B41C(void){return yaw_get();}
void func_8029B6F0(void){bk_state_event(20,2,0);}
void func_8025A904(void){bk_state_event(17,0,0);}
void modelAppendages_setSledVisibility(bool visible){sled_visible=visible;}
BK_API int bk_state_carry(int object_id,float target_x,float target_y,float target_z){if(host_transformation!=1||state_error)return 0;host_marker.id=object_id;host_object.marker=&host_marker;host_object.unk138_22=1;host_object.unk138_21=0;throw_target[0]=target_x;throw_target[1]=target_y;throw_target[2]=target_z;bacarry_set_marker(&host_marker);bs_setState(BS_3A_CARRY_IDLE);return 1;}
BK_API int bk_state_throw(void){if(!bacarry_getMarker()||!stateTimer_isDone(STATE_TIMER_1_THROW))return 0;bs_setState(BS_5B_CARRY_THROW);return 1;}
BK_API float bk_state_object(int field){if(field==0)return host_marker.id;if(field>=1&&field<=3)return host_object.position[field-1];if(field==4)return host_object.unk138_21;if(field==5)return bacarry_getMarker()!=NULL;if(field==6)return sled_visible;return 0;}
static void host_object_before(void){if((bs_getState()==BS_3A_CARRY_IDLE||bs_getState()==BS_3B_CARRY_WALK)&&bacarry_getMarker())bacarry_set_marker(bacarry_getMarker());}

void (*bsList_getInterruptMethod(s32 id))(void){int i=dispatch_index(id);return i<0?NULL:dispatch[i].interrupt;}
u32 player_getTransformation(void){return host_transformation;}
f32 player_getYaw(void){return yaw_get();}
s32 bsStoredState_getTrotFlag(void){return bakey_held(BUTTON_Z)&&bsbtrot_inSet(bs_getState());}
ActorMarker *baMarker_8028D688(void){return &host_marker;}
ActorMarker *func_80291660(void){return &host_marker;}
void func_80330FCC(ActorMarker *marker,s32 p[3]){Actor *a=marker_getActor(marker);for(int i=0;i<3;i++)p[i]=(s32)a->position[i];}
void ml_vec3w_to_vec3f(f32 dst[3],s32 src[3]){for(int i=0;i<3;i++)dst[i]=src[i];}
void ml_vec3f_to_vec3h(s16 dst[3],f32 src[3]){for(int i=0;i<3;i++)dst[i]=(s16)src[i];}
void item_set(s32 item,s32 count){item_adjustByDiffWithHud(item,count-item_getCount(item));}

bool baMarker_isCollidable(void){return host_collidable;}
void codeA960_forceLoadzone(s32 reason){bk_state_event(20,3,reason);}
void func_80294A58(enum asset_e id){bk_state_event(26,id,2);}

static Actor jiggy_actor;static ActorMarker jiggy_marker={&jiggy_actor,2};
Actor *actor_spawnWithYaw_s16(enum actor_e id,s16 p[3],s32 yaw){memset(&jiggy_actor,0,sizeof(jiggy_actor));jiggy_actor.marker=&jiggy_marker;for(int i=0;i<3;i++)jiggy_actor.position[i]=p[i];jiggy_actor.yaw=yaw;bk_state_event(29,id,0);return &jiggy_actor;}
void chJigsawDance_setState(Actor *actor,u32 state){(void)actor;bk_state_event(29,state,1);}

enum actor_e baMarker_getCarriedObjectActorId(void){return ACTOR_29_ORANGE_COLLECTIBLE;}
void bacarriedobj_spawn(enum actor_e id){host_marker.id=id;host_object.unk138_22=1;host_object.unk138_21=0;bacarry_set_marker(&host_marker);bs_setState(BS_3A_CARRY_IDLE);}
bool func_8028ABB8(void){return true;}


BK_API int bk_state_interrupt(int id,int parameter,float x,float y,float z){if(state_error||id<0||id>BS_INTR_37)return 0;float p[3]={x,y,z};func_80296CB4(parameter);func_80296CC0(p);func_80296CA8(&host_marker);return bs_checkInterrupt(id);}
f32 modelAppendages_showBanjosLeftEye(void){return left_eye;}
f32 modelAppendages_showBanjosRightEye(void){return right_eye;}
void modelAppendages_setBanjosLeftEyeVisibility(f32 p){left_eye=p;}
void modelAppendages_setBanjosRightEyeVisibility(f32 p){right_eye=p;}
void get_talk_target_position(f32 p[3]){ml_vec3f_copy(p,throw_target);}
void func_8028FAB0(f32 p[3]){ml_vec3f_copy(s_next_position,p);}
void baModel_setScale(f32 scale){model_scale=scale;}
s32 jiggyscore_total(void){return item_getCount(ITEM_E_JIGGY);}
void func_8028F918(s32 state){bk_state_event(30,3,state);}
void transitionToMap(enum map_e map,s32 exit,s32 mode){bk_state_event(30,map,exit+mode);}
bool gcdialog_showDialog(s32 text_id,s32 mode,f32 *position,ActorMarker *marker,void(*callback)(ActorMarker*,enum asset_e,s32),void(*secondary)(ActorMarker*,enum asset_e,s32)){(void)position;(void)marker;(void)callback;(void)secondary;bk_state_event(32,text_id,mode);return true;}
void func_80295C08(void(*callback)(void)){pose_callback=callback;}
BK_API int bk_state_focus(int mode,float x,float y,float z){if(mode<0||mode>4||state_error)return 0;balookat_init();if(mode){float p[3]={x,y,z};balookat_push(mode);balookat_set_position(p);ml_vec3f_copy(throw_target,p);}return 1;}

/* Receiving-engine presentation boundary for scripted character states.
 * These report requests; they do not emulate the original world/particle engine. */
static int first_person_active;static float first_person_rotation[3],first_person_position[3];
void bk_apply_pose_modifier(float scales[128][3]){if(animation_modifier)animation_modifier((uintptr_t)scales,0);}
void baanim_setModifyMethod(void(*callback)(uintptr_t,uintptr_t)){animation_modifier=callback;}
void boneTransformList_setBoneScale(BoneTransformList *p,s32 bone,float scale[3]){if(p&&bone>=0&&bone<128)memcpy(((float(*)[3])p)[bone],scale,3*sizeof(float));}
bool baanim_isAnimID(enum asset_e id){return anctrl_getIndex(baanim_getAnimCtrlPtr())==id;}
void baModel_setEnvAlpha(s32 alpha){model_alpha=alpha;bk_state_event(33,0,alpha);}
void baModel_setVisible(s32 visible){model_visible=visible;bk_state_event(33,1,visible);}
void baModel_updateModel(void){bk_state_event(33,2,host_transformation);}
void func_8031B990(s32 red,s32 blue,s32 green){model_rgb[0]=red;model_rgb[1]=blue;model_rgb[2]=green;bk_state_event(33,3,red);bk_state_event(33,4,blue);bk_state_event(33,5,green);}
void player_setTransformation(enum transformation_e form){if(form>=1&&form<=7)host_transformation=form;}
enum transformation_e func_80294A4C(void){return requested_form;}
bool wishyWashyFlag_get(void){return false;}
void playerPosition_setY(float y){s_next_position[1]=y;}
float ml_remainder_f(float a,float b){return b?(a/b-(s32)(a/b))*b:0;}
float ml_sin_deg(float angle){return sinf(angle*0.017453292519943295f);}
float func_80257AD4(float a,float b){return b?sinf(ml_remainder_f(a,b)/b*6.28318530718f):0;}
void coMusicPlayer_playMusicWeak(enum comusic_e id,s32 volume){bk_state_event(17,id,volume);}
void func_8025AABC(enum comusic_e id){bk_state_event(17,id,0);}
void func_8029436C(s32 id){bk_state_event(25,6,id);}
void func_8031F9F4(s32 id){bk_state_event(25,7,id);}
void gcpausemenu_returnToLair(void){bk_state_event(30,0,1);}
void ncDynamicCamera_enterFirstPerson(void){first_person_active=1;bk_state_event(25,8,1);}
void ncDynamicCamera_exitFirstPerson(void){first_person_active=0;bk_state_event(25,8,0);}
s32 ncba1p_getState(void){return first_person_active?2:4;}
void ncba1p_setZoomedOutPosition(float p[3]){memcpy(first_person_position,p,sizeof(first_person_position));}
void ncba1p_setZoomedOutRotation(float p[3]){memcpy(first_person_rotation,p,sizeof(first_person_rotation));}
void ncba1p_getZoomedInRotation(float p[3]){memcpy(p,first_person_rotation,sizeof(first_person_rotation));}
void viewport_adjustPointDistance(float p[3],float distance){bk_state_event(25,9,distance);(void)p;}
ParticleEmitter *partEmitMgr_newEmitter(u32 count){bk_state_event(3,10,count);return &host_particle;}
void partEmitMgr_freeEmitter(ParticleEmitter *p){(void)p;}
void particleEmitter_manualFree(ParticleEmitter *p){(void)p;}
void particleEmitter_setSprite(ParticleEmitter*p,enum asset_e id){(void)p;bk_state_event(3,id,0);}
void particleEmitter_setPosition(ParticleEmitter*p,float position[3]){(void)p;(void)position;}
void particleEmitter_setVelocityAndAccelerationRanges(ParticleEmitter*p,ParticleSettingsVelocityAcceleration*settings){(void)p;(void)settings;}
void particleEmitter_setAccelerationRange(ParticleEmitter*p,float a0,float a1,float a2,float a3,float a4,float a5){(void)p;(void)a0;(void)a1;(void)a2;(void)a3;(void)a4;(void)a5;}
void particleEmitter_setAngularVelocityRange(ParticleEmitter*p,float a0,float a1,float a2,float a3,float a4,float a5){(void)p;(void)a0;(void)a1;(void)a2;(void)a3;(void)a4;(void)a5;}
void particleEmitter_setSpawnPositionRange(ParticleEmitter*p,float a0,float a1,float a2,float a3,float a4,float a5){(void)p;(void)a0;(void)a1;(void)a2;(void)a3;(void)a4;(void)a5;}
void particleEmitter_setFade(ParticleEmitter*p,float a0,float a1){(void)p;(void)a0;(void)a1;}
void particleEmitter_setFinalScaleRange(ParticleEmitter*p,float a0,float a1){(void)p;(void)a0;(void)a1;}
void particleEmitter_setStartingScaleRange(ParticleEmitter*p,float a0,float a1){(void)p;(void)a0;(void)a1;}
void particleEmitter_setParticleFramerateRange(ParticleEmitter*p,float a0,float a1){(void)p;(void)a0;(void)a1;}
void particleEmitter_setParticleLifeTimeRange(ParticleEmitter*p,float a0,float a1){(void)p;(void)a0;(void)a1;}
void func_802EFF50(ParticleEmitter*p,float a0){(void)p;(void)a0;}
void particleEmitter_func_802EF9F8(ParticleEmitter*p,float a0){(void)p;(void)a0;}
void particleEmitter_func_802EFA18(ParticleEmitter*p,s32 count){(void)p;bk_state_event(3,11,count);}
s32 func_802F9AA8(enum sfx_e id){u8 h=sfxsource_createSfxsourceAndReturnIndex();sfxsource_setSfxId(h,id);return h;}
void func_802F9DB8(s32 h,float a,float b,float t){(void)b;(void)t;sfxsource_playSfxAtVolume(h,a);}
void func_802F9F80(s32 h,float a,float b,float t){(void)b;(void)t;sfxsource_setSampleRate(h,a);}
void func_802FA060(s32 h,s32 a,s32 b,float t){(void)a;(void)b;(void)t;sfxSource_func_8030E2C4(h);}

BK_API int bk_state_script(int action,int form,float x,float y,float z,float seconds){if(state_error||action<0||action>4||!isfinite(seconds))return 0;int state=0;float target[3]={x,y,z};switch(action){case 0:state=badrone_goto(target,fmaxf(seconds,.033333f),NULL,NULL);break;case 1:state=badrone_look();break;case 2:if(form<1||form>7)return 0;requested_form=form;state=badrone_transform();break;case 3:state=badrone_vanish();break;case 4:state=badrone_enter();break;}bs_setState(state);return state_error==0;}

BK_API int bk_state_item(int item,int delta){if(item<0||item>=0x2c||delta< -10000||delta>10000)return 0;return item_adjustByDiffWithHud(item,delta);}
