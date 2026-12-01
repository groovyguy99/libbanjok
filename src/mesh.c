#include "libbanjo_mesh.h"
#include "mesh_assets.h"
#include <math.h>
#include <string.h>
extern void bk_apply_pose_modifier(float scales[128][3]);
#define BK_MAX_MESH_VERTICES 32768
#define BK_MAX_MESH_DRAWS 1024
#define BK_MAX_BONES 128
static float output[BK_MAX_MESH_VERTICES][10];
static struct{int first,count,texture,wrap_s,wrap_t;} draw_output[BK_MAX_MESH_DRAWS];
static int vertex_count,draw_count;
static int overrides[64],override_init;
static void init_overrides(void){if(!override_init){for(int i=0;i<64;i++)overrides[i]=-1;override_init=1;}}
BK_API void bk_mesh_set_selector(int selector,int value){init_overrides();if(selector>=0&&selector<64)overrides[selector]=value;}
static void identity(float m[16]){memset(m,0,16*sizeof(float));m[0]=m[5]=m[10]=m[15]=1;}
static void multiply(float d[16],const float a[16],const float b[16]){float t[16];for(int c=0;c<4;c++)for(int r=0;r<4;r++){t[c*4+r]=0;for(int k=0;k<4;k++)t[c*4+r]+=a[k*4+r]*b[c*4+k];}memcpy(d,t,sizeof(t));}
static void translate(float m[16],float x,float y,float z){for(int r=0;r<4;r++)m[12+r]+=m[r]*x+m[4+r]*y+m[8+r]*z;}
static void rotate(float m[16],int axis,float angle){float n[16],s=sinf(angle*.017453292519943295f),c=cosf(angle*.017453292519943295f);identity(n);if(axis==0){n[5]=c;n[6]=s;n[9]=-s;n[10]=c;}if(axis==1){n[0]=c;n[2]=-s;n[8]=s;n[10]=c;}if(axis==2){n[0]=c;n[1]=s;n[4]=-s;n[5]=c;}multiply(m,m,n);}
static void scale(float m[16],float x,float y,float z){for(int r=0;r<4;r++){m[r]*=x;m[4+r]*=y;m[8+r]*=z;}}
static float sample(const bk_asset_clip *c,const bk_asset_track *t,float frame){if(!t->count)return 0;const bk_asset_key *k=c->keys+t->first;if(frame<=k[0].frame)return k[0].value;for(int i=1;i<t->count;i++)if(k[i].frame>frame)return k[i-1].value+(k[i].value-k[i-1].value)*(frame-k[i-1].frame)/(k[i].frame-k[i-1].frame);return k[t->count-1].value;}
static int selector(int form,int id){if(id>=0&&id<64&&overrides[id]>=0)return overrides[id];if(form==1){if(id==1||id==9||id==12||id==15)return bk_state_get(13);if(id==2||id==10||id==13||id==16)return bk_state_get(14);if(id==8||id==11||id==14||id==17)return bk_state_get(15);if(id>=18&&id<=25)return 1+bk_state_get(38);if(id>=34&&id<=41)return 1+bk_state_get(37);if(id>=26&&id<=33)return (int)(1+7*bk_state_get(id%2?43:44));}if(form>=2&&form<=5&&(id==26||id==27))return (int)(1+5*bk_state_get(id==27?43:44));if(form==7&&id==1)return (int)(1+3*bk_state_get(44));if(form==4&&id==3)return bk_state_object(6);if(form==5&&id>=4&&id<=7)return 1+bk_state_get(38);return 1;}
int bk_mesh_build(int clip,float phase){
 vertex_count=draw_count=0;if(!bk_state_get(46))return 0;init_overrides();int form=(int)bk_state_get(39);if(form<1||form>7)return -1;
 if(!clip){clip=(int)bk_state_get(10);phase=bk_state_get(11);}if(!isfinite(phase))return -1;
 const bk_asset_clip *anim=NULL;for(int i=0;i<bk_clip_count;i++)if(bk_clips[i].id==clip){anim=bk_clips+i;break;}if(!anim)return -1;
 const bk_asset_model *model=bk_models+form-1;if(model->bone_count>BK_MAX_BONES)return -1;
 phase=fmaxf(0,fminf(1,phase));float frame=anim->start+(anim->end-anim->start)*phase;
 float root[16],bones[BK_MAX_BONES][16];identity(root);translate(root,bk_state_get(0),bk_state_get(1)+bk_state_get(32),bk_state_get(2));
 rotate(root,1,bk_state_get(12)+(bk_state_get(23)==2?180:0));rotate(root,0,bk_state_get(30));rotate(root,2,bk_state_get(31));float root_scale=bk_state_get(42);scale(root,root_scale,root_scale,root_scale);
 float modifiers[128][3];for(int i=0;i<128;i++)for(int j=0;j<3;j++)modifiers[i][j]=1;bk_apply_pose_modifier(modifiers);
 for(int i=0;i<model->bone_count;i++){
  const bk_asset_bone *b=model->bones+i;float a[9]={0,0,0,1,1,1,0,0,0},m[16];
  for(int j=0;j<anim->count;j++){const bk_asset_track *t=anim->tracks+j;if(t->bone==b->id&&t->type>=0&&t->type<9)a[t->type]=sample(anim,t,frame);}
  identity(m);translate(m,a[6]*model->translation_scale,a[7]*model->translation_scale,a[8]*model->translation_scale);translate(m,b->offset[0],b->offset[1],b->offset[2]);rotate(m,2,a[2]);rotate(m,1,a[1]);rotate(m,0,a[0]);scale(m,a[3]*modifiers[b->id][0],a[4]*modifiers[b->id][1],a[5]*modifiers[b->id][2]);translate(m,-b->offset[0],-b->offset[1],-b->offset[2]);
  if(b->parent>=i||b->parent< -1)return -1;multiply(bones[i],b->parent<0?root:bones[b->parent],m);
 }
 vertex_count=draw_count=0;
 for(int i=0;i<model->draw_count;i++){
  const bk_asset_draw *d=model->draws+i;int show=1;for(int j=0;j<d->condition_count;j++){const bk_asset_condition *c=model->conditions+d->condition_first+j;if(selector(form,c->selector)!=c->value){show=0;break;}}if(!show)continue;
  if(draw_count>=BK_MAX_MESH_DRAWS||vertex_count+d->count>BK_MAX_MESH_VERTICES)return -1;
  draw_output[draw_count].first=vertex_count;draw_output[draw_count].count=d->count;draw_output[draw_count].texture=d->texture;draw_output[draw_count].wrap_s=d->wrap_s;draw_output[draw_count].wrap_t=d->wrap_t;draw_count++;
  const float *m0=d->bone<0?root:bones[d->bone],*m1=d->parent<0?root:bones[d->parent];
  const bk_asset_texture *texture=d->texture<0?NULL:bk_textures+d->texture;
  for(int j=0;j<d->count;j++){
   const bk_asset_vertex *v=model->vertices+model->indices[d->first+j];const float *m=v->matrix>.5f?m1:m0;float *out=output[vertex_count++];
   out[0]=m[0]*v->x+m[4]*v->y+m[8]*v->z+m[12];out[1]=m[1]*v->x+m[5]*v->y+m[9]*v->z+m[13];out[2]=m[2]*v->x+m[6]*v->y+m[10]*v->z+m[14];out[3]=v->r*bk_state_get(47);out[4]=v->g*bk_state_get(48);out[5]=v->b*bk_state_get(49);out[6]=v->a*bk_state_get(45);out[7]=texture?v->u*d->uv_scale_s/texture->width:v->u;out[8]=texture?v->v*d->uv_scale_t/texture->height:v->v;out[9]=0;
  }
 }
 return vertex_count;
}
const float *bk_mesh_vertex_data(void){return &output[0][0];}
int bk_mesh_draw_count(void){return draw_count;}
int bk_mesh_draw_get(int i,int field){if(i<0||i>=draw_count)return -1;return field==0?draw_output[i].first:field==1?draw_output[i].count:field==2?draw_output[i].texture:field==3?draw_output[i].wrap_s:field==4?draw_output[i].wrap_t:-1;}
int bk_mesh_texture_count(void){return bk_texture_count;}
int bk_mesh_texture_get(int i,int field){if(i<0||i>=bk_texture_count)return 0;return field==0?bk_textures[i].width:field==1?bk_textures[i].height:0;}
const unsigned char *bk_mesh_texture_data(int i){return i>=0&&i<bk_texture_count?bk_textures[i].rgba:NULL;}
