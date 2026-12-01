"""Host boundary scenarios: exercise actual original callbacks and integrators."""
from pathlib import Path
import ctypes as C,json,math
r=Path(__file__).resolve().parents[1];l=C.CDLL(str(r/'build/libbanjo_states.so'))
for name,args in {'bk_state_reset':[C.c_float]*3,'bk_state_input':[C.c_float,C.c_float,C.c_int],'bk_state_contact':[C.c_int,C.c_int,C.c_float],'bk_demo_correct':[C.c_float]*6,'bk_state_water':[C.c_int,C.c_float],'bk_state_wall':[C.c_int]+[C.c_float]*3+[C.c_int],'bk_state_camera':[C.c_float]*2,'bk_state_pole':[C.c_int]+[C.c_float]*5}.items():getattr(l,name).argtypes=args
l.bk_state_get.argtypes=[C.c_int];l.bk_state_get.restype=C.c_float
A=1<<8;B=1<<9
get=lambda i:float(l.bk_state_get(i))
trace={};current=[]
def step(mask=0,amount=0,yaw=0,water=False,floor=0,clamp_surface=False):
 l.bk_state_events_clear();l.bk_state_input(amount,yaw,mask);l.bk_state_contact(get(1)<=floor+.01,water,floor);l.bk_state_tick()
 assert get(17)==0,('error',get(17),get(9))
 p=[get(i) for i in range(3)];v=[get(i) for i in range(3,6)]
 assert all(math.isfinite(x) for x in p+v)
 if p[1]<floor:p[1]=floor;v[1]=0
 if clamp_surface and not get(35) and p[1]>-100:p[1]=-100;v[1]=0
 l.bk_demo_correct(*(p+v));current.append({'state':int(get(9)),'y':round(p[1],2),'vy':round(v[1],2),'health':get(29),'red':get(33)})
 return int(get(9))
def begin(name,x=0,y=0,z=0):
 global current
 current=[];trace[name]=current;l.bk_state_reset(x,y,z)
def run(n,**kw):
 for _ in range(n):step(**kw)
begin('water_entry',y=200);l.bk_state_water(1,C.c_float(0))
# A falling character automatically enters original water landing state.
for _ in range(100):step(water=get(1)<0,floor=-700)
assert any(x['state']==0x4c for x in current)
assert int(get(9))==0x2d
begin('dive_strokes_surface',y=-100);l.bk_state_water(1,C.c_float(0));assert l.bk_state_request(0x2d)
run(4,water=True,floor=-700,clamp_surface=True)
assert step(B,water=True,floor=-700)==0x30
run(65,water=True,floor=-700)
assert int(get(9))==0x2b,(get(9),get(1))
assert step(A,water=True,floor=-700)==0x39
z=get(2);run(20,mask=A,water=True,floor=-700);assert abs(get(2)-z)>30
run(40,water=True,floor=-700)
step(B,water=True,floor=-700);run(50,mask=B,water=True,floor=-700)
assert any(x['state']==0x2c for x in current)
l.bk_demo_correct(0,-90,0,0,0,0);run(10,water=True,floor=-700,clamp_surface=True);assert int(get(9))==0x2d
# surface jump: no water correction while ascending after original jump.
assert step(A,water=True,floor=-700)==5
begin('flight_liftoff_flap_bomb',y=0);assert l.bk_state_request(0x23)
run(65,mask=A);assert int(get(9))==0x24,(get(9),get(1))
run(5);feathers=get(33);step(A);run(8);assert get(33)==feathers-1
assert max(x['y'] for x in current)>600
l.bk_state_camera(0,0);run(35);step(B);assert int(get(9))==0x2a
bomb=[]
for _ in range(32):step();bomb.append((get(34),get(5)))
assert any(a and abs(v)>4000 for a,v in bomb),bomb
run(50);assert any(x['state']==0x57 for x in current)
begin('bomb_ground_crash',y=350);l.bk_state_camera(60,0);l.bk_state_request(0x24);run(35);step(B);run(150)
assert any(x['state']==0x58 for x in current),set(x['state'] for x in current)
assert get(29)==7
begin('climb_move_exit');l.bk_state_pole(1,0,0,0,450,35);l.bk_demo_correct(0,80,-35,0,0,0);l.bk_state_request(0x4f)
run(80,amount=1)
assert any(x['state']==0x50 for x in current)
assert any(x['state']==0x51 for x in current)
run(70);assert get(9)==1
begin('shock_spring');l.bk_state_request(0x21);run(100,mask=A)
assert any(x['state']==0x22 for x in current)
assert max(x['y'] for x in current)>450
run(100);assert get(9)==1
begin('hurt_recoil');l.bk_state_hurt(1);assert get(9)==0xe and get(29)==7
l.bk_state_hurt(1);assert get(29)==7
run(80);assert get(9)==1 and get(29)==7
begin('reset_determinism');l.bk_state_water(1,C.c_float(10));l.bk_state_request(0x24);run(3);l.bk_state_reset(0,0,0);run(20);assert get(9)==1 and get(29)==8 and get(33)==50
(r/'research/extended-state-tests.json').write_text(json.dumps(trace,indent=2))
print('PASS: water landing, dive/A/B/surface/jump, flight takeoff/flap/bomb/end/crash, climb/exit, Shock Spring, original hurt/recoil, reset')
