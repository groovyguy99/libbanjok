from test_extended_states import l,get,step,begin,run,r,A
import ctypes as C,json
l.bk_state_carry.argtypes=[C.c_int]+[C.c_float]*3;l.bk_state_object.argtypes=[C.c_int];l.bk_state_object.restype=C.c_float
l.bk_state_interrupt.argtypes=[C.c_int,C.c_int]+[C.c_float]*3
begin('carry');assert l.bk_state_carry(42,0,0,1000)==1
assert get(9)==0x3a
run(30,amount=1);assert get(9)==0x3b and l.bk_state_object(3)>100
assert l.bk_state_throw()==1
release=[]
for _ in range(36):step();release.append(l.bk_state_object(4))
assert 0 in release[:5] and 1 in release[14:],release
assert get(9)==1
begin('carry_interrupt');assert l.bk_state_interrupt(7,1,0,0,0)==0
assert get(9)==0x3a
assert l.bk_state_interrupt(0x16,1,0,0,0)==2 and get(9)==0x5b
begin('damage_interrupt');assert l.bk_state_interrupt(0x20,1,0,0,-10)==2
assert get(29)==7 and get(9)==0xe
begin('walrus_sled');assert l.bk_state_transform(4);assert l.bk_state_interrupt(0x29,1,0,0,0)==2
assert get(9)==0x7d and l.bk_state_object(6)==1
run(30,amount=1);assert get(5)>500
step(A,amount=1);assert get(9)==0x7e
run(80);assert get(17)==0
begin('climb_interrupt',y=80);l.bk_state_contact(0,0,0);l.bk_state_pole(1,0,0,0,400,35)
assert l.bk_state_interrupt(0xc,1,0,0,0)==2 and get(9)==0x4f
run(20,amount=1);assert get(1)>80
(r/'research/interaction-tests.json').write_text(json.dumps({'carry_walk_throw_marker':'passed','original_carry_interrupt':'passed','original_damage_interrupt':'passed','original_walrus_sled_interrupt':'passed','original_climb_interrupt':'passed'},indent=2))
print('PASS: original interrupt dispatch, carry/walk/timed throw, damage, walrus sled/jump and climb contact')
