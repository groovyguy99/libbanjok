"""Decode the verified US 1.0 banks; retain pitch/envelope/chaining metadata.
Bank layout: upstream libaudio.h/bnkf.c; SFX indexing: code_AE290.c.
Decoder: depp/vadpcm 413d52043a928c5fac066ccda1e69b73c7f7132b (MPL2).
"""
from pathlib import Path
import struct,ctypes as C,subprocess,json,hashlib,base64,sys
r=Path(__file__).resolve().parents[1]
rom=Path(sys.argv[1]).read_bytes()
assert hashlib.sha1(rom).hexdigest()=='1fe1632098865f639e22c11b9a81ee8f29c75d7a'
(r/'build').mkdir(exist_ok=True)
import os
if os.name=='nt':
 # Windows: build the decoder DLL with clang-cl from Visual Studio (tools/vsenv.bat).
 subprocess.run(['cmd','/c',str(r/'tools/vsenv.bat'),'clang-cl','/nologo','/O2','/LD','/Ithird_party/vadpcm','third_party/vadpcm/codec/decode.c','/Febuild/vadpcm.dll','/Fobuild/vadpcm_decode.obj','/link','/EXPORT:vadpcm_decode'],cwd=r,check=True,stdout=subprocess.DEVNULL)
 lib=r/'build/vadpcm.dll'
else:
 subprocess.run(['cc','-std=c11','-O2','-fPIC','-shared','-Ithird_party/vadpcm','third_party/vadpcm/codec/decode.c','-o','build/libvadpcm.so'],cwd=r,check=True)
 lib=r/'build/libvadpcm.so'
l=C.CDLL(str(lib));l.vadpcm_decode.argtypes=[C.c_int,C.c_int,C.c_void_p,C.c_void_p,C.c_size_t,C.c_void_p,C.c_void_p]
samples={};sounds={}
for start,end,tbl,limit,bankbase in [(0xd846c0,0xd954b0,0xd954b0,0xea3eb0,0),(0xea3eb0,0xeade60,0xeade60,0xf19250,1001)]:
 ctl=rom[start:end]
 def read(fmt,p):return struct.unpack_from('>'+fmt,ctl,p)
 def u32(p):return read('I',p)[0]
 def u16(p):return read('H',p)[0]
 assert u16(0)==0x4231 and u16(2)==1
 bank=u32(4);rate=u32(bank+4);inst=u32(bank+12)
 for i in range(u16(inst+14)):
  snd=u32(inst+16+i*4);envelope,key,wave=read('III',snd)
  attack,decay,release,attackvol,decayvol=read('iiiBB',envelope)
  velmin,velmax,keymin,keymax,keybase,detune=read('BBBBBb',key)
  base,length,kind,flags=read('IIBB',wave);loop,book=read('II',wave+12)
  assert tbl+base+length<=limit
  encoded=rom[tbl+base:tbl+base+length]
  identity=hashlib.sha256(encoded+ctl[book:book+8+256] if book else encoded).hexdigest()[:20]
  if identity not in samples:
   if kind==0:
    order,predictors=read('II',book);assert 1<=order<=8 and 1<=predictors<=16
    coefficients=(C.c_int16*(8*order*predictors))(*read('h'*(8*order*predictors),book+8))
    frame_count=length//9 # Bank lengths include alignment padding after complete frames.
    state=(C.c_int16*8)();pcm=(C.c_int16*(frame_count*16))()
    assert l.vadpcm_decode(predictors,order,coefficients,state,frame_count,pcm,encoded)==0
    decoded=bytes(pcm)
   elif kind==1:
    decoded=struct.pack('<'+'h'*(length//2),*struct.unpack('>'+'h'*(length//2),encoded))
   else:raise ValueError(('wave type',kind))
   samples[identity]={'rate':rate,'pcm':base64.b64encode(decoded).decode(),'frames':len(decoded)//2,'sha256':hashlib.sha256(decoded).hexdigest()}
  loopdata=read('III',loop) if loop else None
  sounds[i+bankbase]={'sample':identity,'pitch':2**((keybase*100+(0 if keymax&0x20 else detune)-6000)/1200),'pan':ctl[snd+12],'volume':ctl[snd+13]/127*ctl[inst]/127,'envelope':[attack,decay,release,attackvol/127,decayvol/127],'loop':loopdata,'next':velmin+((keymin&0xc0)*4),'delay':velmax*33333/1000000,'flags':keymax&0xf0,'bankbase':bankbase}
(r/'demo/audio.json').write_text(json.dumps({'samples':samples,'sounds':sounds},separators=(',',':')))
(r/'research/audio-extraction.json').write_text(json.dumps({'sounds':len(sounds),'unique_samples':len(samples),'pcm_frames':sum(s['frames'] for s in samples.values()),'rom_sha1':hashlib.sha1(rom).hexdigest(),'decoder_commit':'413d52043a928c5fac066ccda1e69b73c7f7132b'},indent=2))
print(len(sounds),'sounds;',len(samples),'unique PCM samples')
