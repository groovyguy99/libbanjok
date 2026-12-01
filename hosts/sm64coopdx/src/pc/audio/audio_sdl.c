#include <stdio.h>
#include <stdarg.h>
#include <SDL2/SDL.h>
#include "audio_api.h"
#include "../fs/fs.h"

/* Keep the game mixer at 32000 Hz stereo S16. Negotiate the actual device
 * separately: HDMI, USB/virtual and Bluetooth outputs often use 48000 Hz. */
static SDL_AudioDeviceID dev;
static SDL_AudioSpec device_spec;
static SDL_AudioStream *stream;
static FILE *diagnostics;
static unsigned submitted;
static void audio_log(const char *fmt, ...) {
    if (!diagnostics) return;
    va_list args; va_start(args, fmt); vfprintf(diagnostics, fmt, args); va_end(args);
    fputc('\n', diagnostics); fflush(diagnostics);
}
static bool open_device(const char *name) {
    SDL_AudioSpec want;
    SDL_zero(want);
    want.freq = 48000; want.format = AUDIO_S16SYS;
    want.channels = 2; want.samples = 1024;
    dev = SDL_OpenAudioDevice(name, 0, &want, &device_spec, SDL_AUDIO_ALLOW_ANY_CHANGE);
    if (!dev) { audio_log("Open %s failed: %s", name ? name : "default", SDL_GetError()); return false; }
    stream = SDL_NewAudioStream(AUDIO_S16SYS, 2, 32000,
        device_spec.format, device_spec.channels, device_spec.freq);
    if (!stream) { audio_log("Conversion failed: %s", SDL_GetError()); SDL_CloseAudioDevice(dev); dev=0; return false; }
    audio_log("Opened %s using %s: %d Hz, %u channels, format 0x%x", name ? name : "default",
        SDL_GetCurrentAudioDriver(), device_spec.freq, device_spec.channels, device_spec.format);
    SDL_PauseAudioDevice(dev, 0);
    return true;
}
static bool try_driver(const char *driver) {
    SDL_AudioQuit();
    if (SDL_AudioInit(driver) != 0) { audio_log("Init %s failed: %s", driver ? driver : "default", SDL_GetError()); return false; }
    audio_log("Trying driver %s, %d outputs", SDL_GetCurrentAudioDriver(), SDL_GetNumAudioDevices(0));
    if (open_device(NULL)) return true;
    for (int i=0; i<SDL_GetNumAudioDevices(0); i++) {
        const char *name=SDL_GetAudioDeviceName(i,0);
        if (name && open_device(name)) return true;
    }
    return false;
}
static bool audio_sdl_init(void) {
    diagnostics=fopen(fs_get_write_path("banjo-audio.log"),"w");
    SDL_version linked; SDL_GetVersion(&linked);
    audio_log("LibBanjo test 02; SDL %d.%d.%d; source: 32000 Hz stereo S16", linked.major, linked.minor, linked.patch);
    if (try_driver(NULL)) return true;
    /* SDL's default backend can fail on a particular Windows endpoint. A
     * failure must try the other real backends rather than silently go null. */
    for (int i=0;i<SDL_GetNumAudioDrivers();i++) {
        const char *name=SDL_GetAudioDriver(i);
        if (!SDL_strcmp(name,"dummy") || !SDL_strcmp(name,"disk")) continue;
        if (try_driver(name)) return true;
    }
    audio_log("No output opened. Game has no playback device.");
    if (diagnostics) { fclose(diagnostics); diagnostics=NULL; }
    return false;
}
static int audio_sdl_buffered(void) {
    if (!dev) return 0;
    unsigned bytes_per_frame=(SDL_AUDIO_BITSIZE(device_spec.format)/8)*device_spec.channels;
    return (int)((double)SDL_GetQueuedAudioSize(dev)*32000/(device_spec.freq*bytes_per_frame));
}
static int audio_sdl_get_desired_buffered(void) { return 1100; }
static void audio_sdl_play(const uint8_t *buf, size_t len) {
    if (!dev || audio_sdl_buffered()>=6000) return;
    if (SDL_AudioStreamPut(stream,buf,(int)len)<0) { audio_log("Stream put: %s",SDL_GetError()); return; }
    Uint8 converted[32768]; int size;
    int frame_bytes=(SDL_AUDIO_BITSIZE(device_spec.format)/8)*device_spec.channels;
    int capacity=(sizeof(converted)/frame_bytes)*frame_bytes;
    while ((size=SDL_AudioStreamGet(stream,converted,capacity))>0) {
        if (SDL_QueueAudio(dev,converted,size)<0) audio_log("Queue: %s",SDL_GetError());
    }
    if (size<0) audio_log("Stream get: %s",SDL_GetError());
    if (submitted++==60) {
        int peak=0;
        for (size_t i=0;i<len/2;i++) { int s=((const Sint16*)buf)[i]; if(s<0)s=-s;if(s>peak)peak=s; }
        audio_log("Playback active: status %d, queued %d mixer frames, source peak %d",SDL_GetAudioDeviceStatus(dev),audio_sdl_buffered(),peak);
    }
}
static void audio_sdl_shutdown(void) {
    if(dev) { SDL_CloseAudioDevice(dev); dev=0; }
    if(stream) { SDL_FreeAudioStream(stream);stream=NULL; }
    SDL_AudioQuit();
    if(diagnostics) { fclose(diagnostics); diagnostics=NULL; }
}
struct AudioAPI audio_sdl = {audio_sdl_init,audio_sdl_buffered,audio_sdl_get_desired_buffered,audio_sdl_play,audio_sdl_shutdown};
