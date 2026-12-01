"""Independent reference from original parsed display-list state, not generated C."""
from pathlib import Path
import ctypes as C,json,math
r=Path(__file__).resolve().parents[1]
l=C.CDLL(str(r/'build/libbanjo_states.so'))
l.bk_state_reset.argtypes=[C.c_float]*3
l.bk_mesh_build.argtypes=[C.c_int,C.c_float]
l.bk_mesh_vertex_data.restype=C.POINTER(C.c_float)
checked=0;offset=0
for form,suffix in enumerate(['','_termite','_pumpkin','_walrus','_croc','_bee','_washy'],1):
 m=json.loads((r/f'demo/model{suffix}.json').read_text());original=[]
 def walk(n):
  original.extend(n.get('draws') or [])
  for c in n['children']:walk(c)
 walk(m['node']);l.bk_state_reset(0,0,0);l.bk_state_transform(form);assert l.bk_mesh_build(1,.5)>0
 vertices=l.bk_mesh_vertex_data()
 for draw in range(l.bk_mesh_draw_count()):
  first=l.bk_mesh_draw_get(draw,0);count=l.bk_mesh_draw_get(draw,1);texture=l.bk_mesh_draw_get(draw,2)
  if texture<0:continue
  t=m['textures'][texture-offset];tile=t['tile'];state=None
  def matches(d):
   if not d['textureIndices'] or d['textureIndices'][0]+offset!=texture or d['indexCount']!=count:return False
   s=d['SP_TextureState'];scale=lambda v:2**(-v if v<=10 else 16-v)
   for i in range(count):
    v=m['vertices'][m['indices'][d['firstIndex']+i]]
    expected=[v['tx']*s['s']*scale(tile['shifts'])/t['width'],v['ty']*s['t']*scale(tile['shiftt'])/t['height']]
    if any(not math.isclose(vertices[(first+i)*10+7+k],expected[k],rel_tol=1e-6,abs_tol=1e-6) for k in range(2)):return False
   return True
  assert any(matches(d) for d in original),(form,draw,texture)
  assert l.bk_mesh_draw_get(draw,3)==tile['cms']
  assert l.bk_mesh_draw_get(draw,4)==tile['cmt']
  checked+=count
 offset+=len(m['textures'])
print('PASS:',checked,'textured vertices match original RSP scale/tile shifts; clamp/mirror/repeat preserved across all 7 forms')
