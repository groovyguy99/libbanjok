from test_extended_states import l,get,begin,run,step,r,A
import ctypes as C,json
l.bk_state_surface.argtypes=[C.c_int,C.c_float,C.c_float,C.c_float,C.c_int,C.c_int]
l.bk_state_event_get.argtypes=[C.c_int,C.c_int];l.bk_state_event_get.restype=C.c_float
begin('slope');l.bk_state_surface(2,0,.70710678,.70710678,0x10,0)
ids=[]
for _ in range(75):ids.append(step(amount=1))
assert 0x32 in ids,(set(ids),get(30))
assert abs(get(30))>1 or abs(get(31))>1
l.bk_state_surface(2,0,1,0,0,0);run(60);assert get(9)==1
begin('danger');l.bk_state_surface(2,0,1,0,0,1);run(2,amount=1);assert get(9)==0x7a
begin('friction');l.bk_state_surface(4,0,1,0,0,0);step(amount=1);v1=get(5);run(4,amount=1);ice=get(5)
begin('friction');l.bk_state_surface(2,0,1,0,0,0);step(amount=1);run(4,amount=1);normal=get(5);assert normal>ice,(normal,ice)
begin('jump_audio');l.bk_state_events_clear();step(A)
events=[[l.bk_state_event_get(i,j) for j in range(6)] for i in range(int(get(21)))]
sounds=[e for e in events if e[0]==1 and e[1] in [0x54,0x55,0x56]]
assert sounds and sounds[0][3]==25000 and .9<sounds[0][2]<1.1,events
# Footstep timing now routes original surface sound selection.
begin('footsteps');played=[]
for _ in range(60):
 step(amount=1)
 played += [int(l.bk_state_event_get(i,1)) for i in range(int(get(21))) if l.bk_state_event_get(i,0)==1 and l.bk_state_event_get(i,5)==0]
assert 7 in played,played
(r/'research/surfaces-audio-tests.json').write_text(json.dumps({'original_slope_slide':'passed','slope_alignment':'passed','dangerous_ground':'passed','contact_type_drag':'passed','jump_audio_event_parameters':sounds,'original_footstep_event_ids':played},indent=2))
print('PASS: original slope/slide/alignment, dangerous ground, contact drag, jump sound parameters and footsteps')
