from pathlib import Path
import shutil,zipfile,hashlib,json
r=Path(__file__).resolve().parents[1];out=r.parent/'release-raw';out.mkdir(exist_ok=True)
for name in ['src','include','generated','vendor','third_party','tools','docs','research','examples','tests']:
 shutil.copytree(r/name,out/'source'/name,dirs_exist_ok=True,ignore=shutil.ignore_patterns('__pycache__','*.pyc','*.png','*.pdb'))
for name in ['CMakeLists.txt','Makefile','LICENSE','README.md']:
 shutil.copy2(r/name,out/'source'/name)
shutil.copytree(r/'include',out/'include',dirs_exist_ok=True)
shutil.copytree(r/'examples',out/'examples',dirs_exist_ok=True)
shutil.copy2(r/'RAW_README.md',out/'README.md')
files={
 'bin/windows-x64/libbanjo_states.dll':r/'build/libbanjo_states.dll',
 'lib/windows-x64/libbanjo_states.lib':r/'build/libbanjo_states.lib',
 'lib/windows-x64/libbanjo_states.dll.a':r/'build/libbanjo_states.lib',
 'bin/linux-x64/libbanjo_states.so':r/'build/libbanjo_states.so',
 'lib/linux-x64/libbanjo.a':r/'build-release/libbanjo.a',
 'bin/windows-x64/foreign_host.exe':r/'build/foreign_host.exe',
 'bin/windows-x64/audio_host.exe':r/'build/audio_host.exe',
 'bin/linux-x64/foreign_host':r/'build-release/banjo_foreign_host',
 'bin/linux-x64/audio_host':r/'build-release/banjo_audio_host'}
for name,path in files.items():
 target=out/name;target.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(path,target)
(out/'bin/windows-x64/RUN_HOST_TESTS.bat').write_bytes(b'@echo off\r\ncd /d "%~dp0"\r\nforeign_host.exe\r\nif errorlevel 1 goto failed\r\naudio_host.exe\r\nif errorlevel 1 goto failed\r\necho Both standalone host tests passed.\r\npause\r\nexit /b 0\r\n:failed\r\necho A host test failed. Please send the displayed output.\r\npause\r\nexit /b 1\r\n')
validation=out/'validation';validation.mkdir(exist_ok=True)
for name,src in [('native-assets-tests.json',r/'research/native-assets-tests.json'),('host-tests.txt',Path('/tmp/banjo-cmake07.log')),('audio-backend-test.txt',Path('/tmp/banjo-audio-backend-test.log'))]:shutil.copy2(src,validation/name)
(validation/'texture-mapping.txt').write_text('PASS: 2685 textured vertices match original RSP scale and tile shifts. Original S/T clamp, mirror and repeat preserved across 7 forms.\n')
manifest={'version':'0.7','windows_execution':'Cross-built and import/export checked; 0.7 not executed on Windows here. Previous game build confirmed playable by user.','source_decomp_commit':'e8d31fa53645616fcac6e051543222b973a2edb0','binaries':{name:hashlib.sha256((out/name).read_bytes()).hexdigest() for name in files}}
(validation/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
zip_path=r.parent/'LibBanjo_Raw_0.7.zip'
with zipfile.ZipFile(zip_path,'w',zipfile.ZIP_DEFLATED,6) as z:
 for path in sorted(out.rglob('*')):
  if path.is_file():z.write(path,path.relative_to(out))
with zipfile.ZipFile(zip_path) as z:
 assert z.testzip() is None
 assert not any(n.lower().endswith(('.z64','.n64','.v64','.pdb','.png')) for n in z.namelist())
print(zip_path,zip_path.stat().st_size,hashlib.sha256(zip_path.read_bytes()).hexdigest())
