#ifndef LIBBANJO_MESH_H
#define LIBBANJO_MESH_H
#include "libbanjo_states.h"
#ifdef __cplusplus
extern "C" {
#endif
/* CPU-skinned triangle list in world BK coordinates, Y up.
   Vertex stride 10 floats: xyz, rgba, normalized uv, reserved(0).
   clip=0 reads the original state animation/phase; otherwise previews a clip.
   Returns vertex count, or -1 if output capacity/asset is unavailable. */
/* Optional render-only appendage override; -1 restores original state value. */
BK_API void bk_mesh_set_selector(int selector,int value);
BK_API int bk_mesh_build(int clip,float phase);
BK_API const float *bk_mesh_vertex_data(void);
BK_API int bk_mesh_draw_count(void);
/* Draw fields: 0 first vertex, 1 vertex count, 2 global texture ID (-1=no texture),
   3 S addressing, 4 T addressing (N64: 0 repeat, 1 mirror, 2 clamp).
   UVs already include original RSP scale and tile shift. */
BK_API int bk_mesh_draw_get(int draw,int field);
BK_API int bk_mesh_texture_count(void);
BK_API int bk_mesh_texture_get(int texture,int field); /* 0 width, 1 height */
BK_API const unsigned char *bk_mesh_texture_data(int texture); /* RGBA8 */
#ifdef __cplusplus
}
#endif
#endif
