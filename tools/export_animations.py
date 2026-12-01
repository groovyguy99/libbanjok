from pathlib import Path
import json,struct
root=Path(__file__).resolve().parents[1]
import sys
folder=Path(sys.argv[1]) if len(sys.argv)>1 else root/'.assets/bk_character_assets'
manifest=json.loads((folder/'manifest.json').read_text())
clips={}
for a in manifest['assets']:
 if '_ANIM_' not in a['name']:continue
 b=(folder/a['filename']).read_bytes(); start,end,n,zero=struct.unpack_from('>4H',b)
 assert zero==0 and end>=start
 offset=8;tracks=[]
 for i in range(n):
  word,count=struct.unpack_from('>HH',b,offset);offset+=4;frames=[]
  for k in range(count):
   key,val=struct.unpack_from('>Hh',b,offset);offset+=4;frames.append([key&0x3fff,val/64])
  tracks.append({'bone':word>>4,'type':(word&15)%9,'keys':frames})
 clips[a['id']]={'name':a['name'],'start':start,'end':end,'tracks':tracks}
(root/'demo/animations.json').write_text(json.dumps(clips,separators=(',',':')))
print('Parsed',len(clips),'original animation clips')
