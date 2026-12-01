/* Local-player integration of the original BK runtime. BK units -> SM64 units. */
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "sm64.h"
#include "area.h"
#include "level_update.h"
#include "mario.h"
#include "interaction.h"
#include "camera.h"
#include "memory.h"
#include "print.h"
#include "object_fields.h"
#include "engine/graph_node.h"
#include "engine/surface_collision.h"
#include "rendering_graph_node.h"
#include "banjo_adapter.h"
#include "lib/banjo/libbanjo_states.h"
#include "lib/banjo/libbanjo_mesh.h"
#define BK_SCALE 1.5f
static int enabled=1, initialized,has_mesh,flight_camera;
static float previous[3];
static float rad(float degrees){return degrees*0.017453292519943295f;}
static int local_render(void){return enabled&&has_mesh&&gMarioStates[0].marioObj&&gCurGraphNodeObject==&gMarioStates[0].marioObj->header.gfx;}
/* Substep the full motion to avoid passing through thin surfaces at BK speeds. */
static int resolve(struct MarioState *m,float target[3],float velocity[3]){
 float position[3];memcpy(position,m->pos,sizeof(position));
 float delta[3];for(int i=0;i<3;i++)delta[i]=target[i]-position[i];
 int steps=(int)ceilf(fmaxf(fabsf(delta[0]),fmaxf(fabsf(delta[1]),fabsf(delta[2])))/5.f);if(steps<1)steps=1;if(steps>128)steps=128;
 int grounded=0,wall=0;float normal[3]={0,0,0};
 for(int n=0;n<steps;n++){
  float oldY=position[1];for(int i=0;i<3;i++)position[i]+=delta[i]/steps;
  for(int height=0;height<2;height++){
   struct WallCollisionData w={0};w.x=position[0];w.y=position[1];w.z=position[2];w.offsetY=height?110:35;w.radius=30;
   if(find_wall_collisions(&w)){position[0]=w.x;position[2]=w.z;wall=1;if(w.numWalls){normal[0]=w.walls[0]->normal.x;normal[1]=w.walls[0]->normal.y;normal[2]=w.walls[0]->normal.z;}}
  }
  struct Surface *floor=NULL,*ceiling=NULL;float y=find_floor(position[0],fmaxf(oldY,position[1])+50,position[2],&floor);
  if(floor&&velocity[1]<=0&&position[1]<=y&&oldY>=y-35){position[1]=y;grounded=1;velocity[1]=0;delta[1]=0;}
  float top=find_ceil(position[0],oldY+130,position[2],&ceiling);
  if(ceiling&&position[1]+130>top&&oldY+130<=top+5){position[1]=top-130;if(velocity[1]>0)velocity[1]=0;delta[1]=0;}
 }
 if(wall){float dot=velocity[0]*normal[0]+velocity[2]*normal[2];if(dot<0){velocity[0]-=dot*normal[0];velocity[2]-=dot*normal[2];}}
 bk_state_wall(wall,normal[0],normal[1],normal[2],0);
 struct Surface *finalFloor=NULL;float finalY=find_floor(position[0],position[1]+50,position[2],&finalFloor);grounded=finalFloor&&fabsf(position[1]-finalY)<.1f&&velocity[1]<=0;
 memcpy(target,position,sizeof(position));return grounded;
}
int banjo_enabled(struct MarioState *m){return m&&m->playerIndex==0&&enabled;}
int banjo_update(struct MarioState *m){
 if(m->playerIndex!=0)return 0;
 if(m->controller->buttonPressed&L_JPAD){enabled=!enabled;initialized=0;banjo_audio_reset();}
 if(!enabled)return 0;
 if((m->action&ACT_GROUP_MASK)==ACT_GROUP_CUTSCENE){initialized=0;return 0;}
 if(m->freeze)return 1;
 float distance=0;for(int i=0;i<3;i++)distance+=fabsf(m->pos[i]-previous[i]);
 if(!initialized||distance>600){
  int saved=has_mesh,health=saved?(int)bk_state_get(29):8,eggs=saved?(int)bk_state_get(20):100,red=saved?(int)bk_state_get(33):50,gold=saved?(int)bk_state_get(28):10,form=saved?(int)bk_state_get(39):1;
  banjo_audio_reset();bk_state_reset(m->pos[0]/BK_SCALE,m->pos[1]/BK_SCALE,m->pos[2]/BK_SCALE);
  if(saved){if(health>0&&form>1&&form<=6)bk_state_transform(form);bk_state_item(0xD,eggs-100);bk_state_item(0xF,red-50);bk_state_item(0x10,gold-10);if(health>0)bk_state_item(0x14,health-8);}
  initialized=has_mesh=1;
 }
 else{bk_demo_correct(bk_state_get(0)+(m->pos[0]-previous[0])/BK_SCALE,bk_state_get(1)+(m->pos[1]-previous[1])/BK_SCALE,bk_state_get(2)+(m->pos[2]-previous[2])/BK_SCALE,bk_state_get(3),bk_state_get(4),bk_state_get(5));}
 unsigned down=m->controller->buttonDown;int buttons=0;
 if(down&Z_TRIG)buttons|=1<<1;if(down&A_BUTTON)buttons|=1<<8;if(down&B_BUTTON)buttons|=1<<9;
 if(down&L_CBUTTONS)buttons|=1<<10;if(down&D_CBUTTONS)buttons|=1<<11;if(down&U_CBUTTONS)buttons|=1<<12;if(down&R_CBUTTONS)buttons|=1<<13;
 banjo_audio_finish();bk_state_events_clear();bk_state_input(fminf(m->controller->stickMag/64.f,1),m->intendedYaw*360.f/65536.f,buttons);
 bk_raw_axes(m->controller->rawStickX/64.f,m->controller->rawStickY/64.f);
 struct Surface *floor=NULL;float floorY=find_floor(m->pos[0],m->pos[1]+50,m->pos[2],&floor);
 int stable=floor&&fabsf(m->pos[1]-floorY)<5&&m->vel[1]<=0;
 float water=find_water_level(m->pos[0],m->pos[2]);int wet=water>FLOOR_LOWER_LIMIT&&m->pos[1]<water-40;
 bk_state_contact(stable,wet,floorY/BK_SCALE);bk_state_water(water>FLOOR_LOWER_LIMIT,water/BK_SCALE);
 bk_state_surface(2,floor?floor->normal.x:0,floor?floor->normal.y:1,floor?floor->normal.z:0,floor&&floor->normal.y<.7f?0x10:0,0);
 bk_state_camera(atan2f(gLakituState.focus[1]-gLakituState.pos[1],hypotf(gLakituState.focus[0]-gLakituState.pos[0],gLakituState.focus[2]-gLakituState.pos[2]))*57.2957795f,gLakituState.yaw*360.f/65536.f);
 if(m->hurtCounter){bk_state_hurt((m->hurtCounter+3)/4);m->hurtCounter=0;}
 if(m->healCounter){bk_state_item(0x14,(m->healCounter+3)/4);m->healCounter=0;}
 if(down&L_TRIG){if(m->controller->buttonPressed&A_BUTTON)bk_state_request(0x21);if(m->controller->buttonPressed&B_BUTTON)bk_state_request(0x23);if(m->controller->buttonPressed&U_CBUTTONS)bk_state_pickup(1,20);if(m->controller->buttonPressed&D_CBUTTONS)bk_state_pickup(2,20);}
 /* D-pad right plays Mumbo's original transformation sequence. Banjo changes into the next form; any other form
    changes back to Banjo. Presses are ignored while a sequence (the drone states 0x92-0x9D) is still playing. */
 if(m->controller->buttonPressed&R_JPAD){static int next_form=1;int move=(int)bk_state_get(9),form=(int)bk_state_get(39);
  if(move<0x92||move>0x9D){if(form==1){next_form=next_form>=6?2:next_form+1;bk_state_script(2,next_form,0,0,0,0);}else bk_state_script(2,1,0,0,0,0);}}
 if(m->usedObj&&((m->action&ACT_FLAG_ON_POLE)||((int)bk_state_get(9)>=0x4f&&(int)bk_state_get(9)<=0x51))){struct Object *pole=m->usedObj;bk_state_pole(1,pole->oPosX/BK_SCALE,pole->oPosY/BK_SCALE,pole->oPosZ/BK_SCALE,(pole->oPosY+pole->hitboxHeight)/BK_SCALE,35/BK_SCALE);if((int)bk_state_get(9)<0x4f||(int)bk_state_get(9)>0x51)bk_state_interrupt(0xc,0,0,0,0);}else bk_state_pole(0,0,0,0,0,0);
 bk_state_tick();banjo_audio_events();
 for(int e=0;e<(int)bk_state_get(21);e++)if((int)bk_state_event_get(e,0)==3&&((int)bk_state_event_get(e,1)==1||(int)bk_state_event_get(e,1)==4))banjo_spawn_egg(m,(int)bk_state_event_get(e,1)==4);
 for(int e=0;e<(int)bk_state_get(21);e++)if((int)bk_state_event_get(e,0)==20&&(int)bk_state_event_get(e,1)==2)level_trigger_warp(m,WARP_OP_DEATH);if(bk_state_get(17)){enabled=0;initialized=0;return 0;}
 float position[3],velocity[3];for(int i=0;i<3;i++){position[i]=bk_state_get(i)*BK_SCALE;velocity[i]=bk_state_get(i+3)*BK_SCALE;}
 stable=resolve(m,position,velocity);if(position[1]<FLOOR_LOWER_LIMIT+50)level_trigger_warp(m,WARP_OP_DEATH);
 bk_demo_correct(position[0]/BK_SCALE,position[1]/BK_SCALE,position[2]/BK_SCALE,velocity[0]/BK_SCALE,velocity[1]/BK_SCALE,velocity[2]/BK_SCALE);
 for(int i=0;i<3;i++){m->pos[i]=position[i];previous[i]=position[i];m->vel[i]=velocity[i]/30.f;m->marioObj->header.gfx.pos[i]=position[i];m->marioObj->header.gfx.angle[i]=0;}
 m->faceAngle[1]=(s16)(bk_state_get(12)*65536.f/360.f);m->marioObj->header.gfx.angle[1]=m->faceAngle[1];
 if(down&(Z_TRIG|L_TRIG)){m->controller->buttonDown&=~C_BUTTONS;m->controller->buttonPressed&=~C_BUTTONS;}
 m->forwardVel=hypotf(m->vel[0],m->vel[2]);
 int nativeState=(int)bk_state_get(9),flying=nativeState==0x24||nativeState==0x2a||nativeState==0x8c;
 if(flying&&!flight_camera){set_camera_mode(m->area->camera,CAMERA_MODE_BEHIND_MARIO,1);flight_camera=1;}
 else if(!flying&&flight_camera){set_camera_mode(m->area->camera,m->area->camera->defMode,1);flight_camera=0;}
 m->faceAngle[0]=(s16)(bk_state_get(30)*65536.f/360.f);m->faceAngle[2]=(s16)(bk_state_get(31)*65536.f/360.f);
 m->action=flying?ACT_FLYING:wet?ACT_WATER_IDLE:(nativeState==0x4f||nativeState==0x50)?ACT_HOLDING_POLE:stable?ACT_IDLE:ACT_FREEFALL;
 if(bk_state_get(18)||bk_state_get(19)||bk_state_get(24)||bk_state_get(25)||bk_state_get(26)||bk_state_get(34))m->action|=ACT_FLAG_ATTACKING;
 if(bk_state_get(6)||bk_state_get(27))m->invincTimer=2;
 struct Surface *debugFloor=NULL;float debugY=find_floor(m->pos[0],m->pos[1]+50,m->pos[2],&debugFloor);
 static FILE *trace;static int checked;if(!checked){const char *path=getenv("BANJO_TRACE_PATH");if(path)trace=fopen(path,"w");checked=1;}if(trace){double energy;unsigned samples;banjo_audio_stats(&energy,&samples);fprintf(trace,"%g,%g,%g,%g,%g,%g,%g,%d,%d,%g,%g,%u,%g,%g,%u,%g\n",bk_state_get(9),m->pos[0],m->pos[1],m->pos[2],m->vel[0],m->vel[1],m->vel[2],stable,buttons,debugY,bk_state_get(29),samples,energy,bk_state_get(20),banjo_egg_spawn_count(),bk_state_get(39));fflush(trace);}
 m->health=(s16)(bk_state_get(29)*256+0x80);if(m->health<0x100)m->health=0xff;
 return 1;
}
Gfx *geo_banjo_switch(s32 context,struct GraphNode *node,UNUSED Mat4 *matrix){if(context==GEO_CONTEXT_RENDER)((struct GraphNodeSwitchCase*)node)->selectedCase=local_render()?1:0;return NULL;}
static int mask(int dimension){int n=0;while((1<<n)<dimension)n++;return n;}
Gfx *geo_banjo_draw(s32 context,UNUSED struct GraphNode *node,UNUSED Mat4 *matrix){
 if(context!=GEO_CONTEXT_RENDER||!local_render())return NULL;
 int count=bk_mesh_build(0,0);if(count<=0)return NULL;
 const float *source=bk_mesh_vertex_data();Vtx *vertices=alloc_display_list(count*sizeof(Vtx));
 int draws=bk_mesh_draw_count();Gfx *start=alloc_display_list((count+draws*20+32)*sizeof(Gfx)),*g=start;if(!vertices||!g)return NULL;
 float yaw=rad(bk_state_get(12)),sn=sinf(yaw),cs=cosf(yaw);
 for(int i=0;i<count;i++){
  const float *v=source+10*i;float x=v[0]-bk_state_get(0),y=v[1]-bk_state_get(1),z=v[2]-bk_state_get(2);
  vertices[i].v.ob[0]=(x*cs-z*sn)*BK_SCALE;vertices[i].v.ob[1]=y*BK_SCALE;vertices[i].v.ob[2]=(x*sn+z*cs)*BK_SCALE;
  vertices[i].v.flag=0;for(int c=0;c<4;c++)vertices[i].v.cn[c]=(u8)(fmaxf(0,fminf(1,v[3+c]))*255);
 }
 gDPPipeSync(g++);gSPClearGeometryMode(g++,G_LIGHTING|G_CULL_BACK|G_CULL_FRONT);gSPSetGeometryMode(g++,G_SHADE|G_SHADING_SMOOTH);gDPSetEnvColor(g++,255,255,255,255);
 for(int d=0;d<draws;d++){
  int first=bk_mesh_draw_get(d,0),n=bk_mesh_draw_get(d,1),texture=bk_mesh_draw_get(d,2),w=1,h=1;
  if(texture>=0){w=bk_mesh_texture_get(texture,0);h=bk_mesh_texture_get(texture,1);gDPPipeSync(g++);gDPSetCombineMode(g++,G_CC_MODULATERGBA,G_CC_MODULATERGBA);gSPTexture(g++,0xffff,0xffff,0,G_TX_RENDERTILE,G_ON);gDPLoadTextureBlock(g++,bk_mesh_texture_data(texture),G_IM_FMT_RGBA,G_IM_SIZ_32b,w,h,0,bk_mesh_draw_get(d,3),bk_mesh_draw_get(d,4),mask(w),mask(h),G_TX_NOLOD,G_TX_NOLOD);}
  else{gSPTexture(g++,0,0,0,G_TX_RENDERTILE,G_OFF);gDPSetCombineMode(g++,G_CC_SHADE,G_CC_SHADE);}
  for(int i=first;i<first+n;i++){vertices[i].v.tc[0]=source[10*i+7]*w*32;vertices[i].v.tc[1]=source[10*i+8]*h*32;}
  for(int i=0;i<n;i+=3){gSPVertex(g++,vertices+first+i,3,0);gSP1Triangle(g++,0,1,2,0);}
 }
 gDPPipeSync(g++);gSPTexture(g++,0,0,0,G_TX_RENDERTILE,G_OFF);gSPSetGeometryMode(g++,G_LIGHTING|G_CULL_BACK);gDPSetCombineMode(g++,G_CC_SHADE,G_CC_SHADE);gSPEndDisplayList(g++);return start;
}

u32 banjo_attack(struct MarioState *m){if(!enabled||!initialized||m->playerIndex!=0)return 0;if(bk_state_get(25))return INT_GROUND_POUND;if(bk_state_get(24))return INT_KICK;if(bk_state_get(26)||bk_state_get(34)||bk_state_get(27))return INT_FAST_ATTACK_OR_SHELL;if(bk_state_get(18)||bk_state_get(19))return INT_PUNCH;return 0;}

void banjo_render_hud(void){if(!enabled||!initialized)return;print_text_fmt_int(22,176,"EGGS %d",(int)bk_state_get(20));print_text_fmt_int(22,160,"RED %d",(int)bk_state_get(33));print_text_fmt_int(22,144,"GOLD %d",(int)bk_state_get(28));if(bk_state_get(35))print_text_fmt_int(22,128,"AIR %d",(int)(bk_state_get(40)/60));}
