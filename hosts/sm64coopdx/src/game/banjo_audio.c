/* Native PCM backend. SDL lock protects the game's audio thread boundary. */
#include <math.h>
#include <string.h>
#include <SDL2/SDL.h>
#include "lib/banjo/libbanjo_audio.h"
#include "banjo_adapter.h"
static SDL_SpinLock lock;
static struct Voice {const int16_t *pcm;int id,source,frames,loopStart,loopEnd,loopCount;double cursor;float speed,gain,age,delay,attack,decay,release,av,dv,stopAge;int stopping;} voices[64];
static int finished[256];static double output_energy;static unsigned output_samples;
void banjo_audio_stats(double *energy,unsigned *samples){SDL_AtomicLock(&lock);*energy=output_energy;*samples=output_samples;SDL_AtomicUnlock(&lock);}
void banjo_audio_reset(void){SDL_AtomicLock(&lock);memset(voices,0,sizeof(voices));memset(finished,0,sizeof(finished));SDL_AtomicUnlock(&lock);}
void banjo_audio_finish(void){int flags[256];SDL_AtomicLock(&lock);memcpy(flags,finished,sizeof(flags));memset(finished,0,sizeof(finished));SDL_AtomicUnlock(&lock);for(int i=1;i<256;i++)if(flags[i])bk_audio_source_finished(i);}
static void start_sound(int id,float pitch,float level,int source,float delay,int depth){
 if(depth>16)return;const int16_t *pcm=bk_audio_sound_pcm(id);if(!pcm)return;
 int slot=-1;for(int i=0;i<64;i++)if(!voices[i].pcm){slot=i;break;}if(slot<0)return;
 struct Voice *v=voices+slot;memset(v,0,sizeof(*v));v->pcm=pcm;v->id=id;v->source=source;v->frames=bk_audio_sound_get(id,0);v->speed=fmaxf(.01f,pitch*bk_audio_sound_get(id,2))*bk_audio_sound_get(id,1)/32000.f;
 v->gain=fmaxf(0,fminf(1,level/32767.f))*bk_audio_sound_get(id,3)*.45f;v->delay=delay;
 float speed=fmaxf(.01,pitch*bk_audio_sound_get(id,2));v->attack=bk_audio_sound_get(id,5)/speed;v->decay=bk_audio_sound_get(id,6)/speed;v->release=fmaxf(.003,bk_audio_sound_get(id,7)/speed);v->av=bk_audio_sound_get(id,8);v->dv=bk_audio_sound_get(id,9);
 v->loopStart=bk_audio_sound_get(id,10);v->loopEnd=bk_audio_sound_get(id,11);v->loopCount=bk_audio_sound_get(id,12);
 int next=bk_audio_sound_get(id,13);if(next>=0)start_sound(next,pitch,level,source,delay+bk_audio_sound_get(id,14),depth+1);
}
void banjo_audio_events(void){
 SDL_AtomicLock(&lock);
 for(int e=0;e<(int)bk_state_get(21);e++)if((int)bk_state_event_get(e,0)==1){
  int id=bk_state_event_get(e,1),source=bk_state_event_get(e,4),action=bk_state_event_get(e,5);float pitch=bk_state_event_get(e,2),level=bk_state_event_get(e,3);int found=0;
  if(source)for(int i=0;i<64;i++)if(voices[i].pcm&&voices[i].source==source){struct Voice*v=voices+i;found=1;if(action==2||action==0){v->stopping=1;v->stopAge=v->age;}else{v->speed=fmaxf(.01,pitch*bk_audio_sound_get(v->id,2))*bk_audio_sound_get(v->id,1)/32000.f;v->gain=fmaxf(0,fminf(1,level/32767.f))*bk_audio_sound_get(v->id,3)*.45f;}}
  if(action==0||(action==1&&!found))start_sound(id,pitch,level,source,0,0);
 }
 SDL_AtomicUnlock(&lock);
}
void banjo_mix_audio(s16 *buffer,int frames){
 SDL_AtomicLock(&lock);
 for(int i=0;i<64;i++){struct Voice*v=voices+i;if(!v->pcm)continue;
  for(int f=0;f<frames;f++){
   if(v->delay>0){v->delay-=1/32000.f;continue;}
   if(v->loopCount&&v->loopEnd>v->loopStart&&v->cursor>=v->loopEnd){v->cursor=v->loopStart+fmod(v->cursor-v->loopEnd,v->loopEnd-v->loopStart);if(v->loopCount>0)v->loopCount--;}
   if(v->cursor>=v->frames)break;
   float envelope=v->av;if(v->attack>0&&v->age<v->attack)envelope*=v->age/v->attack;
   else if(v->decay>=0){float t=v->age-v->attack;if(t<v->decay&&v->decay>0)envelope=v->av+(v->dv-v->av)*t/v->decay;else envelope=v->dv*fmaxf(0,1-(t-v->decay)/v->release);if(t>=v->decay+v->release)break;}
   if(v->stopping){envelope*=fmaxf(0,1-(v->age-v->stopAge)/v->release);if(v->age-v->stopAge>=v->release)break;}
   int k=(int)v->cursor;float fraction=v->cursor-k;float sample=(v->pcm[k]+((k+1<v->frames?v->pcm[k+1]:v->pcm[k])-v->pcm[k])*fraction)*v->gain*envelope;
   output_energy+=(double)sample*sample;output_samples++;
   for(int c=0;c<2;c++){float value=buffer[f*2+c]+sample;buffer[f*2+c]=(s16)fmaxf(-32768,fminf(32767,value));}v->cursor+=v->speed;v->age+=1/32000.f;
   if(f==frames-1)goto active;
  }
  {int source=v->source;v->pcm=NULL;if(source>0&&source<256){int more=0;for(int j=0;j<64;j++)if(voices[j].pcm&&voices[j].source==source)more=1;if(!more)finished[source]=1;}}
  active:;
 }
 SDL_AtomicUnlock(&lock);
}
