#ifndef LIBBANJO_AUDIO_H
#define LIBBANJO_AUDIO_H
#include "libbanjo_states.h"
#include <stdint.h>
#ifdef __cplusplus
extern "C" {
#endif
/* Original decoded SFX PCM. Rate is the bank rate, not the legacy API's
   misleadingly named sampleRate parameter, which is a 0..32767 volume level.
   Native/SM64 hosts can mix these samples from the queued sound events. */
BK_API int bk_audio_sound_count(void);
BK_API int bk_audio_sound_id(int index);
/* fields: 0 frames, 1 PCM rate, 2 base pitch, 3 gain, 4 pan(0..127),
   5 attack seconds, 6 decay seconds(-1=sustain), 7 release seconds,
   8 attack gain, 9 decay gain, 10 loop start, 11 loop end, 12 loop count,
   13 next sound ID(-1=none), 14 next sound delay seconds. */
BK_API float bk_audio_sound_get(int id,int field);
BK_API const int16_t *bk_audio_sound_pcm(int id);
#ifdef __cplusplus
}
#endif
#endif
