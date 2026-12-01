#ifndef LIBBANJO_HOST_H
#define LIBBANJO_HOST_H
#include "libbanjo_states.h"
#ifdef __cplusplus
extern "C" {
#endif
/* Receiving-engine boundary. All coordinates are BK units/Y-up; convert at
   the engine adapter. No SM64 struct offsets or guessed addresses are used. */
typedef struct {int valid;float y,nx,ny,nz;int contact_type,flags,dangerous;} bk_floor;
typedef struct {int present;float y;} bk_water;
typedef struct {int touching;float x,bottom,z,top,radius;} bk_pole;
typedef struct {float amount,world_yaw,stick_x,stick_y,camera_pitch,camera_yaw;int buttons;} bk_input;
typedef struct {float position[3],velocity[3],wall_normal[3];int wall,wall_flags;} bk_resolved;
typedef struct {
 void *user;
 int (*find_floor)(void*,const float position[3],bk_floor*);
 int (*resolve_motion)(void*,const float previous[3],const float desired[3],const float velocity[3],int form,bk_resolved*);
 void (*find_water)(void*,const float position[3],bk_water*);
 void (*find_pole)(void*,const float position[3],bk_pole*);
 void (*event)(void*,int type,int id,float value,float level,int source,int action);
} bk_host;
/* Calls original logic once (1/30 s), resolves motion in the receiving engine,
   then returns corrected motion and events. Required collision callbacks must
   be non-null. Returns 1 success, 0 missing/failed host callback or invalid data,
   -1 an unsupported original state. A failed resolve leaves desired motion;
   caller must reset/restore before another tick. This ABI remains singleton. */
BK_API int bk_host_tick(const bk_host *host,const bk_input *input);
#ifdef __cplusplus
}
#endif
#endif
