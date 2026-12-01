from pathlib import Path
import subprocess,os,time
from PIL import ImageGrab
import ctypes as C,json,csv,math
r=Path(__file__).resolve().parents[1];root=r.parent;deps=root/'toolchain/linuxdeps/sysroot'
env=os.environ.copy();env.update(DISPLAY='localhost:103',SDL_AUDIODRIVER='dummy',LIBGL_ALWAYS_SOFTWARE='1',XDG_RUNTIME_DIR=str(r/'runtime-user'),LD_LIBRARY_PATH=str(deps/'usr/lib/x86_64-linux-gnu'),XKB_CONFIG_ROOT=str(deps/'usr/share/X11/xkb'),BANJO_TRACE_PATH=str(r/'integration-tests/runtime-trace.csv'))
(r/'integration-tests/runtime-trace.csv').unlink(missing_ok=True)
xlog=open('/tmp/banjo-smoke-x.log','w');glog=open('/tmp/banjo-smoke-game.log','w')
x=subprocess.Popen([str(deps/'usr/bin/Xvfb'),':103','-screen','0','640x360x24','-nolisten','unix','-listen','tcp','-ac'],env=env,stdout=xlog,stderr=xlog)
try:
 time.sleep(1)
 game=subprocess.Popen([str(r/'build/us_pc/sm64coopdx'),'--skip-intro','--skip-update-check','--no-discord','--windowed','--width','640','--height','360','--savepath',str(r/'banjo-test-save'),'--server','0'],cwd=r,env=env,stdout=glog,stderr=glog)
 try:
  time.sleep(12)
  print('game status',game.poll(),flush=True)
  ImageGrab.grab(xdisplay=env['DISPLAY']).save(r/'integration-tests/smoke-initial.png')
  print('screenshot saved',flush=True)
  x11=C.CDLL('libX11.so.6');xt=C.CDLL(str(deps/'usr/lib/x86_64-linux-gnu/libXtst.so.6'))
  x11.XOpenDisplay.argtypes=[C.c_char_p];x11.XOpenDisplay.restype=C.c_void_p;display=x11.XOpenDisplay(env['DISPLAY'].encode());assert display
  # No window manager runs in Xvfb; explicitly focus the game for XTest and
  # SDL focus-loss audio policy, just as a real desktop would.
  x11.XDefaultRootWindow.argtypes=[C.c_void_p];x11.XDefaultRootWindow.restype=C.c_ulong
  x11.XQueryTree.argtypes=[C.c_void_p,C.c_ulong,C.POINTER(C.c_ulong),C.POINTER(C.c_ulong),C.POINTER(C.POINTER(C.c_ulong)),C.POINTER(C.c_uint)]
  x11.XFetchName.argtypes=[C.c_void_p,C.c_ulong,C.POINTER(C.c_char_p)]
  x11.XSetInputFocus.argtypes=[C.c_void_p,C.c_ulong,C.c_int,C.c_ulong]
  x11.XRaiseWindow.argtypes=[C.c_void_p,C.c_ulong]
  root_window=x11.XDefaultRootWindow(display);parent=C.c_ulong();root_result=C.c_ulong();children=C.POINTER(C.c_ulong)();number=C.c_uint()
  assert x11.XQueryTree(display,root_window,C.byref(root_result),C.byref(parent),C.byref(children),C.byref(number))
  focused=False
  for i in range(number.value):
   name=C.c_char_p()
   if x11.XFetchName(display,children[i],C.byref(name)) and name.value and (b'SM64' in name.value.upper() or b'COOP' in name.value.upper() or b'MARIO' in name.value.upper()):
    print('Focusing',name.value.decode(errors='replace'),flush=True);x11.XRaiseWindow(display,children[i]);x11.XSetInputFocus(display,children[i],2,0);focused=True;break
  assert focused,'Game X11 window not found'
  x11.XFlush.argtypes=[C.c_void_p];x11.XFlush(display);time.sleep(1)
  x11.XStringToKeysym.argtypes=[C.c_char_p];x11.XStringToKeysym.restype=C.c_ulong;x11.XKeysymToKeycode.argtypes=[C.c_void_p,C.c_ulong];x11.XKeysymToKeycode.restype=C.c_uint
  xt.XTestFakeKeyEvent.argtypes=[C.c_void_p,C.c_uint,C.c_int,C.c_ulong];x11.XFlush.argtypes=[C.c_void_p]
  def key(name,down):xt.XTestFakeKeyEvent(display,x11.XKeysymToKeycode(display,x11.XStringToKeysym(name.encode())),down,0);x11.XFlush(display)
  key('Delete',1);time.sleep(.8);key('Delete',0);time.sleep(.8)
  ImageGrab.grab(xdisplay=env['DISPLAY']).save(r/'integration-tests/smoke-mario.png')
  key('Delete',1);time.sleep(.8);key('Delete',0);time.sleep(.8)
  # Fixed-step simulation can run slower than wall time under software GL.
  # Hold each input for simulation ticks, and wait for landing between moves.
  trace_path=r/'integration-tests/runtime-trace.csv'
  def advance(seconds):
   needed=max(3,math.ceil(seconds*30));seen=0
   last=len(trace_path.read_text().splitlines())
   deadline=time.monotonic()+max(45,seconds*30)
   while seen<needed:
    now=len(trace_path.read_text().splitlines())
    seen+=max(0,now-last);last=now
    assert game.poll() is None,'Game exited during input test'
    assert time.monotonic()<deadline,'Simulation did not advance'
    time.sleep(.03)
  def wait_ground():
   deadline=time.monotonic()+30
   while True:
    rows=list(csv.reader(trace_path.open()))
    if rows and rows[-1][7]=='1':break
    assert time.monotonic()<deadline,'No landing recorded'
    time.sleep(.03)
   advance(.25)
  key('s',1);advance(.3);key('s',0);advance(.1)
  ImageGrab.grab(xdisplay=env['DISPLAY']).save(r/'integration-tests/smoke-front.png')
  key('l',1);advance(.2);key('l',0);advance(.15)
  ImageGrab.grab(xdisplay=env['DISPLAY']).save(r/'integration-tests/smoke-jump.png')
  advance(1.3);wait_ground()
  key('comma',1);advance(.2);key('comma',0);advance(.8)
  key('k',1);advance(.2);key('l',1);advance(.65);key('l',0);key('k',0);advance(1.5);wait_ground()
  key('k',1);advance(.2);key('Up',1);advance(.35);key('Up',0);advance(.15)
  ImageGrab.grab(xdisplay=env['DISPLAY']).save(r/'integration-tests/smoke-egg.png')
  key('k',0);advance(.5)
  key('k',1);advance(.1);key('Left',1);advance(.2);key('Left',0);advance(.6);key('k',0);advance(.7)
  key('k',1);advance(.1);key('Right',1);advance(.2);key('Right',0);advance(.8);key('k',0);advance(.7)
  key('Next',1);advance(.12);key('Next',0);advance(.4)
  ImageGrab.grab(xdisplay=env['DISPLAY']).save(r/'integration-tests/smoke-termite.png')
  for _ in range(5):key('Next',1);advance(.08);key('Next',0);advance(.12)
  key('Shift_L',1);key('comma',1);advance(.12);key('comma',0);key('Shift_L',0);advance(1.2)
  ImageGrab.grab(xdisplay=env['DISPLAY']).save(r/'integration-tests/smoke-flight.png')
  key('k',1);advance(.2);key('k',0);advance(2)
  key('w',1);advance(.6);key('w',0);advance(.3)
  ImageGrab.grab(xdisplay=env['DISPLAY']).save(r/'integration-tests/smoke-walk.png')
  rows=[[float(v) for v in row] for row in csv.reader((r/'integration-tests/runtime-trace.csv').open())]
  assert rows and all(all(math.isfinite(v) for v in row) for row in rows)
  result={'runtime_version':'0.7','frames':len(rows),'states':sorted({int(row[0]) for row in rows}),'input_masks':sorted({int(row[8]) for row in rows}),'distance_x':max(row[1] for row in rows)-min(row[1] for row in rows),'distance_z':max(row[3] for row in rows)-min(row[3] for row in rows),'native_audio_samples':max(row[11] for row in rows),'native_audio_energy':max(row[12] for row in rows),'egg_projectiles_spawned':max(row[14] for row in rows),'forms':sorted({int(row[15]) for row in rows}),'maximum_ground_contact_error':max(abs(row[2]-row[9]) for row in rows if row[7])}
  (r/'integration-tests/smoke-results.json').write_text(json.dumps(result,indent=2));print(result,flush=True)
  assert 5 in result['states'] and 18 in result['states'] and result['native_audio_energy']>0 and result['egg_projectiles_spawned']>0 and 2 in result['forms'] and 0x23 in result['states'] and 0x24 in result['states'] and result['maximum_ground_contact_error']<.1,result

 finally:game.terminate();game.wait(timeout=10)
finally:x.terminate();x.wait(timeout=10)
