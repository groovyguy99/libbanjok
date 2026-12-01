from pathlib import Path
import ctypes as C,json
r=Path(__file__).resolve().parents[1]
l=C.CDLL(str(r/'build/libbanjo_states.so'))
l.bk_state_reset.argtypes=[C.c_float]*3;l.bk_state_input.argtypes=[C.c_float,C.c_float,C.c_int];l.bk_state_get.argtypes=[C.c_int];l.bk_state_get.restype=C.c_float;l.bk_state_contact.argtypes=[C.c_int,C.c_int,C.c_float];l.bk_demo_correct.argtypes=[C.c_float]*6
A=1<<8;B=1<<9;Z=1<<1;UP=1<<12
trace=[]
def step(amount=0,yaw=0,buttons=0):
 l.bk_state_input(amount,yaw,buttons);l.bk_state_contact(int(l.bk_state_get(1)<=0),0,0);l.bk_state_tick()
 p=[l.bk_state_get(i) for i in range(3)];v=[l.bk_state_get(i) for i in range(3,6)]
 if p[1]<0:p[1]=0;v[1]=0
 l.bk_demo_correct(*(p+v))
 s=int(l.bk_state_get(9));err=int(l.bk_state_get(17));assert not err,('unsupported',err,s)
 trace.append([s,int(l.bk_state_get(10)),round(l.bk_state_get(11),4),round(p[1],2)])
 return s
l.bk_state_reset(0,0,0)
for _ in range(5):assert step()==1
assert step(1)==4
for _ in range(30):step(1)
assert l.bk_state_get(5)>490
for _ in range(60):step()
assert l.bk_state_get(9)==1
step(buttons=A)
for _ in range(60):step()
assert l.bk_state_get(9)==1
l.bk_state_reset(0,0,0);step(buttons=Z);step(buttons=Z|A)
assert l.bk_state_get(9)==18
ys=[]
for _ in range(20):step(buttons=Z|A);ys.append(l.bk_state_get(1))
assert ys[0]==0 and max(ys)>0,ys
l.bk_state_reset(0,0,0);step(buttons=B)
hits=[]
for _ in range(50):step();hits.append(l.bk_state_get(18))
assert 0 in hits and 1 in hits
assert l.bk_state_get(9)==1
l.bk_state_reset(0,0,0);step(buttons=Z);step(buttons=Z|UP)
assert l.bk_state_get(20)==100
for _ in range(12):step(buttons=Z)
assert l.bk_state_get(20)==100
for _ in range(5):step(buttons=Z)
assert l.bk_state_get(20)==99
(r/'research/original-state-trace.json').write_text(json.dumps(trace))
print('PASS: original idle/walk/jump/landing, Flap Flip delayed launch, claw hit windows, egg marker consumption')
# Exercise the remaining ground/air ability families through actual callbacks.
def run(n,buttons=0,amount=0):
 for _ in range(n):step(amount,0,buttons)
l.bk_state_reset(0,0,0);step(buttons=Z);step(buttons=Z|(1<<10));run(40,Z,1)
assert int(l.bk_state_get(9))==0x16
step(1,0,Z|A);assert int(l.bk_state_get(9))==8
run(100,Z,0);assert int(l.bk_state_get(9))==0x15
step();run(30);assert int(l.bk_state_get(9))==1
l.bk_state_reset(0,0,0);step(buttons=A);run(2);step(buttons=A)
assert int(l.bk_state_get(9))==0x10
run(100);assert int(l.bk_state_get(9))==1
l.bk_state_reset(0,0,0);step(buttons=A);run(5);step(buttons=B)
assert int(l.bk_state_get(9))==0x11
run(100);assert int(l.bk_state_get(9))==1
l.bk_state_reset(0,0,0);step(buttons=Z);step(buttons=Z|B)
assert int(l.bk_state_get(9))==0x13
run(100);assert int(l.bk_state_get(9))==1
l.bk_state_reset(0,0,0);step(buttons=A);run(5);step(buttons=Z)
assert int(l.bk_state_get(9))==0xf
run(120);assert int(l.bk_state_get(9))==1
l.bk_state_reset(0,0,0);step(buttons=Z);step(buttons=Z|(1<<13));run(100,Z)
assert l.bk_state_get(28)==8
step();run(30);assert int(l.bk_state_get(9))==1
l.bk_state_reset(0,1400,0);run(150)
assert 0<l.bk_state_get(29)<8
assert int(l.bk_state_get(9))==1
l.bk_state_reset(0,10000,0);run(250)
assert l.bk_state_get(29)==0 and int(l.bk_state_get(9))==0x41
(r/'research/original-state-trace.json').write_text(json.dumps(trace))
print('PASS: original Talon Trot/jump/exit, flap, peck, barge, buster, Wonderwing depletion, fall tumble/splat/death')
