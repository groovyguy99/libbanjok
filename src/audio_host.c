#include "state_shim.h"
/* Host audio source lifecycle. Pitch and scalar level retain the original
   API values. PCM decoding/mixing is the receiving host's responsibility. */
static struct {int used,id,level,mode,active;float pitch,ramp_a,ramp_b,ramp_step;void (*callback)(u8);} sources[256];
void bk_audio_reset(void){memset(sources,0,sizeof(sources));}
u8 sfxsource_createSfxsourceAndReturnIndex(void){for(int i=1;i<256;i++)if(!sources[i].used){sources[i].used=1;sources[i].pitch=1;sources[i].level=22000;return i;}return 0;}
void sfxsource_setSfxId(u8 i,enum sfx_e id){if(i)sources[i].id=id;}
void sfxsource_setSampleRate(u8 i,s32 level){if(!i)return;sources[i].level=level;if(sources[i].active)bk_sound_event(sources[i].id,sources[i].pitch,level,i,1);}
void sfxsource_playSfxAtVolume(u8 i,f32 pitch){if(!i)return;sources[i].pitch=pitch;if(sources[i].active)bk_sound_event(sources[i].id,pitch,sources[i].level,i,1);}
void sfxSource_setunk43_7ByIndex(u8 i,int mode){if(i)sources[i].mode=mode;}
void func_8030DD90(u8 i,s32 priority){(void)i;(void)priority;}
void sfxSource_setCallbackByIndex(u8 i,void (*callback)(u8)){if(i)sources[i].callback=callback;}
void sfxSource_triggerCallbackByIndex(u8 i){if(!i||!sources[i].active)return;bk_sound_event(sources[i].id,sources[i].pitch,sources[i].level,i,2);sources[i].active=0;if(sources[i].callback)sources[i].callback(i);}
void sfxSource_func_8030E2C4(u8 i){if(!i)return;int action=sources[i].active&&sources[i].mode==2?1:0;bk_sound_event(sources[i].id,sources[i].pitch,sources[i].level,i,action);sources[i].active=1;}
void sfxsource_freeSfxsourceByIndex(u8 i){if(!i)return;sfxSource_triggerCallbackByIndex(i);memset(&sources[i],0,sizeof(sources[i]));}
int func_8030E3FC(u8 i){return i&&sources[i].active;}
void func_8030D6C4(enum sfx_e id,f32 pitch,s32 level,s32 pan,s32 priority){(void)pan;(void)priority;bk_sound_event(id,pitch,level,0,0);}
f32 sfx_randf2(f32 a,f32 b){return randf2(a,b);}
s32 sfx_randi2(s32 a,s32 b){return randi2(a,b);}
void func_8030E04C(u8 i,f32 a,f32 b,f32 step){if(i){sources[i].pitch=a;sources[i].ramp_a=a;sources[i].ramp_b=b;sources[i].ramp_step=step;}}
void bk_audio_update(void){for(int i=1;i<256;i++)if(sources[i].used&&sources[i].ramp_step){float v=sources[i].pitch+sources[i].ramp_step*time_getDelta();if((sources[i].ramp_step>0&&v>=sources[i].ramp_b)||(sources[i].ramp_step<0&&v<=sources[i].ramp_b)){v=sources[i].ramp_b;sources[i].ramp_step=0;}sfxsource_playSfxAtVolume(i,v);}}
f32 func_80257A44(f32 x,f32 period){int n=(int)(x/period);return (x-n*period)/period;}

BK_API void bk_audio_source_finished(int i){if(i>0&&i<256)sources[i].active=0;}
