/* Flat-host sanitizer exercise across the six playable forms. */
#include "libbanjo_states.h"
#include <stdio.h>
#include <math.h>
#include <stdint.h>
static uint32_t rng=17;
static uint32_t rnd(void){rng=rng*1664525u+1013904223u;return rng;}
int main(void){
 for(int form=1;form<=6;form++){
  bk_state_reset(0,0,0);bk_state_transform(form);
  for(int frame=0;frame<6000;frame++){
   float y=bk_state_get(1);int buttons=0;uint32_t n=rnd();
   if(n%6==0)buttons|=1<<8;if(n%9==0)buttons|=1<<9;
   if(form==1&&n%13==0)buttons|=1<<1;
   bk_state_events_clear();bk_state_input((n%3)?1:0,(float)(n%360),buttons);
   bk_raw_axes((n%3)-1.0f,((n>>8)%3)-1.0f);bk_state_contact(y<=0,0,0);bk_state_tick();
   if(bk_state_get(17)){fprintf(stderr,"form=%d frame=%d unsupported=%g\n",form,frame,bk_state_get(17));return 1;}
   float p[3],v[3];for(int i=0;i<3;i++){p[i]=bk_state_get(i);v[i]=bk_state_get(i+3);if(!isfinite(p[i])||!isfinite(v[i]))return 2;}
   if(p[1]<0){p[1]=0;v[1]=0;}bk_demo_correct(p[0],p[1],p[2],v[0],v[1],v[2]);
   if(frame%200==199){bk_state_reset(0,0,0);bk_state_transform(form);}
  }
 }
 puts("PASS: 36,000 ticks across six forms, with ASan/UBSan");return 0;
}
