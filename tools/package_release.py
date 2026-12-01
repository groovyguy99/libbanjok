"""Package the tested host and developer library; exclude transient QA images."""
from pathlib import Path
import zipfile,json,hashlib
r=Path(__file__).resolve().parents[1];dst=r.parent/'LibBanjo_Original_State_Test_05.zip'
start='''LIBBANJO INTEGRATION SANDBOX 05

Extract the entire ZIP and open LibBanjo_Test.html in Opera GX, Chrome or Edge.
Or double-click OPEN_TEST.bat. Works offline. Click Sound or press a gameplay key.

154 original state entries; 771 verified original move/helper bodies;
307 verified support bodies; seven models; 114 animation clips; 70 textures;
463 decoded sound records. Native mesh, texture and PCM access through C APIs.

Choose Ground, Water, Flight, Climb, Spring, Boots, Trainers, Carry/throw,
Walrus sled or Mumbo transform. Full controls are in the demo and README.

This is a tested experimental runtime. The full fidelity-verified library and
Mario 64 integration are NOT finished. Source/README.md and
Source/research/ORIGINAL_STATE_PORT_05.md explain the remaining host boundaries.
World collision, targets, camera and object effects are receiving-engine work.
All-state registration does not mean all environmental branches are implemented.

Developer_Library contains the Windows x64 DLL/import library, headers and
independent C host example. Windows binaries were cross-built/link-checked;
they have not been executed on Windows here. The graphical test is the HTML.
Source includes CMake builds, generated assets, source and validation evidence.
The raw ROM is absent.

For the next step, provide your exact Mario 64 decomp/fork SOURCE project,
build files/instructions and any current modifications. A compiled EXE alone
is insufficient. No SM64 source patch is included in this build.
''' 
with zipfile.ZipFile(dst,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
 z.write(r/'demo/LibBanjo_Test.html','LibBanjo_Test.html')
 z.writestr('START_HERE.txt',start)
 z.writestr('OPEN_TEST.bat','@echo off\r\nstart "" "%~dp0LibBanjo_Test.html"\r\n')
 for src in ['build/libbanjo_states.dll','build/libbanjo_states.lib','build/flat_host.exe','include/libbanjo_states.h','include/libbanjo_probe.h','examples/flat_host.c','build/foreign_host.exe','include/libbanjo_host.h','include/libbanjo_mesh.h','include/libbanjo_audio.h','examples/foreign_host.c']:
  z.write(r/src,'Developer_Library/'+Path(src).name)
 for p in sorted(r.rglob('*')):
  if not p.is_file() or '__pycache__' in p.parts or 'node_modules' in p.parts or 'build-cmake' in p.parts:continue
  if p.suffix in ['.png','.pdb','.pyc'] or p.name in ['main_v02.js','bridge.lib','host_stress','libbanjo_probe.dll','libbanjo_probe.so','libbanjo_probe.wasm','probe_test','flat_host']:continue
  z.write(p,'Source/'+p.relative_to(r).as_posix())
with zipfile.ZipFile(dst) as z:
 assert z.testzip() is None
 assert z.read('LibBanjo_Test.html')==(r/'demo/LibBanjo_Test.html').read_bytes()
 assert not any(n.lower().endswith(('.z64','.n64','.v64','.png')) for n in z.namelist())
print(json.dumps({'file':str(dst),'size':dst.stat().st_size,'sha256':hashlib.sha256(dst.read_bytes()).hexdigest()}))
