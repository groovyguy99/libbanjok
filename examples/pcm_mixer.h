#ifndef BK_EXAMPLE_PCM_MIXER_H
#define BK_EXAMPLE_PCM_MIXER_H
#include <stdint.h>
/* Single-thread only. finish before tick; events after tick; mix at 32000 Hz. */
void bk_example_audio_reset(void);
void bk_example_audio_finish(void);
void bk_example_audio_events(void);
void bk_example_audio_mix(int16_t *interleaved_stereo,int frames);
void bk_example_audio_stats(double *energy,unsigned *samples);
#endif
