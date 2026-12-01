#ifndef BANJO_ADAPTER_H
#define BANJO_ADAPTER_H
#include "types.h"
void banjo_audio_stats(double *energy,unsigned *samples);
void banjo_mix_audio(s16 *buffer,int frames);
void banjo_audio_reset(void);
void banjo_audio_finish(void);
void banjo_audio_events(void);
u32 banjo_attack(struct MarioState *m);
unsigned banjo_egg_spawn_count(void);
void banjo_spawn_egg(struct MarioState *m,int backward);
void banjo_render_hud(void);
int banjo_enabled(struct MarioState *m);
int banjo_update(struct MarioState *m);
Gfx *geo_banjo_switch(s32 context, struct GraphNode *node, Mat4 *matrix);
Gfx *geo_banjo_draw(s32 context, struct GraphNode *node, Mat4 *matrix);
#endif
