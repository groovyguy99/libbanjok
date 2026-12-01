/* Minimal C host for the extracted original-state runtime.
   Demonstrates the API, not a complete game's collision implementation.
   Linux: cc -Iinclude examples/flat_host.c -Lbuild -lbanjo_states -Wl,-rpath,'$ORIGIN' -o build/flat_host
   Windows: define LIBBANJO_IMPORT and link the generated import library. */
#include "libbanjo_states.h"
#include <stdio.h>
int main(void) {
    float position[3]={0},velocity[3]={0};
    int grounded=1;
    bk_state_reset(0,0,0);
    for(int frame=0;frame<240;frame++) {
        int buttons=(frame>=30 && frame<42)?(1<<8):0;
        float stick=frame<100?1.0f:0.0f;
        bk_state_events_clear();
        bk_state_input(stick,0,buttons);
        bk_state_contact(grounded,0,0);
        bk_state_tick();
        if(bk_state_get(17)!=0) {
            fprintf(stderr,"Unsupported original state: %g\n",bk_state_get(17));
            return 1;
        }
        for(int i=0;i<3;i++) {position[i]=bk_state_get(i);velocity[i]=bk_state_get(i+3);}
        /* Flat foreign floor: correct desired motion, return it to the runtime. */
        grounded=position[1]<=0;
        if(grounded){position[1]=0;velocity[1]=0;}
        bk_demo_correct(position[0],position[1],position[2],velocity[0],velocity[1],velocity[2]);
        if(frame%30==0)printf("frame=%d move=0x%02X clip=0x%03X y=%.2f z=%.2f\n",frame,(int)bk_state_get(9),(int)bk_state_get(10),position[1],position[2]);
    }
    if((int)bk_state_get(9)!=1 || position[1]!=0) return 2;
    puts("PASS: independent C host ran original walk, jump, landing and idle callbacks.");
    return 0;
}
