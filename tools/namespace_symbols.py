"""Isolate original global symbols from the receiving game's static link.
Run against an unnamespaced successful native build, before enabling the header.
"""
from pathlib import Path
import subprocess,re
r=Path(__file__).resolve().parents[1]
lines=subprocess.check_output(['nm','-D','--defined-only',str(r/'build/libbanjo_states.so')],text=True).splitlines()
names=[]
for line in lines:
 p=line.split()
 if len(p)!=3:continue
 name=p[2]
 if p[1] not in 'TDBR' or name.startswith(('bk_','libbanjo_internal_','_')):continue
 if re.fullmatch(r'[A-Za-z_]\w*',name):names.append(name)
assert len(names)>500
(r/'generated/namespace.h').write_text('/* Generated private symbol namespace; public bk_* ABI remains unchanged. */\n'+''.join(f'#define {n} libbanjo_internal_{n}\n' for n in sorted(names)))
print('Namespaced',len(names),'private source symbols')
