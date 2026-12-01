from pathlib import Path
import json,base64,struct
r=Path(__file__).resolve().parents[1];a=json.loads((r/'demo/audio.json').read_text());f=(r/'generated/native_audio_assets.c').open('w',newline=chr(10));f.write('#include "libbanjo_audio.h"\n#include <stddef.h>\n')
for i,(key,s) in enumerate(a['samples'].items()):
 s['symbol']='pcm'+str(i);raw=base64.b64decode(s['pcm']);values=struct.unpack('<'+'h'*(len(raw)//2),raw)
 f.write('static const int16_t '+s['symbol']+'[]={'+','.join(map(str,values))+'};\n')
f.write('typedef struct{int id;float info[15];const int16_t *pcm;} NativeSound;\nstatic const NativeSound sounds[]={\n')
for uid,d in a['sounds'].items():
 s=a['samples'][d['sample']];env=d['envelope'];loop=d['loop'] or [0,0,0]
 info=[s['frames'],s['rate'],d['pitch'],d['volume'],d['pan'],max(0,env[0]/1e6),-1 if env[1]<0 else env[1]/1e6,max(0,env[2]/1e6),env[3],env[4],*loop,d['bankbase']+d['next']-1 if d['next'] else -1,d['delay']]
 def n(v):
  t=format(float(v),'.9g');return t+('f' if '.'in t or'e'in t else '.0f')
 f.write('{'+uid+',{'+','.join(n(x) for x in info)+'},'+s['symbol']+'},\n')
f.write('};\nstatic const NativeSound *lookup(int id){for(unsigned i=0;i<sizeof(sounds)/sizeof(sounds[0]);i++)if(sounds[i].id==id)return sounds+i;return NULL;}\nint bk_audio_sound_count(void){return sizeof(sounds)/sizeof(sounds[0]);}\nint bk_audio_sound_id(int i){return i>=0&&i<bk_audio_sound_count()?sounds[i].id:-1;}\nfloat bk_audio_sound_get(int id,int field){const NativeSound*s=lookup(id);return s&&field>=0&&field<15?s->info[field]:0;}\nconst int16_t*bk_audio_sound_pcm(int id){const NativeSound*s=lookup(id);return s?s->pcm:NULL;}\n');f.close();print('Native PCM access for',len(a['sounds']),'sounds')
