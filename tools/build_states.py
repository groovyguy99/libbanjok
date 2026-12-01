from pathlib import Path
import subprocess,sys
r=Path(__file__).resolve().parents[1]
subprocess.run([sys.executable,str(r/'tools/prepare.py')],check=True)
subprocess.run([sys.executable,str(r/'tools/prepare_support.py')],check=True)
sources=['src/bridge.c','src/state_adapters.c','src/audio_host.c','src/host_step.c','src/mesh.c','generated/native_mesh_assets.c','generated/native_audio_assets.c','generated/gravity.c','generated/iFrame.c','generated/falldamage.c','generated/statetimer.c']+[str(p.relative_to(r)) for p in sorted((r/'generated/states').glob('*.c'))]
base=['-include','generated/namespace.h','-DBK_STATE_RUNTIME','-std=c11','-O2','-g0','-Isrc','-Iinclude','-Igenerated/states','-idirafter','vendor/include']
subprocess.run(['cc']+base+['-fPIC','-shared']+sources+['-lm','-Wl,--no-undefined','-o','build/libbanjo_states.so'],cwd=r,check=True)
if len(sys.argv)>1:
 zig=str(Path(sys.argv[1]).resolve());exports=['bk_state_item','bk_state_script','bk_state_focus','bk_demo_correct','bk_demo_get','bk_probe_start_invulnerability','bk_state_reset','bk_state_input','bk_state_contact','bk_state_tick','bk_state_get','bk_state_event_get','bk_state_events_clear','bk_state_hurt','bk_state_water','bk_state_wall','bk_state_camera','bk_state_pole','bk_state_request','bk_state_pickup','bk_raw_axes','bk_state_transform','bk_audio_source_finished','bk_state_surface','bk_state_interrupt','bk_state_carry','bk_state_throw','bk_state_object','bk_host_tick','bk_mesh_build','bk_mesh_vertex_data','bk_mesh_draw_count','bk_mesh_draw_get','bk_mesh_texture_count','bk_mesh_texture_get','bk_mesh_texture_data','bk_mesh_set_selector','bk_audio_sound_count','bk_audio_sound_id','bk_audio_sound_get','bk_audio_sound_pcm']
 subprocess.run([zig,'cc']+base+['-target','wasm32-freestanding','-nostdlib','-Isrc/wasm_headers']+sources+['src/wasm_math.c','-Wl,--no-entry','-Wl,--strip-all','-Wl,--export-memory']+['-Wl,--export='+n for n in exports]+['-o','build/libbanjo_states.wasm'],cwd=r,check=True)
 subprocess.run([zig,'cc']+base+['-target','x86_64-windows-gnu','-shared']+sources+['-Wl,--out-implib=build/libbanjo_states.lib','-o','build/libbanjo_states.dll'],cwd=r,check=True)
print('Built original-state runtime')
