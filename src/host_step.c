#include "libbanjo_host.h"
#include <math.h>
static int finite3(const float p[3]){return isfinite(p[0])&&isfinite(p[1])&&isfinite(p[2]);}
int bk_host_tick(const bk_host *h,const bk_input *in){
 if(!h||!in||!h->find_floor||!h->resolve_motion)return 0;
 float old[3],desired[3],velocity[3];for(int i=0;i<3;i++){old[i]=bk_state_get(i);velocity[i]=bk_state_get(i+3);}
 bk_floor floor={0};bk_water water={0};bk_pole pole={0};
 if(!h->find_floor(h->user,old,&floor))return 0;
 if(h->find_water)h->find_water(h->user,old,&water);
 if(h->find_pole)h->find_pole(h->user,old,&pole);
 if(floor.valid&&(!isfinite(floor.y)||!isfinite(floor.nx)||!isfinite(floor.ny)||!isfinite(floor.nz)||floor.ny<=0||floor.contact_type<0||floor.contact_type>4))return 0;
 int stable=floor.valid&&fabsf(old[1]-floor.y)<=2&&velocity[1]<=0;
 bk_state_events_clear();bk_state_input(in->amount,in->world_yaw,in->buttons);bk_raw_axes(in->stick_x,in->stick_y);
 bk_state_camera(in->camera_pitch,in->camera_yaw);bk_state_water(water.present,water.y);
 bk_state_surface(floor.valid?floor.contact_type:2,floor.valid?floor.nx:0,floor.valid?floor.ny:1,floor.valid?floor.nz:0,floor.valid?floor.flags:0,floor.valid?floor.dangerous:0);
 bk_state_contact(stable,water.present&&old[1]<water.y-10,floor.valid?floor.y:-1000000);
 bk_state_pole(pole.touching,pole.x,pole.bottom,pole.z,pole.top,pole.radius);
 if(pole.touching)bk_state_interrupt(0xc,1,pole.x,pole.bottom,pole.z);
 bk_state_tick();if(bk_state_get(17))return -1;
 for(int i=0;i<3;i++){desired[i]=bk_state_get(i);velocity[i]=bk_state_get(i+3);}
 bk_resolved solved={0};if(!h->resolve_motion(h->user,old,desired,velocity,(int)bk_state_get(39),&solved)||!finite3(solved.position)||!finite3(solved.velocity)||!finite3(solved.wall_normal))return 0;
 bk_demo_correct(solved.position[0],solved.position[1],solved.position[2],solved.velocity[0],solved.velocity[1],solved.velocity[2]);
 bk_state_wall(solved.wall,solved.wall_normal[0],solved.wall_normal[1],solved.wall_normal[2],solved.wall_flags);
 if(h->event)for(int i=0;i<(int)bk_state_get(21);i++)h->event(h->user,(int)bk_state_event_get(i,0),(int)bk_state_event_get(i,1),bk_state_event_get(i,2),bk_state_event_get(i,3),(int)bk_state_event_get(i,4),(int)bk_state_event_get(i,5));
 return 1;
}
