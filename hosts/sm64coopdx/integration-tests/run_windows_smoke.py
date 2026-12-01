from pathlib import Path
import subprocess,os,time,shutil
from PIL import ImageGrab
r=Path(__file__).resolve().parents[1];root=r.parent;deps=root/'toolchain/linuxdeps/sysroot';wine=root/'toolchain/wine/sysroot';save=r/'banjo-windows-test-save';save.mkdir(exist_ok=True);shutil.copy(r/'baserom.us.z64',save/'baserom.us.z64')
env=os.environ.copy();env.update(DISPLAY='localhost:104',LIBGL_ALWAYS_SOFTWARE='1',XDG_RUNTIME_DIR=str(r/'runtime-user'),LD_LIBRARY_PATH=str(deps/'usr/lib/x86_64-linux-gnu')+':'+str(wine/'usr/lib/x86_64-linux-gnu/wine/x86_64-unix'),XKB_CONFIG_ROOT=str(deps/'usr/share/X11/xkb'),WINELOADER=str(wine/'usr/lib/wine/wine64'),WINEPREFIX=str(root/'toolchain/banjo-wine-prefix'),WINESERVER=str(wine/'usr/lib/wine/wineserver64'),WINEDLLPATH=str(wine/'usr/lib/x86_64-linux-gnu/wine'),WINEDEBUG='-all',WINEDLLOVERRIDES='mscoree,mshtml=')
xlog=open('/tmp/banjo-windows-x.log','w');glog=open('/tmp/banjo-windows-game.log','w');x=subprocess.Popen([str(deps/'usr/bin/Xvfb'),':104','-screen','0','1280x720x24','-nolisten','unix','-listen','tcp','-ac'],env=env,stdout=xlog,stderr=xlog)
try:
 time.sleep(1)
 game=subprocess.Popen([str(wine/'usr/lib/wine/wine64'),str(r/'build-windows/us_pc/sm64coopdx.exe'),'--skip-intro','--skip-update-check','--no-discord','--windowed','--width','1280','--height','720','--savepath','Z:'+str(save).replace('/','\\'),'--server','0'],cwd=r,env=env,stdout=glog,stderr=glog)
 try:
  time.sleep(25);print('Windows process status',game.poll(),flush=True);ImageGrab.grab(xdisplay=env['DISPLAY']).save(r/'integration-tests/windows-initial.png')
 finally:
  game.terminate()
  try:game.wait(timeout=5)
  except subprocess.TimeoutExpired:game.kill()
finally:
 subprocess.run([str(wine/'usr/lib/wine/wineserver64'),'-k'],env=env,stdout=glog,stderr=glog,timeout=5)
 x.terminate();x.wait(timeout=5)
