/* Original egg sprite and spawn constants; SM64 owns collision/interactions. */
#include <math.h>
#include "sm64.h"
#include "geo_commands.h"
#include "behavior_commands.h"
#include "object_constants.h"
#include "object_fields.h"
#include "game/interaction.h"
#include "game/object_helpers.h"
#include "game/object_list_processor.h"
#include "game/level_update.h"
#include "game/rendering_graph_node.h"
#include "game/memory.h"
#include "engine/geo_layout.h"
#include "engine/surface_collision.h"
#include "lib/banjo/libbanjo_states.h"
#include "banjo_egg_assets.h"
extern u32 attack_object(struct MarioState*,struct Object*,s32);
static unsigned spawned;
unsigned banjo_egg_spawn_count(void){return spawned;}
static Gfx *egg_draw(s32 context,UNUSED struct GraphNode *node,UNUSED Mat4 *matrix){
 if(context!=GEO_CONTEXT_RENDER)return NULL;struct Object *o=(struct Object*)gCurGraphNodeObject;
 Gfx *start=alloc_display_list(32*sizeof(Gfx)),*g=start;Vtx *v=alloc_display_list(4*sizeof(Vtx));if(!g||!v)return NULL;
 float size=fminf(50,20+o->oTimer*(o->oBehParams?8:4))*.75f;
 for(int i=0;i<4;i++){v[i].v.ob[0]=(i==1||i==2)?size:-size;v[i].v.ob[1]=(i>=2)?size:-size;v[i].v.ob[2]=0;v[i].v.flag=0;v[i].v.tc[0]=(i==1||i==2)?1024:0;v[i].v.tc[1]=(i>=2)?0:1024;for(int j=0;j<4;j++)v[i].v.cn[j]=255;}
 gDPPipeSync(g++);gSPClearGeometryMode(g++,G_LIGHTING|G_CULL_BACK|G_CULL_FRONT);gDPSetCombineMode(g++,G_CC_MODULATERGBA,G_CC_MODULATERGBA);gDPSetEnvColor(g++,255,255,255,255);gSPTexture(g++,0xffff,0xffff,0,G_TX_RENDERTILE,G_ON);
 gDPLoadTextureBlock(g++,egg_pixels[9-o->oTimer%10],G_IM_FMT_RGBA,G_IM_SIZ_32b,32,32,0,G_TX_CLAMP,G_TX_CLAMP,5,5,G_TX_NOLOD,G_TX_NOLOD);
 gSPVertex(g++,v,4,0);gSP2Triangles(g++,0,1,2,0,0,2,3,0);gDPPipeSync(g++);gSPTexture(g++,0,0,0,G_TX_RENDERTILE,G_OFF);gSPSetGeometryMode(g++,G_LIGHTING|G_CULL_BACK);gDPSetCombineMode(g++,G_CC_SHADE,G_CC_SHADE);gSPEndDisplayList(g++);return start;
}
static const GeoLayout egg_geo[]={GEO_NODE_START(),GEO_OPEN_NODE(),GEO_BILLBOARD_WITH_PARAMS(LAYER_ALPHA,0,0,0),GEO_OPEN_NODE(),GEO_ASM(LAYER_ALPHA,egg_draw),GEO_CLOSE_NODE(),GEO_CLOSE_NODE(),GEO_END()};
static void egg_update(void){
 struct Object *egg=gCurrentObject;if(egg->oBehParams)egg->oVelY=fmaxf(egg->oVelY-2200*1.5f/30,-22000*1.5f);
 for(int step=0;step<4;step++){
  egg->oPosX+=egg->oVelX/120;egg->oPosY+=egg->oVelY/120;egg->oPosZ+=egg->oVelZ/120;
  float x=egg->oPosX,z=egg->oPosZ;if(f32_find_wall_collision(&x,&egg->oPosY,&z,0,10)){obj_mark_for_deletion(egg);return;}
  struct Surface *floor=NULL;float y=find_floor(egg->oPosX,egg->oPosY+30,egg->oPosZ,&floor);
  if(floor&&egg->oPosY<y+10){if(egg->oBehParams){egg->oPosY=y+10;egg->oVelY=fabsf(egg->oVelY)*.5f;}else{obj_mark_for_deletion(egg);return;}}
  for(int list=0;list<NUM_OBJ_LISTS;list++){struct ObjectNode *head=gObjectLists+list;
   for(struct ObjectNode *n=head->next;n!=head;n=n->next){struct Object *target=(struct Object*)n;if(target==egg||target==gMarioStates[0].marioObj||!(target->activeFlags&ACTIVE_FLAG_ACTIVE))continue;
    if(!(target->oInteractType&(INTERACT_BOUNCE_TOP|INTERACT_BOUNCE_TOP2|INTERACT_BREAKABLE|INTERACT_HIT_FROM_BELOW)))continue;
    float radius=fmaxf(20,target->hitboxRadius)+12;if(hypotf(egg->oPosX-target->oPosX,egg->oPosZ-target->oPosZ)<radius&&egg->oPosY>target->oPosY-target->hitboxDownOffset-12&&egg->oPosY<target->oPosY+fmaxf(30,target->hitboxHeight)+12){attack_object(&gMarioStates[0],target,INT_PUNCH);obj_mark_for_deletion(egg);return;}
   }
  }
 }
 if(egg->oTimer>(egg->oBehParams?105:60))obj_mark_for_deletion(egg);
 if(egg->oBehParams&&egg->oTimer>18){struct MarioState*m=&gMarioStates[0];if(hypotf(egg->oPosX-m->pos[0],egg->oPosZ-m->pos[2])<45&&fabsf(egg->oPosY-m->pos[1]-60)<70){bk_state_item(0xD,1);obj_mark_for_deletion(egg);}}
}
static const BehaviorScript egg_behavior[]={BEGIN(OBJ_LIST_GENACTOR),OR_INT(0x01,OBJ_FLAG_UPDATE_GFX_POS_AND_ANGLE),BEGIN_LOOP(),CALL_NATIVE(egg_update),END_LOOP()};
void banjo_spawn_egg(struct MarioState *m,int backward){
 struct GraphNode *graph=process_geo_layout(NULL,(void*)egg_geo);
 float yaw=m->faceAngle[1]*6.28318530718f/65536.f+(backward?3.14159265359f:.06981317008f);
 struct Object*egg=spawn_object(m->marioObj,0,egg_behavior);if(!egg)return;spawned++;
 egg->header.gfx.sharedChild=graph;egg->oBehParams=backward;egg->oPosX=m->pos[0]+sinf(yaw)*(backward?-18:70)*1.5f;egg->oPosY=m->pos[1]+(backward?60:80)*1.5f;egg->oPosZ=m->pos[2]+cosf(yaw)*(backward?-18:70)*1.5f;
 egg->oVelX=sinf(yaw)*(backward?200:800)*1.5f;egg->oVelZ=cosf(yaw)*(backward?200:800)*1.5f;egg->oVelY=backward?1050:0;egg->oDrawingDistance=10000;
}
