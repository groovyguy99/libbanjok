#ifndef BK_MESH_ASSETS
#define BK_MESH_ASSETS
#include <stdint.h>
typedef struct{float x,y,z,r,g,b,a,u,v,matrix;} bk_asset_vertex;
typedef struct{int parent,id;float offset[3];} bk_asset_bone;
typedef struct{int bone,parent,texture,first,count,condition_first,condition_count;float uv_scale_s,uv_scale_t;int wrap_s,wrap_t;} bk_asset_draw;
typedef struct{int selector,value;} bk_asset_condition;
typedef struct{const bk_asset_vertex *vertices;const uint16_t *indices;const bk_asset_bone *bones;int bone_count;float translation_scale;const bk_asset_draw *draws;int draw_count;const bk_asset_condition *conditions;} bk_asset_model;
typedef struct{float frame,value;} bk_asset_key;
typedef struct{int bone,type,first,count;} bk_asset_track;
typedef struct{int id;float start,end;const bk_asset_track *tracks;int count;const bk_asset_key *keys;} bk_asset_clip;
typedef struct{int width,height;const unsigned char *rgba;} bk_asset_texture;
extern const bk_asset_model bk_models[7];
extern const bk_asset_clip bk_clips[];
extern const int bk_clip_count;
extern const bk_asset_texture bk_textures[];
extern const int bk_texture_count;
#endif
