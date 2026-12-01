from pathlib import Path
import subprocess,sys
r=Path(__file__).resolve().parents[1]
zig=Path(sys.argv[1]).resolve()
subprocess.run([sys.executable,str(r/'tools/prepare.py')],check=True)
sources=['src/bridge.c','generated/gravity.c','generated/iFrame.c','generated/falldamage.c','generated/statetimer.c']
base=[str(zig),'cc','-std=c11','-O2','-g0','-Isrc','-Iinclude','-idirafter','vendor/include']
exports=['bk_probe_reset','bk_probe_set_environment','bk_probe_set_motion','bk_probe_tick','bk_probe_start_invulnerability','bk_probe_teleport','bk_demo_reset','bk_demo_motion','bk_demo_drive','bk_demo_correct','bk_demo_tick','bk_demo_get']
subprocess.run(base+['-target','wasm32-freestanding','-nostdlib','-Isrc/wasm_headers']+sources+['src/wasm_math.c']+['-Wl,--no-entry','-Wl,--strip-all','-Wl,--export-memory']+['-Wl,--export='+n for n in exports]+['-o','build/libbanjo_probe.wasm'],cwd=r,check=True)
subprocess.run(base+['-target','x86_64-windows-gnu','-shared']+sources+['-o','build/libbanjo_probe.dll'],cwd=r,check=True)
print('Built wasm and Windows x64 DLL; Windows execution not verified here')
