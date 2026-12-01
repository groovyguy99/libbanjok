from test_extended_states import l,get,step,begin,run,A,B,r
import json
traces={}
for form,idle,walk,jump,die in [(2,0x35,0x36,0x37,0x43),(3,0x48,0x49,0x4a,0x4e),(4,0x67,0x68,0x69,0x6d),(5,0x5e,0x5f,0x60,0x64),(6,0x85,0x86,0x87,0x8a)]:
 begin('form'+str(form));assert l.bk_state_transform(form);assert get(39)==form and get(9)==idle
 ids=[]
 for _ in range(30):ids.append(step(amount=1))
 assert walk in ids,(form,ids)
 assert step(A,amount=1)==jump,(form,get(9))
 run(90);assert get(9)==idle,(form,get(9))
 if form==6:
  step(A);run(3);step(A);assert get(9)==0x8c;run(30);assert get(1)>100;run(150);assert not get(17)
  l.bk_state_reset(0,0,0);l.bk_state_transform(form);run(5)
 if form==5:
  assert step(B)==0x6e;run(50);assert get(9)==idle
 l.bk_state_hurt(1);assert get(29)==7;run(100);assert get(9)==idle,(form,get(9))
 l.bk_state_hurt(8);assert get(9)==die,(form,get(9));run(100);assert not get(17)
 traces[str(form)]={'idle':idle,'walk':walk,'jump':jump,'death':die,'walk_jump_land_hurt_death':'passed'}
(r/'research/transformation-tests.json').write_text(json.dumps(traces,indent=2))
print('PASS: termite, pumpkin, walrus, crocodile, bee original walk/jump/land/hurt/death callbacks and croc bite')
