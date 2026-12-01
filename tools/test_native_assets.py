from test_extended_states import l,get,begin,r
import ctypes as C,json,hashlib,base64
import numpy as np
l.bk_mesh_build.argtypes=[C.c_int,C.c_float];l.bk_mesh_vertex_data.restype=C.POINTER(C.c_float)
l.bk_audio_sound_get.argtypes=[C.c_int,C.c_int];l.bk_audio_sound_get.restype=C.c_float;l.bk_audio_sound_pcm.argtypes=[C.c_int];l.bk_audio_sound_pcm.restype=C.c_void_p
l.bk_mesh_texture_get.argtypes=[C.c_int,C.c_int];l.bk_mesh_texture_data.argtypes=[C.c_int];l.bk_mesh_texture_data.restype=C.c_void_p
clips=json.loads((r/'demo/animations.json').read_text());builds=0;peak=0
for form in range(1,8):
 begin('native_mesh');assert l.bk_state_transform(form)
 for clip in clips:
  for phase in [.0,.5,.999]:
   count=l.bk_mesh_build(int(clip),phase);assert 0<count<=32768,(form,clip,count)
   vertices=np.ctypeslib.as_array(l.bk_mesh_vertex_data(),shape=(count*10,));assert np.isfinite(vertices).all()
   assert count%3==0
   for i in range(l.bk_mesh_draw_count()):
    tx=l.bk_mesh_draw_get(i,2);assert tx<l.bk_mesh_texture_count()
   builds+=1;peak=max(peak,count)
texture=0
for name in ['model','model_termite','model_pumpkin','model_walrus','model_croc','model_bee','model_washy']:
 model=json.loads((r/f'demo/{name}.json').read_text())
 for t in model['textures']:
  w=l.bk_mesh_texture_get(texture,0);h=l.bk_mesh_texture_get(texture,1);assert [w,h]==[t['width'],t['height']]
  assert C.string_at(l.bk_mesh_texture_data(texture),w*h*4)==base64.b64decode(t['pixels']);texture+=1
assert texture==l.bk_mesh_texture_count()==70
a=json.loads((r/'demo/audio.json').read_text());assert l.bk_audio_sound_count()==len(a['sounds'])
for uid,d in a['sounds'].items():
 s=a['samples'][d['sample']];frames=int(l.bk_audio_sound_get(int(uid),0));rate=l.bk_audio_sound_get(int(uid),1)
 assert frames==s['frames'] and rate==s['rate']
 assert hashlib.sha256(C.string_at(l.bk_audio_sound_pcm(int(uid)),frames*2)).hexdigest()==s['sha256']
(r/'research/native-assets-tests.json').write_text(json.dumps({'mesh_builds':builds,'forms':7,'clips':len(clips),'phases_per_clip':3,'maximum_output_vertices':peak,'textures_byte_equal_to_source':texture,'sound_pcm_hashes_verified':len(a['sounds'])},indent=2))
print('PASS:',builds,'native poses, 70 RGBA textures and 463 PCM sound records')
