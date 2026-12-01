"""Generate a traceable audit and compile adapters from a pinned source snapshot."""
from pathlib import Path
import re, json, hashlib
root = Path(__file__).resolve().parents[1]
v = root/'vendor'
out = root/'generated'; out.mkdir(exist_ok=True)

def extract(text, name):
    m = re.search(r'\b(?:void|s32|f32)\s+' + re.escape(name) + r'\([^;{}]*\)\s*\{',text)
    if not m: raise ValueError(name)
    start = m.start(); pos = text.index('{', m.start()); depth = 1; end = pos+1
    while depth:
        depth += (text[end]=='{') - (text[end]=='}'); end += 1
    return text[start:end]

modules = ['src/core2/ba/iFrame.c','src/core2/ba/falldamage.c','src/core2/statetimer.c']
for module in modules:
    text = (v/module).read_text()
    # Keep all executable code intact. Replace only engine include directives.
    text = re.sub(r'^#include.*$', '', text, flags=re.M)
    (out/Path(module).name).write_text('#include "shim.h"\n'+text)
p = v/'src/core2/ba/physics.c'
(out/'gravity.c').write_text('#include "shim.h"\n'+extract(p.read_text(),'func_802971DC')+'\n'+extract(p.read_text(),'__baphysics_update_normal')+'\n'+extract(p.read_text(),'__baphysics_update_no_gravity')+'\n')

# This inventory is lexical; unresolved calls need compiler/linker and runtime analysis.
files = list((v/'src').rglob('*.c'))
defs = {}
pattern = r'^\s*(?:static\s+)?(?:const\s+)?(?:[A-Za-z_]\w*\s+\**)+([A-Za-z_]\w*)\s*\([^;{}]*\)\s*\{'
for f in files:
    for name in re.findall(pattern, f.read_text(), re.M):
        defs.setdefault(name, []).append(str(f.relative_to(v)))
table = (v/'src/core2/bsmethods.c').read_text()
rows = re.findall(r'\{\s*(BS_\w+)\s*,\s*([^{}\n]+)\}',table)
states=[]
for state, callbacks in rows:
    names = re.findall(r'\b(?:bs\w+|func_\w+|timeout_\w+|rebound_\w+|__bs\w+)\b',callbacks)
    states.append({'state':state,'callbacks':{n:defs.get(n,[]) for n in names},'portable_runtime':'not implemented'})
(out/'states.json').write_text(json.dumps(states,indent=2)+'\n')
paths = sorted(set(sum((list(d for ds in s['callbacks'].values() for d in ds) for s in states),[])))
report=[]
keywords={'if','while','for','switch','sizeof','return'}
for path in paths:
    text=(v/path).read_text()
    calls=set(re.findall(r'\b([A-Za-z_]\w*)\s*\(',re.sub(r'/\*.*?\*/|//[^\n]*','',text,flags=re.S)))-keywords
    local={n for n,ds in defs.items() if path in ds}
    report.append({'file':path,'external_function_references':{n:defs.get(n,[]) for n in sorted(calls-local)}})
(out/'dependencies.json').write_text(json.dumps(report,indent=2)+'\n')
hashes={str(p.relative_to(v)):hashlib.sha256(p.read_bytes()).hexdigest() for p in v.rglob('*') if p.is_file()}
(out/'source-sha256.json').write_text(json.dumps(hashes,indent=2)+'\n')
print(f'{len(states)} state-table entries; {len(paths)} callback implementation files; 3 complete support modules and 3 physics functions prepared')
