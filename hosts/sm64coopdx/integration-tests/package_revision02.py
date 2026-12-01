from pathlib import Path
import shutil,subprocess,zipfile,json,hashlib
r=Path(__file__).resolve().parents[1];root=r.parent;out=root/'release-test02'
exe=r/'build-windows/us_pc/sm64coopdx.exe';assert exe.is_file()
shutil.copytree(root/'recovered/test01',out,dirs_exist_ok=True)
for target in ['Source_Changes','Native_Runtime_Source']:
 shutil.rmtree(out/target)
shutil.copy2(exe,out/'sm64coopdx.exe')
shutil.copy2(r/'lib/banjo/libbanjo_states.dll',out/'libbanjo_states.dll')
if (r/'build-windows/us_pc/coop.map').is_file():shutil.copy2(r/'build-windows/us_pc/coop.map',out/'coop.map')
shutil.copy2(r/'SM64_INTEGRATION.md',out/'SM64_INTEGRATION.md')
(out/'START_HERE.txt').write_text('Banjo in SM64CoopDX — Test 02\n\nExtract the WHOLE ZIP into a new folder. Put your original US Super Mario 64\n.z64 ROM beside sm64coopdx.exe, then run START_BANJO.bat.\n\nThis revision corrects the texture coordinate scale/addressing and adds audio\nformat conversion and backend/device fallback. If still silent, try\nSTART_BANJO_COMPAT_AUDIO.bat and send save/banjo-audio.log.\n\nThe normal launcher uses Windows default audio. The compatibility launcher\nrequests DirectSound. Neither changes your system audio settings.\n\nSee SM64_INTEGRATION.md for controls and implementation limits. Raw LibBanjo\nis provided as a separate download. This is an experimental local-player test.\nWindows playback still requires confirmation on the target PC.\n')
(out/'START_BANJO_COMPAT_AUDIO.bat').write_bytes(b'@echo off\r\ncd /d "%~dp0"\r\nset "SDL_AUDIODRIVER=directsound"\r\nif not exist "%~dp0save" mkdir "%~dp0save"\r\nstart "" "%~dp0sm64coopdx.exe" --skip-intro --skip-update-check --no-discord --savepath "%~dp0save" --server 0\r\n')
# Only source/test metadata, never ROMs, saved configuration or QA screenshots.
new=['src/game/banjo_adapter.c','src/game/banjo_adapter.h','src/game/banjo_audio.c','src/game/banjo_egg.c','src/game/banjo_egg_assets.h','SM64_INTEGRATION.md']
new += [str(p.relative_to(r)) for p in (r/'lib/banjo').glob('*.h')]
new += [str(p.relative_to(r)) for p in (r/'integration-tests').iterdir() if p.suffix in ['.py','.c','.md','.json'] and p.name!='smoke-results.json']
subprocess.run(['git','add','-N','--']+new,cwd=r,check=True)
patch=subprocess.check_output(['git','diff','--binary','HEAD'],cwd=r)
source=out/'Source_Changes';source.mkdir()
(source/'sm64coopdx-banjo.patch').write_bytes(patch)
for name in subprocess.check_output(['git','diff','--name-only','HEAD'],cwd=r,text=True).splitlines():
 p=r/name
 if not p.is_file():continue
 t=source/name;t.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(p,t)
shutil.copy2(r/'lib/banjo/libbanjo_states.a',source/'lib/banjo/libbanjo_states.a')
shutil.copytree(root/'release-raw/source',out/'Native_Runtime_Source',ignore=shutil.ignore_patterns('__pycache__','*.pyc','*.png'))
validation=out/'Validation';shutil.copy2(r/'integration-tests/smoke-results.json',validation/'smoke-results.json')
shutil.copy2(r/'integration-tests/REVISION_02.md',validation/'REVISION_02.md')
shutil.copy2(root/'libbanjo/research/windows-raw-imports.json',validation/'windows-raw-imports.json')
shutil.copy2(Path('/tmp/banjo-audio-backend-test.log'),validation/'audio-backend-test.txt')
manifest={'target_source_commit':'8cd6e5977d9f920d51ca71f2c61801d019ed79c6','runtime_version':'0.7','linux_game_smoke':'passed; see smoke-results.json','windows_execution':'0.6 confirmed playable by user; 0.7 cross-built, target playback/render retest pending','sha256':{name:hashlib.sha256((out/name).read_bytes()).hexdigest() for name in ['sm64coopdx.exe','libbanjo_states.dll','Source_Changes/sm64coopdx-banjo.patch']}}
(validation/'build-manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
obj=root/'toolchain/linuxdeps/sysroot/usr/bin/x86_64-w64-mingw32-objdump'
s=subprocess.check_output([str(obj),'-p',str(exe)],text=True)
imports=[line.split('DLL Name:',1)[1].strip() for line in s.splitlines() if 'DLL Name:' in line]
assert all(x.lower() not in ['libstdc++-6.dll','libgcc_s_seh-1.dll','sdl2.dll','libwinpthread-1.dll'] for x in imports)
(validation/'windows-imports.json').write_text(json.dumps({'executable_imports':imports},indent=2)+'\n')
path=root/'Banjo_in_SM64CoopDX_Test_02.zip'
with zipfile.ZipFile(path,'w',zipfile.ZIP_DEFLATED,6) as z:
 for p in sorted(out.rglob('*')):
  if p.is_file():z.write(p,p.relative_to(out))
with zipfile.ZipFile(path) as z:
 assert z.testzip() is None
 assert not any(n.lower().endswith(('.z64','.v64','.n64')) for n in z.namelist())
 assert not any('smoke-' in n and n.endswith('.png') for n in z.namelist())
print(path,path.stat().st_size,hashlib.sha256(path.read_bytes()).hexdigest())
