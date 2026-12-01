/* Real SDL device negotiation + resampling/queue check; dummy output only. */
#include <assert.h>
#include <math.h>
#include <stdlib.h>
#include <SDL2/SDL.h>
static int attempts;
static SDL_AudioDeviceID test_open(const char *name,int capture,const SDL_AudioSpec *want,SDL_AudioSpec *have,int flags) {
    if(!attempts++) { SDL_SetError("Injected default endpoint failure");return 0; }
    SDL_AudioSpec surround=*want;surround.channels=6;surround.format=AUDIO_F32SYS;
    return SDL_OpenAudioDevice(name,capture,&surround,have,flags);
}
#define SDL_OpenAudioDevice test_open
#include "../src/pc/audio/audio_sdl.c"
#undef SDL_OpenAudioDevice
const char *fs_get_write_path(const char *s) {(void)s;return "/tmp/banjo-audio-backend-test.log";}
int main(void) {
    SDL_setenv("SDL_AUDIODRIVER","dummy",1);
    assert(audio_sdl_init());
    assert(device_spec.freq==48000);assert(device_spec.channels==6);assert(device_spec.format==AUDIO_F32SYS);assert(attempts>=2);
    SDL_PauseAudioDevice(dev,1);
    Sint16 pcm[4096];for(int i=0;i<2048;i++)pcm[2*i]=pcm[2*i+1]=(Sint16)(12000*sin(i*.04));
    audio_sdl_play((const uint8_t*)pcm,sizeof(pcm));
    audio_sdl_play((const uint8_t*)pcm,sizeof(pcm));
    assert(SDL_GetQueuedAudioSize(dev)>0);
    int frames=audio_sdl_buffered();assert(frames>1000&&frames<=4096);
    audio_sdl_shutdown();puts("PASS: 32k stereo PCM converted to negotiated 48k device, queued with correct frame accounting.");return 0;
}
