from test_extended_states import l,get,begin,step,r
import ctypes as C,json,math
l.bk_state_script.argtypes=[C.c_int,C.c_int,C.c_float,C.c_float,C.c_float,C.c_float]
l.bk_mesh_build.argtypes=[C.c_int,C.c_float]
results=[]
for action in [0,1,2,3,4]:
 begin('script')
 assert l.bk_state_script(action,2,100,0,200,1)
 seen=set();forms=set();visible=set()
 for i in range(360):
  step()
  seen.add(int(get(9)));forms.add(int(get(39)));visible.add(int(get(46)))
  n=l.bk_mesh_build(0,0)
  assert n>=0,(action,i,n,get(10))
  for k in range(50):assert math.isfinite(get(k)),(action,i,k)
  if action==1 and i==80:l.bk_state_input(0,0,1)
 results.append({'action':action,'states':sorted(seen),'forms':sorted(forms),'visibility':sorted(visible)})
 if action==0:assert abs(get(0)-100)<.01 and abs(get(2)-200)<.01,(get(0),get(2))
 if action==2:assert 2 in forms
(r/'research/scripted-state-tests.json').write_text(json.dumps(results,indent=2))
print('PASS: original scripted go-to, look, Mumbo transformation, vanish and entrance execute 360 ticks each; native mesh remains valid')
