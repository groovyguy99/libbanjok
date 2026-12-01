from test_extended_states import l,get,step,begin,run,r
import ctypes as C,json
begin('air_deplete',y=-450);l.bk_state_water(1,C.c_float(0));l.bk_state_contact(0,1,-650);l.bk_state_request(0x2b)
air0=get(40);run(300,water=True,floor=-650);assert 2990<=get(40)<=3002,(air0,get(40))
left=get(40);l.bk_demo_correct(0,-100,0,0,0,0);l.bk_state_request(0x2d);run(10,water=True,floor=-650,clamp_surface=True);assert get(40)>left
run(30,water=True,floor=-650,clamp_surface=True);assert get(40)==3600
l.bk_demo_correct(0,-450,0,0,0,0);l.bk_state_request(0x2b)
for i in range(1805):step(water=True,floor=-650)
assert get(40)==0 and get(9)==0x54,(get(40),get(9))
assert get(17)==0
(r/'research/air-tests.json').write_text(json.dumps({'original_air_update':'passed','surface_recovery':'passed','original_drowning_state':'passed','full_air_count':3600,'host_tick_hz':30,'source_framerate_constant':60},indent=2))
print('PASS: original air depletion, surface recovery and drowning callbacks')
