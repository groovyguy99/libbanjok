// Runs each transformation form (or Mumbo's scripted transformation) on flat ground and prints the state every
// tick. Meshes of chosen ticks are written as raw float files that tools/render_mesh.py turns into pictures.
//
// Usage: form_probe OUTDIR MODE FORM TICKS [DUMP_EVERY]
//   MODE 0: bk_state_transform(FORM), then idle, then walk.
//   MODE 1: Banjo idle, then bk_state_script(2, FORM) (Mumbo's transformation), then walk.
//   MODE 2: like MODE 1, then back to Banjo with bk_state_script(2, 1) at tick 300.
//   MODE 3: no ticking. FORM is an animation clip id and TICKS a picture count; DUMP_EVERY is how many loops of the
//           clip the pictures cover. Used to make wheel cards.
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "libbanjo_states.h"
#include "libbanjo_mesh.h"
#include "libbanjo_host.h"

static int floor_cb(void* u, const float p[3], bk_floor* f) { (void)u; (void)p; memset(f, 0, sizeof *f); f->valid = 1; f->ny = 1; f->contact_type = 2; return 1; }
static int motion_cb(void* u, const float a[3], const float d[3], const float v[3], int form, bk_resolved* r) {
    (void)u; (void)a; (void)form; memset(r, 0, sizeof *r);
    for (int k = 0; k < 3; k++) { r->position[k] = d[k]; r->velocity[k] = v[k]; }
    if (r->position[1] < 0) { r->position[1] = 0; if (r->velocity[1] < 0) r->velocity[1] = 0; }
    return 1;
}
static void water_cb(void* u, const float p[3], bk_water* w) { (void)u; (void)p; memset(w, 0, sizeof *w); }
static void pole_cb(void* u, const float p[3], bk_pole* o) { (void)u; (void)p; memset(o, 0, sizeof *o); }

static void dump_clip(const char* dir, int tick, int clip, float phase) {
    int n = bk_mesh_build(clip, phase);
    if (n <= 0) { printf("  mesh %d\n", n); return; }
    char path[512];
    snprintf(path, sizeof path, "%s/mesh_%04d.bin", dir, tick);
    FILE* f = fopen(path, "wb");
    if (!f) return;
    int draws = bk_mesh_draw_count();
    fwrite(&n, 4, 1, f);
    fwrite(&draws, 4, 1, f);
    for (int d = 0; d < draws; d++) {
        int rec[5];
        for (int k = 0; k < 5; k++) rec[k] = bk_mesh_draw_get(d, k);
        fwrite(rec, 4, 5, f);
    }
    fwrite(bk_mesh_vertex_data(), 4, (size_t)n * 10, f);
    fclose(f);
}

static void dump(const char* dir, int tick) { dump_clip(dir, tick, 0, 0); }

static void dump_textures(const char* dir) {
    char path[512];
    snprintf(path, sizeof path, "%s/textures.bin", dir);
    FILE* f = fopen(path, "wb");
    if (!f) return;
    int count = bk_mesh_texture_count();
    fwrite(&count, 4, 1, f);
    for (int t = 0; t < count; t++) {
        int w = bk_mesh_texture_get(t, 0), h = bk_mesh_texture_get(t, 1);
        fwrite(&w, 4, 1, f);
        fwrite(&h, 4, 1, f);
        fwrite(bk_mesh_texture_data(t), 1, (size_t)w * h * 4, f);
    }
    fclose(f);
}

int main(int argc, char** argv) {
    if (argc < 5) { fprintf(stderr, "usage: form_probe OUTDIR MODE FORM TICKS [DUMP_EVERY]\n"); return 1; }
    const char* dir = argv[1];
    int mode = atoi(argv[2]), form = atoi(argv[3]), ticks = atoi(argv[4]);
    int every = argc > 5 ? atoi(argv[5]) : 0;
    bk_state_reset(0, 0, 0);
    bk_state_contact(1, 0, 0);
    dump_textures(dir);
    if (mode == 3) {
        int loops = every > 0 ? every : 1;
        for (int i = 0; i < ticks; i++) {
            float phase = (float)i * loops / ticks;
            dump_clip(dir, i, form, phase - (int)phase);
        }
        return 0;
    }
    if (mode == 0) printf("transform %d -> %d\n", form, bk_state_transform(form));
    int script_at = 30, walk_at = mode == 1 ? ticks / 2 : mode == 2 ? 1000000 : ticks / 3;
    for (int t = 0; t < ticks; t++) {
        if (mode >= 1 && t == script_at) printf("script transform %d -> %d\n", form, bk_state_script(2, form, 0, 0, 0, 0));
        // Mode 2 also changes back to Banjo through Mumbo's sequence once the first change has finished.
        if (mode == 2 && t == 300) printf("script transform 1 -> %d\n", bk_state_script(2, 1, 0, 0, 0, 0));
        float mag = t >= walk_at ? 1.f : 0.f;
        static const bk_host host = { 0, floor_cb, motion_cb, water_cb, pole_cb, 0 };
        bk_input in; memset(&in, 0, sizeof in);
        in.amount = mag; in.stick_y = mag;
        if (bk_host_tick(&host, &in) != 1) printf("host tick failed\n");
        int ev = (int)bk_state_get(21);
        printf("t %3d form %d move %3d anim %3d phase %.3f pos %.1f %.1f %.1f vel %.1f %.1f %.1f scale %.2f alpha %.2f vis %d ev %d",
               t, (int)bk_state_get(39), (int)bk_state_get(9), (int)bk_state_get(10), bk_state_get(11),
               bk_state_get(0), bk_state_get(1), bk_state_get(2), bk_state_get(3), bk_state_get(4), bk_state_get(5), bk_state_get(42), bk_state_get(45), (int)bk_state_get(46), ev);
        for (int e = 0; e < ev && e < 6; e++)
            printf(" [%d:%d:%.2f]", (int)bk_state_event_get(e, 0), (int)bk_state_event_get(e, 1), bk_state_event_get(e, 2));
        printf("\n");
        bk_state_events_clear();
        if (every > 0 && t % every == 0) dump(dir, t);
    }
    return 0;
}
