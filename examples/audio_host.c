/* Minimal receiving-engine example. Replace floor/resolve with your engine. */
#include "libbanjo_host.h"
#include "pcm_mixer.h"
#include <string.h>
#include <stdio.h>
#include <math.h>
static int sound_events;
static int floor_query(void *u,const float p[3],bk_floor *f){(void)u;(void)p;*f=(bk_floor){1,0,0,1,0,2,0,0};return 1;}
static int resolve(void *u,const float previous[3],const float desired[3],const float velocity[3],int form,bk_resolved *out){(void)u;(void)previous;(void)form;memcpy(out->position,desired,3*sizeof(float));memcpy(out->velocity,velocity,3*sizeof(float));if(out->position[1]<=0){out->position[1]=0;out->velocity[1]=0;}return 1;}
static void event(void *u,int type,int id,float value,float level,int source,int action){(void)u;(void)id;(void)value;(void)level;(void)source;if(type==1&&action==0)sound_events++;}
int main(void){
 bk_host host={0};host.find_floor=floor_query;host.resolve_motion=resolve;host.event=event;
 bk_example_audio_reset();bk_state_reset(0,0,0);float high=0;int jumped=0;
 for(int frame=0;frame<240;frame++){
  bk_input input={0};input.amount=frame<100?1:0;input.stick_y=input.amount;input.buttons=frame>=30&&frame<42?1<<8:0;
  bk_example_audio_finish();
  if(bk_host_tick(&host,&input)!=1)return 1;
  bk_example_audio_events();int16_t pcm[2134]={0};bk_example_audio_mix(pcm,frame%3==2?1066:1067);
  float y=bk_state_get(1);if(y>high)high=y;if((int)bk_state_get(9)==5)jumped=1;
 }
 if(!jumped||high<100||bk_state_get(9)!=1||bk_state_get(1)!=0||!sound_events)return 2;
 double energy;unsigned samples;bk_example_audio_stats(&energy,&samples);if(energy<1||!samples)return 3;
 puts("PASS: receiving-engine callbacks drove original walk/jump/landing and sound events.");return 0;
}
