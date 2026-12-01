#include "libbanjo_probe.h"
#include <assert.h>
#include <math.h>
#include <stdio.h>
static void closef(float a,float b) { assert(fabsf(a-b)<0.01f); }
int main(void) {
    bk_probe_state s;
    float zero[3]={0,0,0}, v[3]={0,710,0};
    bk_probe_reset(zero);
    bk_probe_set_motion(v,-1350,-4000);
    bk_probe_tick(&s);
    closef(s.velocity[1],665); closef(s.position[1],665.0f/30.0f);
    for(int i=0;i<300;i++) bk_probe_tick(&s);
    closef(s.velocity[1],-4000);
    bk_probe_reset(zero); bk_probe_set_motion(zero,0,-4000);
    bk_probe_start_invulnerability();
    for(int i=0;i<17;i++) { bk_probe_tick(&s); assert(s.invulnerable); }
    /* Float subtraction may expire at tick 18 or 19. */
    bk_probe_tick(&s); bk_probe_tick(&s); assert(!s.invulnerable);
    bk_probe_reset(zero);
    /* Strict original threshold: 1000 produces no damage; 1001 produces 1. */
    float fall[3]={0,-30000,0};
    bk_probe_set_motion(fall,0,-40000); bk_probe_tick(&s);
    assert(s.fall_damage==0);
    float one[3]={0,-30,0}; bk_probe_set_motion(one,0,-40000); bk_probe_tick(&s);
    assert(s.fall_damage==1 && s.fall_reaction==1);
    bk_probe_set_environment(0,1,0); bk_probe_tick(&s); assert(s.fall_damage==0);
    bk_probe_set_environment(0,0,0); bk_probe_set_motion(fall,0,-40000);
    bk_probe_tick(&s); bk_probe_tick(&s); assert(s.fall_damage>0);
    bk_probe_set_environment(0,0,1); bk_probe_tick(&s); assert(s.fall_damage==0);
    bk_probe_set_environment(0,0,0);
    for(int i=0;i<10;i++) bk_probe_tick(&s);
    assert(s.fall_damage==8 && s.fall_reaction==2);
    bk_probe_set_environment(1,0,0); bk_probe_tick(&s); assert(s.fall_damage==0);
    bk_probe_reset(zero); bk_probe_tick(&s);
    assert(s.fall_damage==0 && !s.invulnerable); closef(s.velocity[1],-90);
    bk_demo_reset(0,0,0);
    bk_demo_motion(0,710,0,-1350,-4000);
    bk_demo_drive(0,500,.29f);
    bk_demo_tick(1);
    closef(bk_demo_get(1),665.0f/30.0f);
    closef(bk_demo_get(5),145.00015f);
    closef(bk_demo_get(2),145.00015f/30.0f);
    puts("PASS: original gravity kernel, terminal speed, invulnerability expiry, fall thresholds, water/flight/ground resets, reset isolation");
}
