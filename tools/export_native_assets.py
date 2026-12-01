from pathlib import Path
import json,base64
r=Path(__file__).resolve().parents[1]
f=(r/'generated/native_mesh_assets.c').open('w',newline=chr(10));f.write('#include "mesh_assets.h"\n')
def num(x):
 s=format(float(x),'.9g');return s+('f' if '.' in s or 'e' in s else '.0f')
def arr(name,typ,rows):f.write('static const '+typ+' '+name+'[]={\n'+',\n'.join(rows)+'\n};\n')
models=[];textures=[]
for form,suffix in enumerate(['','_termite','_pumpkin','_walrus','_croc','_bee','_washy'],1):
 m=json.loads((r/f'demo/model{suffix}.json').read_text());prefix=f'form{form}'
 arr(prefix+'_v','bk_asset_vertex',['{'+','.join(num(v[k]) for k in ['x','y','z','c0','c1','c2','a','tx','ty','matrixIndex'])+'}' for v in m['vertices']])
 arr(prefix+'_i','uint16_t',[','.join(str(x) for x in m['indices'])])
 arr(prefix+'_b','bk_asset_bone',['{'+str(b['parentIndex'])+','+str(b['boneAnimID'])+',{'+','.join(num(x) for x in b['offset'])+'}}' for b in m['animationSetup']['bones']])
 texturebase=len(textures)
 for t in m['textures']:
  name=f'texture{len(textures)}';arr(name,'unsigned char',[','.join(map(str,base64.b64decode(t['pixels'])))])
  textures.append('{'+str(t['width'])+','+str(t['height'])+','+name+'}')
 conditions=[];draws=[]
 def walk(n,child=0,ancestors=[]):
  filters=ancestors[:]
  if (n.get('selector')or{}).get('kind')=='select':filters.append((n['selector']['stateIndex'],child+1))
  for d in n.get('draws')or[]:
   start=len(conditions);conditions.extend('{'+str(k)+','+str(v)+'}' for k,v in filters)
   tx=d['textureIndices'][0] if d['textureIndices'] else -1
   if tx>=0:tx+=texturebase
   state=d['SP_TextureState'];tile=m['textures'][d['textureIndices'][0]]['tile'] if tx>=0 else {}
   def shift(v):return 2**(-v if v<=10 else 16-v)
   scales=[state['s']*shift(tile.get('shifts',0)),state['t']*shift(tile.get('shiftt',0))]
   draws.append('{'+','.join(map(str,[n['bone'],n['parent'],tx,d['firstIndex'],d['indexCount'],start,len(filters)]))+','+','.join(num(x) for x in scales)+','+str(tile.get('cms',0))+','+str(tile.get('cmt',0))+'}')
  for i,c in enumerate(n['children']):walk(c,i,filters)
 walk(m['node'])
 arr(prefix+'_c','bk_asset_condition',conditions or ['{0,0}']);arr(prefix+'_d','bk_asset_draw',draws)
 models.append('{'+','.join([prefix+'_v',prefix+'_i',prefix+'_b',str(len(m['animationSetup']['bones'])),num(m['animationSetup']['translationScale']),prefix+'_d',str(len(draws)),prefix+'_c'])+'}')
f.write('const bk_asset_model bk_models[7]={'+','.join(models)+'};\n')
f.write('const bk_asset_texture bk_textures[]={'+','.join(textures)+'};\nconst int bk_texture_count='+str(len(textures))+';\n')
clips=json.loads((r/'demo/animations.json').read_text());rows=[]
for uid,c in clips.items():
 keys=[];tracks=[]
 for t in c['tracks']:
  first=len(keys);keys.extend('{'+num(k)+','+num(v)+'}' for k,v in t['keys']);tracks.append('{'+','.join(map(str,[t['bone'],t['type'],first,len(t['keys'])]))+'}')
 p='clip'+uid;arr(p+'_k','bk_asset_key',keys or ['{0,0}']);arr(p+'_t','bk_asset_track',tracks or ['{0,0,0,0}'])
 rows.append('{'+','.join([uid,num(c['start']),num(c['end']),p+'_t',str(len(tracks)),p+'_k'])+'}')
f.write('const bk_asset_clip bk_clips[]={'+','.join(rows)+'};\nconst int bk_clip_count='+str(len(rows))+';\n');f.close()
print('Generated seven models,',len(textures),'textures and',len(rows),'clips for native rendering')
