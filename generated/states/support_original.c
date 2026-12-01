#include "state_shim.h"
static u16 bk_acos_table[10001];u16 *D_80276CB8=bk_acos_table;
void bk_math_init(void){for(int i=0;i<10001;i++)bk_acos_table[i]=sinf(i*90.0/10000*3.14159265358979323846/180)*65535.f;}
void ml_sub_delta_time(f32 *x) {
    *x -= time_getDelta();
 
    if (*x < 0)
        *x = 0;
}
void func_802589E4(f32 dst[3], f32 yaw, f32 length)
{
    yaw *= BAD_DTOR;

    dst[0] = sinf(yaw) * length;
    dst[2] = cosf(yaw) * length;
}
f32 ml_acosf(f32 x)
{
    u16 lowerIdx = 0;
    u16 upperIdx = 10000;
    u16 idx      = 10000;

    f32 x_abs = ((x >= 0) ? x : -x);

    u16 target = x_abs * 65535.0;

    while ((upperIdx - lowerIdx >= 2) && (target != D_80276CB8[idx])){
        idx = (upperIdx + lowerIdx) / 2;

        if (target < D_80276CB8[idx]) 
            upperIdx = idx;
        else
            lowerIdx = idx;
    };

    return idx * 90.0 / 10000.0;
}
void ml_horizontal_and_vertical_angles(f32 x1, f32 y1, f32 z1, f32 x2, f32 y2, f32 z2, f32 *o1, f32 *o2)
{
    f32 dz;
    f32 dy; // unused
    f32 dx; //these 3 are probably a f32[3]^
    f32 ft2;
    f32 horz_dist;
    f32 dist; // unused

    dx = x2 - x1;
    dy = y2 - y1;
    dz = z2 - z1;
    ft2 = (dx * dx) + (dz * dz);

    horz_dist = sqrtf(ft2);

    if (horz_dist > 0.01)
    {
        *o2 = ml_acosf(dx / horz_dist);

        if (dz < 0)
            *o2 = 180 - *o2;

        if (dx < 0)
            *o2 = 360 - *o2;
    }
    else
    {
        *o2 = 0;
    }


    dist = sqrtf((dy * dy) + ft2);

    if (dist > 0.01)
    {
        *o1 = ml_acosf(dy / dist);

        if (horz_dist < 0)
            *o1 = 180 - *o1;

        if (dy < 0)
            *o1 = 360 - *o1;
    }
    else
    {
        *o1 = 0;
    }
}
int func_80258108(f32 vec[3], f32 *arg1, f32 *arg2)
{
    f32 horz_len;
    
    *arg1 = 0;
    *arg2 = 0;

    horz_len = sqrtf(_SQ2(vec[2], vec[0]));

    if (horz_len < 0.01)
        return 0;

    *arg1 = ml_acosf(vec[0] / horz_len);

    if (vec[2] < 0)
        *arg1 = 180 - *arg1;
    
    if (vec[0] < 0)
        *arg1 = 360 - *arg1;
    
    *arg2 = ml_acosf(horz_len);

    return 1;
}
void func_8025901C(f32 arg0, f32 arg1[3], f32 arg2[3], f32 arg3){
    f32 sp44;
    f32 sp40;
    f32 sp3C;
    f32 diff;
    int tmp;

    ml_vec3f_clear(arg2);
    tmp = func_80258108(arg1, &sp40, &sp44);
    sp44 *= arg3;
    if(tmp){
        diff = arg0 - sp40;
        if(diff < -180.0f)
            diff += 360.0f;
        
        if(180.0f <= diff)
            diff -= 360.0f;

        sp3C = (0.0f <= diff)?diff:-diff;
        arg2[0] = ml_map_f(sp3C, 0.0f, 180.0f, sp44, -sp44);
        if(sp3C < 90.0f){
            arg2[2] = ml_map_f(sp3C, 0.0f, 90.0f, 0.0f, sp44);
        }
        else{
            arg2[2] = ml_map_f(sp3C, 90.0f, 180.0f, sp44, 0.0f);
        }
        if(diff < 0.0f)
            arg2[2] = -arg2[2];
    }//L80259184
}







f32 yaw_deg; //yaw
f32 yawIdeal_deg; //yaw_ideal
s32 yawUpdateState; //yaw_update_type
f32 D_8037C69C; //yaw_update2_angular_velocity
f32 D_8037C6A0; //yaw_update3_angular_velocity_limit
f32 D_8037C6A4; //yaw_update3_angular_velocity_percentage


void __yaw_update_limitless(f32 arg0) {
    f32 dYaw_deg;
    f32 sp20;

    arg0 *= time_getDelta();
    dYaw_deg = yawIdeal_deg - yaw_deg;
    if (mlAbsF(dYaw_deg) > 180.0f) {
        dYaw_deg += (dYaw_deg < 0.0f) ? 360.0 : -360.0;
    }

    sp20 = (mlAbsF(dYaw_deg) > 180.0f) ? arg0 : ((dYaw_deg < 0.0f)? -arg0: arg0);
    
    if(mlAbsF(sp20) <= mlAbsF(dYaw_deg))
        yaw_deg += sp20;
    else
        yaw_deg = yawIdeal_deg;

    if (yaw_deg < 360.0) {
        if (yaw_deg < 0.0) {
            yaw_deg = (f32) (yaw_deg + 360.0);
        }
    } else {
        yaw_deg = (f32) (yaw_deg - 360.0);
    }
}

static void __yaw_update_limited(f32 limit_degPerSec, f32 step_percent){
        f32 dyaw_deg;
        f32 val_deg;
        f32 dt_s = time_getDelta();
        f32 max_deg;
        
        max_deg = limit_degPerSec*dt_s;
        dyaw_deg = yawIdeal_deg - yaw_deg;
        if(180.0f < mlAbsF(dyaw_deg)){
            dyaw_deg += (dyaw_deg < 0.0f)? 360.0: -360.0;
        }

        val_deg = dyaw_deg * step_percent * dt_s;
        val_deg = (val_deg < 0) ? ml_clamp_f(val_deg, -max_deg, -0.1f) : ml_clamp_f(val_deg, 0.1f, max_deg);

        yaw_deg =( mlAbsF(val_deg) <= mlAbsF(dyaw_deg)) ?  yaw_deg + val_deg : yawIdeal_deg;

        if(yaw_deg < 360.0){
            if(yaw_deg < 0.0)
                yaw_deg += 360.0;
        }
        else 
            yaw_deg -= 360.0;
}

void yaw_init(void){
    yaw_deg = 0.0f;
    yawIdeal_deg = 0.0f;
    yaw_setVelocityBounded(700.0f, 7.5f);
    yaw_setVelocityUnbounded(360.0f);
    yawUpdateState = 0;
    yaw_setUpdateState(YAW_STATE_1_DEFAULT);
}

void yaw_update(void){
    switch(yawUpdateState){
        case YAW_STATE_0_NONE:
            break;
        case YAW_STATE_1_DEFAULT:
            __yaw_update_limited(700.0f, 7.5f);
            break;
        case YAW_STATE_2_UNBOUNDED:
            __yaw_update_limitless(D_8037C69C);
            break;
        case YAW_STATE_3_BOUNDED:
            __yaw_update_limited(D_8037C6A0, D_8037C6A4);
            break;
    }
}

void yaw_setUpdateState(s32 arg0){
    yawUpdateState = arg0;
}

void yaw_setIdeal(f32 arg0){
    yawIdeal_deg = mlNormalizeAngle(arg0);
}

void yaw_set(f32 arg0){
    yaw_deg = mlNormalizeAngle(arg0);
}

void yaw_applyIdeal(void){
    yaw_deg = yawIdeal_deg;
}

s32 yaw_getUpdateState(void){
    return yawUpdateState;
}

f32 yaw_get(void){
    return yaw_deg;
}

f32 yaw_getIdeal(void){
    return yawIdeal_deg;
}

void yaw_setVelocityBounded(f32 arg0, f32 arg1){
    D_8037C6A0 = arg0;
    D_8037C6A4 = arg1;
}

void yaw_setVelocityUnbounded(f32 arg0){
    D_8037C69C = arg0;
}

void yaw_rotateTimed(f32 time_sec){
    f32 dyaw_deg = yawIdeal_deg - yaw_deg;
    if(180.0f < mlAbsF(dyaw_deg)){
        dyaw_deg += (dyaw_deg < 0.0f)? 360.0: -360.0;
    }

    D_8037C69C = mlAbsF(dyaw_deg/time_sec);
}






/* .bss */
static f32 pitch_degree;
static f32 idealPitch_degree;
static f32 pitchVelocityLimit_degreePerSec;
static f32 pitchVelocity_degreePerSec;

/* .code */
static void __pitch_update(f32 limit, f32 angVel){
    f32 diff;
    f32 val;
    f32 dt = time_getDelta();
    f32 max;
    
    max = limit*dt;
    diff = idealPitch_degree - pitch_degree;
    if(180.0f < mlAbsF(diff)){
        diff += (diff < 0.0f)? 360.0: -360.0;
    }

    val = diff * angVel * dt;
    val = (val < 0) ? ml_clamp_f(val, -max, -0.1f) : ml_clamp_f(val, 0.1f, max);

    pitch_degree =( mlAbsF(val) <= mlAbsF(diff)) ?  pitch_degree + val : idealPitch_degree;

    if(pitch_degree < 360.0){
        if(pitch_degree < 0.0)
            pitch_degree += 360.0;
    }
    else 
        pitch_degree -= 360.0;
}

void pitch_reset(void){
    pitch_degree = 0.0f;
    idealPitch_degree = 0.0f;
    pitch_setAngVel(500.0f, 0.8f);
}

void pitch_update(void){
    __pitch_update(pitchVelocityLimit_degreePerSec, pitchVelocity_degreePerSec);
}

void pitch_setIdeal(f32 ideal_pitch_deg){
    idealPitch_degree = mlNormalizeAngle(ideal_pitch_deg);
}

void pitch_set(f32 pitch_deg){
    pitch_degree = mlNormalizeAngle(pitch_deg);
}

void pitch_applyIdeal(void){
    pitch_degree = idealPitch_degree;
}

f32 pitch_get(void){
    return pitch_degree;
}

f32 pitch_getIdeal(void){
    return idealPitch_degree;
}

void pitch_setAngVel(f32 limit, f32 angVel){
    pitchVelocityLimit_degreePerSec = limit;
    pitchVelocity_degreePerSec = angVel;
}





f32 D_8037C680; //roll
f32 D_8037C684; //roll_ideal
f32 D_8037C688; //roll_angular_velocity_limit
f32 D_8037C68C; //roll_ideal

static void __roll_update(f32 limit, f32 step_percent){
        f32 diff;
        f32 val;
        f32 tick = time_getDelta();
        f32 max;
        
        max = limit*tick;
        diff = D_8037C684 - D_8037C680;
        if(180.0f < mlAbsF(diff)){
            diff += (diff < 0.0f)? 360.0: -360.0;
        }

        val = diff * step_percent * tick;
        val = (val < 0) ? ml_clamp_f(val, -max, -0.1f) : ml_clamp_f(val, 0.1f, max);

        D_8037C680 =( mlAbsF(val) <= mlAbsF(diff)) ?  D_8037C680 + val : D_8037C684;

        if(D_8037C680 < 360.0){
            if(D_8037C680 < 0.0)
                D_8037C680 += 360.0;
        }
        else 
            D_8037C680 -= 360.0;
}

void roll_reset(void){
    D_8037C680 = 0.0f;
    D_8037C684 = 0.0f;
    roll_setAngularVelocity(700.0f, 7.5f);
}

void roll_update(void){
    __roll_update(D_8037C688, D_8037C68C);
}

void roll_setIdeal(f32 arg0){
    D_8037C684 = mlNormalizeAngle(arg0);
}

void roll_set(f32 arg0){
    D_8037C680 = mlNormalizeAngle(arg0);
}

void roll_applyIdeal(void){
    D_8037C680 = D_8037C684;
}

f32 roll_get(void){
    return D_8037C680;
}

f32 roll_getIdeal(void){
    return D_8037C684;
}

void roll_setAngularVelocity(f32 limit, f32 rate){
    D_8037C688 = limit;
    D_8037C68C = rate;
}






/*.bss */
u8 BaFlags[0x1C];

/* code */
void baflag_clearAll(void){
    int i;
    for(i = 1; i < 0x1C; i++){
        baflag_clear(i);
    }
}

bool baflag_isTrue(enum misc_flag_e arg0){
    return BaFlags[arg0];
}

bool baflag_isFalse(enum misc_flag_e arg0){
    return !BaFlags[arg0];
}

void baflag_set(enum misc_flag_e arg0){
    BaFlags[arg0] = TRUE;
}

void baflag_clear(enum misc_flag_e arg0){
    BaFlags[arg0] = FALSE;
}

void baflag_toggle(enum misc_flag_e arg0){
    if(BaFlags[arg0]){
        BaFlags[arg0] = FALSE;
    }
    else {
        BaFlags[arg0] = TRUE;
    }
}





u32 bainput_enableMask;
f32 bainput_diveCooldown;

int bainput_should_beak_barge(void){
    return bakey_pressed(BUTTON_B) && can_beak_barge();
}

int bainput_should_beak_bust(void){
    return bakey_pressed(BUTTON_Z) && can_beak_bust();
}

int bainput_should_look_first_person_camera(void){
    return bakey_pressed(BUTTON_C_UP) && can_view_first_person();
}

int bainput_should_rotate_camera_left(void){
    return bakey_pressed(BUTTON_C_LEFT) && bainput_isEnabled(0);
}

int bainput_should_rotate_camera_right(void){
    return bakey_pressed(BUTTON_C_RIGHT) && bainput_isEnabled(1);
}

int bainput_should_zoom_out_camera(void){
    return bakey_pressed(BUTTON_C_DOWN) && bainput_isEnabled(5);
}

int bainput_should_poop_egg(void){
    return bakey_pressed(BUTTON_C_DOWN) && can_egg();
}

int bainput_should_shoot_egg(void){
    return bakey_pressed(BUTTON_C_UP) && can_egg();
}

int bainput_should_feathery_flap(void){
    return bakey_pressed(BUTTON_A) && can_feathery_flap();
}

int bainput_should_flap_flip(void){
    return bakey_pressed(BUTTON_A) && can_flap_flip();
}

int bainput_should_peck(void){
    return bakey_pressed(BUTTON_B) && can_peck();
}

int bainput_should_dive(void){
    return bakey_pressed(BUTTON_B) && (bainput_diveCooldown == 0.0f) && can_dive();
}

int bainput_isEnabled(s32 arg0){
    return bainput_enableMask  & (1 << arg0);
}

int bainput_should_trot(void){
    return bakey_pressed(BUTTON_C_LEFT) && can_trot();
}

int bainput_should_wonderwing(void){
    return bakey_pressed(BUTTON_C_RIGHT) && can_wonderwing();
}

void bainput_reset(void){
    bainput_enableMask = -1;
    bainput_diveCooldown = 0.0f;
}

void bainput_enable(s32 arg0, int arg1){
    if(arg1)
        bainput_enableMask |= (1 <<arg0);
    else
        bainput_enableMask &= ~(1 <<arg0);
}

void bainput_enable2(s32 arg0, s32 arg1, int arg2){
    bainput_enable(arg0, arg2);
    bainput_enable(arg1, arg2);
}

void bainput_setDiveCooldown(int arg0, f32 arg1){
    bainput_diveCooldown = arg1;
}

void bainput_update(void){
    if(bainput_diveCooldown != 0.0f){
       bainput_diveCooldown  = ml_max_f(bainput_diveCooldown - time_getDelta(), 0.0f);
    }
}







/* .bss */
struct
{
    s32 pressed_count[BUTTON_max];
    s32 released_count[BUTTON_max];
    u8 state[BUTTON_max];
    u8 prev_state[BUTTON_max];
} bakey;


/* .code */
void bakey_reset(void)
{
    s32 i;

    for (i = 0; i < BUTTON_max; i++)
    {
        bakey.pressed_count[i] = bakey.released_count[i] = 0;
        bakey.state[i] = bakey.prev_state[i] = 0;
    }
}

void bakey_update(void)
{
    s32 i;

    bakey.pressed_count[0] = controller_getStartButton(0);
    controller_copySideButtons(0, &bakey.pressed_count[BUTTON_Z]);
    controller_copyDpadButtons(0, &bakey.pressed_count[BUTTON_D_UP]);
    controller_copyFaceButtons(0, &bakey.pressed_count[BUTTON_A]);

    for (i = 0; i < BUTTON_max; i++)
    {
        bakey.prev_state[i] = bakey.state[i];

        if (bakey.state[i])
        {
            bakey.pressed_count[i] = 0;

            if (bakey.state[i] == 2)
                bakey.state[i] = 0;
        }

        bakey.released_count[i] = bakey.pressed_count[i]
            ? 0
            : bakey.released_count[i] + 1;
    }

    if (gctransition_8030BDC0())
        bakey_reset();
}

int bakey_heldCount(s32 button_indx){
    return bakey.pressed_count[button_indx];
}

int bakey_releaseCount(s32 button_indx){
    return bakey.released_count[button_indx];
}

int bakey_pressed(s32 button_indx){
    return bakey.pressed_count[button_indx] == 1;
}

int bakey_newlyReleased(s32 button_indx){
    return bakey.released_count[button_indx] == 1;
}

u32 bakey_held(s32 button_indx){
    return bakey.pressed_count[button_indx];
}

int bakey_released(s32 button_indx){
    return bakey.released_count[button_indx];
}

int bakey_getAndSetState(s32 button_indx, s32 val){
    bakey.state[button_indx] = val;
    return bakey.prev_state[button_indx];
}

void bakey_disableAll(s32 arg0)
{
    s32 i;

    for (i = 0; i < BUTTON_max; i++)
        bakey_getAndSetState(i, arg0);
}


#if VERSION != VERSION_USA_1_0
void func_8029542C(s32 arg0) {
    bakey.pressed_count[arg0] = 1;
}
#endif







typedef struct{
    u8 state;
    u8 lookat;
    f32 position[3]; // position
}BaLookAt;

/* .bss */
BaLookAt s_lookat_stack[8];
u8 s_length;
u8 s_lookat_state;

/* .code */
int balookat_try_get_position(f32 arg0[3]){
    if(!s_lookat_stack[s_length - 1].lookat)
        return 0;

    ml_vec3f_copy(arg0, s_lookat_stack[s_length - 1].position);
    return 1;
}

BaLookAtState balookat_getState(void){
    if(!s_length){
        return 0;
    }
    return s_lookat_stack[s_length - 1].state;
}

void balookat_init(void){
    s_lookat_state = 0;
    s_length = 0;
}

void balookat_pop(void){
    if(s_length){
        s_length--;
        if(s_length == 0){
            baiFrame_startWithValue(1.2f);
            s_lookat_state = 0;
        }
    }
}

void balookat_push(BaLookAtState state){
    s_lookat_stack[s_length].state = state;
    s_lookat_stack[s_length].lookat = FALSE;
    ml_vec3f_clear(s_lookat_stack[s_length].position);
    s_length++;
}

void balookat_set_position(f32 position[3]){
    s_lookat_stack[s_length-1].lookat = TRUE;
    ml_vec3f_copy(s_lookat_stack[s_length-1].position, position);
}

void balookat_update_state(BaLookAtState state){
    int val = 0;
    switch(state){
        case 1:
            if(bs_checkInterrupt(BS_INTR_1E) == 2)
                val = 1;
            break;
        case 2:
            if(bs_checkInterrupt(BS_INTR_1C) == 2)
                val = 1;
            break;
        case 3:
            if(bs_checkInterrupt(BS_INTR_1D) == 2)
                val = 1;
            break;
        case 4:
            if(bs_checkInterrupt(BS_INTR_25) == 2)
                val = 1;
            break;
        default:
            val = 1;
            break;
    }
    if(val)
        s_lookat_state = state;
}

void balookat_end(void){
    if(s_length != 0)
        s_lookat_state = 0;
}

void balookat_update(void){
    s32 tmp;
    if(s_length){
        tmp = s_lookat_stack[s_length-1].state;
        if(s_lookat_state != tmp){
            balookat_update_state(tmp);
        }
    }
}






/* .bss */
struct {
    u8 type;
    // u8 pad1[3];
    f32 duration;
    f32 position[3];
    void (*unk14)(ActorMarker *);
    ActorMarker *unk18;
}badrone;

/* .code */
void badrone_set_type(BaDroneType type){
    badrone.type = type;
}

BaDroneType badrone_get_type(void){
    return badrone.type;
}

void badrone_get_position_and_duration(f32 position[3], f32 *duration){
    ml_vec3f_copy(position, badrone.position);
    *duration = badrone.duration;
}

enum bs_e badrone_enter(void){
    badrone_set_type(BA_DRONE_ENTER);
    return func_8029BD90();
}

enum bs_e badrone_goto(f32 position[3], f32 duration, void (*callback)(ActorMarker *), ActorMarker *arg3){
    ml_vec3f_copy(badrone.position, position);
    badrone.duration = duration;
    badrone.unk14 = callback;
    badrone.unk18 = arg3;
    badrone_set_type(BA_DRONE_GOTO);
    return func_8029BD90();
}

enum bs_e badrone_look(void){
    badrone_set_type(BA_DRONE_LOOK);
    return func_8029BD90();
}

enum bs_e badrone_802926E8(void){
    badrone_set_type(BA_DRONE_UNKNOWN_3);
    return func_8029BD90();
}

enum bs_e badrone_vanish(void){
    badrone_set_type(BA_DRONE_VANISH);
    return func_8029BD90();
}

enum bs_e badrone_transform(void){
    baflag_clear(BA_FLAG_19_SHOULD_TRANSFORM);
    badrone_set_type(BA_DRONE_TRANSFORM);
    return func_8029BD90();
}

void badrone_goto_end(void){
    if(badrone.unk14){
        badrone.unk14(badrone.unk18);
    }
}

void badrone_init(void){
    badrone.type = 0;
    badrone.unk14 = NULL;
    badrone.duration = 0.1f;
    ml_vec3f_clear(badrone.position);
}





typedef struct{
    f32 duration;
    u8 state;
} BaEyes;

BaEyes baEyes[4];

/* .code */
f32 baeyes_getEyePosition(s32 id){
    switch (id) {
        case 0:
            return modelAppendages_showBanjosLeftEye();
        case 1:
            return modelAppendages_showBanjosRightEye();
        case 2:
            return 0.0f;
        case 3:
            return 0.0f;
        default:
            return 0.0f;
    }
}


void baeyes_setEyePosition(s32 id, f32 position){
    switch(id){
        case 0:
            modelAppendages_setBanjosLeftEyeVisibility(position);
            break;
        case 1:
            modelAppendages_setBanjosRightEyeVisibility(position);
            break;
        case 2:
            break;
        case 3:
        default:
            break;
    }
}

void baeyes_reset(void){
    int i;
    for(i = 0; i < 4; i++){
        baEyes[i].duration = 1.0f;
        baEyes[i].state = 0;
        baeyes_setEyePosition(i, 0.0f);
    }
}

void baeyes_blinkSingleEye(s32 id, f32 arg1){
    baEyes[id].state = 1;
    baEyes[id].duration = arg1;
}

void baeyes_closeSingleEye(s32 id, f32 arg1){
    baEyes[id].state = 5;
    baEyes[id].duration = arg1;
}


void baeyes_close(void){
    baeyes_closeSingleEye(0, 0.09f);
    baeyes_closeSingleEye(1, 0.09f);
}

void baeyes_openSingleEye(s32 id, f32 arg1){
    baEyes[id].state = 4;
    baEyes[id].duration = arg1;
}

void baeyes_open(void){
    baeyes_openSingleEye(0, 0.034f);
    baeyes_openSingleEye(1, 0.034f);
}

void baeyes_update(void){
    f32 dt;
    f32 eye_position;
    int i;

    dt = time_getDelta();
    for(i = 0; i < 4; i++){
        eye_position = baeyes_getEyePosition(i);
        switch(baEyes[i].state){
            case 1://L80292F78
                eye_position += dt/baEyes[i].duration;
                if(1.0 < eye_position){
                    eye_position = 1.0f;
                    baEyes[i].state = 2;
                }
                baeyes_setEyePosition(i, eye_position);
                break; 
            case 2://L80292FB4
                baEyes[i].state = 3;
                break; 
            case 3://L80292FBC
            case 4://L80292FBC
                eye_position -= dt / baEyes[i].duration;
                if(eye_position < 0.0){
                    eye_position = 0.0f;
                    baEyes[i].state = 0;
                }
                baeyes_setEyePosition(i, eye_position);
                break; 
            case 5://L80292FF8
                eye_position += dt/baEyes[i].duration;
                if(1.0 < eye_position){
                    eye_position = 1.0f;
                    baEyes[i].state = 0;
                }
                baeyes_setEyePosition(i, eye_position);
                break;
            case 0://L8029302C
            default://L8029302C
                break; 
        }
    }
}





extern void baeyes_blinkSingleEye(s32, f32);



/* .data */
Struct_core2_7060_0 D_803636D0[] = {
    {2.0f,   1, 0.1f},
    {0.034f, 0, 0.1f},
    {5.0f,   1, 0.06f},
    {0.034f, 0, 0.06f},
    {0.2f,   1, 0.09f},
    {0.034f, 0, 0.09f},
    {1.0f,   1, 0.1f},
    {0.034f, 0, 0.1f},
    {5.0f,   1, 0.1f},
    {0.034f, 0, 0.1f},
    {1.0f,   4, 0.0f}
};
Struct_core2_7060_0 D_80363754[] = {
    {0.0f,   1, 0.1f},
    {0.034f, 0, 0.1f},
    {0.0f,   4, 0.0f}
};

/* .bss */
struct{
    Struct_core2_7060_0 *unk0;
    f32 unk4;
    u8 unk8;
    u8 unk9;
} D_8037C000;

/* .code */
void func_80290070(void){
    D_8037C000.unk0 = NULL;
    D_8037C000.unk9 = FALSE;
    D_8037C000.unk8 = 0;
    D_8037C000.unk4 = 0.0f;
}

void func_80290090(Struct_core2_7060_0 *arg0){
    D_8037C000.unk0 = arg0;
    D_8037C000.unk9 = TRUE;
    D_8037C000.unk8 = 0;
    D_8037C000.unk4 = arg0->unk0;
}

void func_802900B4(void){
    func_80290090(D_803636D0);
}

void func_802900D8(void){
    func_80290090(D_80363754);
}

void func_802900FC(void){
    D_8037C000.unk9 = FALSE;
}

void func_80290108(void) {
    f32 phi_f20;
    Struct_core2_7060_0 *phi_s0;

    if (D_8037C000.unk9){
        phi_f20 = time_getDelta();
        while(phi_f20 > 0.0f){
            D_8037C000.unk4 -= phi_f20;
            if(D_8037C000.unk4 > 0.0f)
                break;

            phi_f20 = mlAbsF(D_8037C000.unk4);
            phi_s0 = &D_8037C000.unk0[D_8037C000.unk8];
            baeyes_blinkSingleEye(phi_s0->unk4, phi_s0->unk8);
            phi_s0++;
            if (phi_s0->unk4 == 4) {
                if (phi_s0->unk0 == 0.0f) {
                    D_8037C000.unk9 = FALSE;
                    return;
                }
                phi_s0 = D_8037C000.unk0;
                D_8037C000.unk8 = 0;
            }
            else{
                D_8037C000.unk8++;
            }
            D_8037C000.unk4 = phi_s0->unk0;
        }
    }
}






void bacarry_set_offsets(f32 arg0, f32 arg1);

/* .bss */
struct {
    f32 height;
    f32 rotation;
} bacarry_offsets;
ActorMarker* baCarry_marker;
u8 bacarry_active;

/* .code */
void bacarry_init(void){
    baCarry_marker = NULL;
    bacarry_active = 0;
    bacarry_set_offsets(0.0f, 0.0f);
}

void bacarry_end(void){}

void __bacarry_set_position_and_rotation(ActorMarker *marker, f32 arg1[3], f32 arg2[3]){
    Actor * actor = marker_getActor(marker);
    if(actor->unk138_22){
        actor->position_x = arg1[0];
        actor->position_y = arg1[1];
        actor->position_z = arg1[2];

        actor->yaw = arg2[1];
    }
}

void __bacarry_update(void){
    f32 banjoPos[3];
    f32 banjoRot[3];
    
    
    player_getRotation(banjoRot);
    baModel_getPosition(banjoPos);
    banjoRot[1] = mlNormalizeAngle(banjoRot[1] + bacarry_offsets.rotation);
    banjoPos[1] += bacarry_offsets.height;
    __bacarry_set_position_and_rotation(baCarry_marker, banjoPos, banjoRot);
}

void bacarry_update(void){
    if(baCarry_marker != NULL){
        if(bacarry_active == 0){
            baCarry_marker = NULL;
        }
        else{
            __bacarry_update();
            bacarry_active = 0;
        }
    }
}

void bacarry_reset_marker(void){
    baCarry_marker = NULL;
}

ActorMarker *bacarry_getMarker(void){
   return baCarry_marker; 
}

void bacarry_set_marker(ActorMarker *arg0){
    baCarry_marker = arg0;
    __bacarry_update();
    bacarry_active = 1;
}

void bacarry_set_offsets(f32 height, f32 rotation){
    bacarry_offsets.height = height;
    bacarry_offsets.rotation = rotation;
}





/* .data */
s32 basfx_jumpIndex = 0;
s16 basfx_owSfxList[8] = {
    SFX_32_BANJO_EGHEE,
    SFX_34_BANJO_AGHOAA,
    SFX_35_BANJO_WOAH,
    SFX_37_BANJO_OHWW,
    SFX_38_BANJO_AYE_1,
    SFX_39_BANJO_AYE_2,
    SFX_3A_BANJO_HOUW,
    SFX_3B_BANJO_GAAH
};

s16 basfx_jumpSfxList[3] = {
    SFX_54_BANJO_HOO_1,
    SFX_55_BANJO_HOO_2,
    SFX_56_BANJO_HUI,
};


/* .bss */
u8 basfx_owSfxSource;
u8 D_8037C6C1;
u8 D_8037C6C2;
u8 D_8037C6C3;
u8 basfx_timeUpSfxSource;
u32 basfx_owSfxIndex;
f32 D_8037C6CC;
struct{
    u8 sfxsourceIdx;
    f32 timer;
    f32 duration;
    f32 unkC;
    f32 unk10;
    f32 unk14;
    f32 unk18;
    f32 unk1C;
} baSfx;

/* .code */
void basfx_updateClockSfxSource(f32 prev_time, f32 current_time){
    f32 f20;
    s32 unks0;
    if(current_time == 0.0f){
        sfxSource_triggerCallbackByIndex(basfx_timeUpSfxSource);
    } 
    else if(current_time < 1.0) {
        if(1.0 <= prev_time){
            //timer complete
            sfxsource_setSfxId(basfx_timeUpSfxSource, SFX_1C_ALARMCLOCK);
            sfxsource_setSampleRate(basfx_timeUpSfxSource, 0x7fff);
            sfxSource_func_8030E2C4(basfx_timeUpSfxSource);
        }
    }
    else{
        unks0 = 0;
        f20 = 5.0f;
        while(f20 > 0.0f){
            if(f20 <= prev_time && current_time < f20){
                sfxsource_setSfxId(basfx_timeUpSfxSource, (unks0) ? SFX_2A_CLOCK_TIC_1 : SFX_51_CLOCK_TIC_2);
                sfxsource_setSampleRate(basfx_timeUpSfxSource, 0x7fff);
                sfxSource_func_8030E2C4(basfx_timeUpSfxSource);
                return;
            }
            unks0 ^= 1;
            f20 -= ml_map_f(f20, 0.0f, 5.0f, 0.1f, 0.25f);
        }
    }
}

void basfx_802997E8(void){
    f32 f12;
    f32 f2;
    if(baSfx.sfxsourceIdx){
        baSfx.timer += time_getDelta();
        if(baSfx.duration <= baSfx.timer){
            sfxsource_freeSfxsourceByIndex(baSfx.sfxsourceIdx);
            baSfx.sfxsourceIdx = 0;
        }
        else{
            f12 = baSfx.timer/baSfx.duration;
            if(f12 < baSfx.unkC){
                f2 = ml_map_f(f12, 0.0f, baSfx.unkC, baSfx.unk14, baSfx.unk18);
            }
            else if(f12 < baSfx.unk10){
                f2 = baSfx.unk18;
            }
            else{
                f2 = ml_map_f(f12, baSfx.unk10, 1.0f, baSfx.unk18, baSfx.unk1C);
            }
            sfxsource_playSfxAtVolume(baSfx.sfxsourceIdx, f2);
        }
    }
}

void basfx_802998D0(u8 indx){
    gcsfx_playWithPitch(SFX_19_BANJO_LANDING_08, D_8037C6CC, 22000);
}

void basfx_reset(void){
    basfx_owSfxIndex = 0;
    basfx_owSfxSource = sfxsource_createSfxsourceAndReturnIndex();
    sfxSource_setunk43_7ByIndex(basfx_owSfxSource, 3);
    func_8030DD90(basfx_owSfxSource, 0);
    D_8037C6CC = 1.0f;
    
    D_8037C6C1 = sfxsource_createSfxsourceAndReturnIndex();
    sfxsource_setSfxId(D_8037C6C1, SFX_18_BIGBUTT_SLIDE);
    sfxSource_setCallbackByIndex(D_8037C6C1, basfx_802998D0);
    sfxsource_setSampleRate(D_8037C6C1, 28000);
    sfxSource_setunk43_7ByIndex(D_8037C6C1, 2);
    func_8030DD90(D_8037C6C1, 0);

    D_8037C6C2 = sfxsource_createSfxsourceAndReturnIndex();
    func_8030DD90(D_8037C6C2, 0);
    
    D_8037C6C3 = sfxsource_createSfxsourceAndReturnIndex();
    func_8030DD90(D_8037C6C3, 0);

    basfx_timeUpSfxSource = sfxsource_createSfxsourceAndReturnIndex();
    func_8030DD90(basfx_timeUpSfxSource, 0);
    sfxSource_setunk43_7ByIndex(basfx_timeUpSfxSource, 3);
    baSfx.sfxsourceIdx = 0;
}

void basfx_free(void){
    sfxsource_freeSfxsourceByIndex(D_8037C6C1);
    sfxsource_freeSfxsourceByIndex(basfx_owSfxSource);
    sfxsource_freeSfxsourceByIndex(D_8037C6C3);
    sfxsource_freeSfxsourceByIndex(D_8037C6C2);
    sfxsource_freeSfxsourceByIndex(basfx_timeUpSfxSource);
    if(baSfx.sfxsourceIdx){
        sfxsource_freeSfxsourceByIndex(baSfx.sfxsourceIdx);
    }
}

void basfx_update(void){
    basfx_802997E8();
}

void basfx_80299AAC(void){
    D_8037C6CC += randf()*0.1 - 0.05;
    D_8037C6CC = ml_max_f(D_8037C6CC, 0.9f);
    D_8037C6CC = ml_min_f(D_8037C6CC, 1.5f);
    sfxsource_playSfxAtVolume(D_8037C6C1, D_8037C6CC);
    sfxSource_func_8030E2C4(D_8037C6C1);
}

void basfx_playJumpSfx(f32 arg0, f32 prev_time){
    basfx_80299CF4(basfx_jumpSfxList[basfx_jumpIndex], randf2(0.93f, 1.09f), 25000);
    basfx_jumpIndex++;
    if(basfx_jumpIndex >= 3)
        basfx_jumpIndex = 0;
}

void basfx_80299BD4(void){
    func_8030E5F4(SFX_44_KAZOOIE_AUW, 1.117f);
}

void basfx_playOwSfx(f32 volume){
    sfxsource_setSfxId(basfx_owSfxSource, basfx_owSfxList[basfx_owSfxIndex]);
    sfxsource_playSfxAtVolume(basfx_owSfxSource, volume);
    sfxSource_func_8030E2C4(basfx_owSfxSource);
    ++basfx_owSfxIndex;
    if(basfx_owSfxIndex >= 8)
        basfx_owSfxIndex = 0;
}

void basfx_80299C78(u8 indx, enum sfx_e sfx_id, f32 current_time, s32 arg3){
    sfxsource_setSfxId(indx, sfx_id);
    sfxsource_playSfxAtVolume(indx, current_time);
    sfxsource_setSampleRate(indx, arg3);
    sfxSource_func_8030E2C4(indx);
}

u8 basfx_80299CC4(void){
    return D_8037C6C2;
}

void basfx_80299CD0(void){
    func_8030E3FC(D_8037C6C2);
}

void basfx_80299CF4(enum sfx_e sfx_id, f32 prev_time, s32 current_time){
    basfx_80299C78(D_8037C6C2, sfx_id, prev_time, current_time);
}

void basfx_80299D2C(enum sfx_e sfx_id, f32 prev_time, s32 current_time){
    basfx_80299C78(D_8037C6C3, sfx_id, prev_time, current_time);
}

void basfx_80299D64(void){
    if(func_8029CEB0() == 4){
        FUNC_8030E624(SFX_116_DEAF_RUSTLING, 0.7f, 32000);
        FUNC_8030E624(SFX_116_DEAF_RUSTLING, 0.8f, 32000);
    }
    else{
        FUNC_8030E624(SFX_1F_HITTING_AN_ENEMY_3, 0.8f, 32750);
    }
}

void basfx_80299DB8(void){
    if(func_8029CEB0() == 4){
        FUNC_8030E624(SFX_116_DEAF_RUSTLING, 0.7f, 32000);
    }
    else{
        FUNC_8030E624(SFX_1F_HITTING_AN_ENEMY_3, 0.8f, 18000);
    }
}

void basfx_80299E00(void){
    if(func_8029CEB0() == 4){
        FUNC_8030E624(SFX_116_DEAF_RUSTLING, 0.7f, 27000);
    }
    else{
        FUNC_8030E624(SFX_1F_HITTING_AN_ENEMY_3, 1.0f, 14000);
    }
}

void basfx_80299E48(void){
    sfxSource_triggerCallbackByIndex(basfx_owSfxSource);
}

void basfx_80299E6C(void){
    sfxSource_triggerCallbackByIndex(D_8037C6C2);
}

void basfx_80299E90(void){
    sfxSource_triggerCallbackByIndex(D_8037C6C3);
}

void basfx_debug(void){}





/* .bss */
u8  baBuzzSfxSource;
struct {
    f32 volume;
    s32 sample_rate;
}D_8037C048;
struct{
    f32 volume;
    s32 sample_rate;
} D_8037C050;
f32 D_8037C058;

/* .code */
f32 babuzz_80290890(f32 arg0){
    f64 temp_f2;
    temp_f2 = func_80257A44(arg0, 0.7f);
    arg0 = temp_f2 + temp_f2;
    if(1.0 <= arg0){
        arg0 = 2.0 - arg0;
    }
    arg0 = arg0 - 0.5;
    return (f64)arg0 * 0.04;
}

f32 babuzz_80290920(f32 arg0, f32 arg1, f32 arg2){
    f32 tick = time_getDelta();
    if(arg0 < arg1){
        arg0 += tick*arg2;
        if(arg1 < arg0){
            arg0 = arg1;
        }
    }
    else{
        arg0-= tick*arg2;
        if(arg0 < arg1){
            arg0 = arg1;
        }
    }
    return arg0;
}

void babuzz_release(void){
    sfxsource_freeSfxsourceByIndex(baBuzzSfxSource);
    baBuzzSfxSource = 0;
}

void babuzz_reset(void){
    baBuzzSfxSource = sfxsource_createSfxsourceAndReturnIndex();
    D_8037C050.volume = 1.0f;
    
    D_8037C048.sample_rate = D_8037C050.sample_rate = 13000;
    D_8037C048.volume = D_8037C050.volume;
    sfxsource_setSfxId(baBuzzSfxSource, 0x3fa);
    sfxSource_setunk43_7ByIndex(baBuzzSfxSource, 2);
    sfxsource_playSfxAtVolume(baBuzzSfxSource, D_8037C048.volume);
    sfxsource_setSampleRate(baBuzzSfxSource, D_8037C048.sample_rate);
    D_8037C058 = 0.0f;
}

void babuzz_update(void){
    D_8037C058 += time_getDelta();
    D_8037C048.volume = babuzz_80290920(D_8037C048.volume, D_8037C050.volume, 0.3f);
    D_8037C048.sample_rate = babuzz_80290920((f32)D_8037C048.sample_rate, (f32)D_8037C050.sample_rate, 100.0f);
    sfxsource_playSfxAtVolume(baBuzzSfxSource, babuzz_80290890(D_8037C058) + D_8037C048.volume);
    sfxsource_setSampleRate(baBuzzSfxSource, D_8037C048.sample_rate);
    sfxSource_func_8030E2C4(baBuzzSfxSource);
}

void babuzz_setVolume(f32 arg0){
    D_8037C050.volume = arg0;
}

void babuzz_setSampleRate(s32 arg0){
    D_8037C050.sample_rate = arg0;
}





extern f32 func_8033DE30(s32);

/* .bss */
u8 D_8037D1F0[5];
f32 D_8037D1F8[5];

/* .code */
s32 func_8029CEB0(void){
    return func_802944F4();
}

f32 func_8029CED0(void) {
    s32 temp_v0;

    temp_v0 = func_8029CEB0();
    if (D_8037D1F0[temp_v0] != 0) {
        return D_8037D1F8[temp_v0];
    }
    return func_8033DE30(temp_v0);
}

bool func_8029CF20(s32 arg0) {
    return func_802944F4() == arg0;
}

void func_8029CF48(s32 arg0, s32 arg1, f32 arg2) {
    D_8037D1F0[arg0] = arg1;
    D_8037D1F8[arg0] = arg2;
}

void func_8029CF6C(void) {
    s32 i;

    for(i = 0; i < 5; i++){
        D_8037D1F0[i] = 0;
    }
}





extern void sfxsource_setSampleRate(u8, s32);

typedef struct {
    s16 unk0;
    s16 unk2; //sfx_id
    f32 unk4;
    f32 unk8;
    s16 unkC;
    //u8 padE[2];
}LocalStruct_0;

typedef struct {
    s16 unk0;
    s16 unk2; //sfx_id
    f32 unk4;
    f32 unk8;
    f32 unkC;
    s16 unk10;
    //u8 pad12[2];
}LocalStruct_1;

void func_802F487C(Struct5Ds *this, void (*arg1)(Struct5Ds *, s32));
void func_802F4884(Struct5Ds *this, s32 arg1, f32 arg2);
void func_802F48B4(Struct5Ds *this, void (*arg1)(Struct5Ds *, s32));

/* .data */
LocalStruct_1 D_80368DF0[] = {
    {0x1,  SFX_8_BANJO_LANDING_04,  1.0f,  1.2f,  0.05f,  9000},
    {0x2,  SFX_7_BANJO_LANDING_03,  1.0f,  1.2f,  0.05f,  3000},
    {0x3,  SFX_B_BANJO_LANDING_06,  1.0f,  1.2f,  0.05f, 11000},
    {0x4,  SFX_10_BANJO_LANDING_07, 1.0f,  1.2f,  0.05f, 13000},
    {0x5,  SFX_26_BANJO_LANDING_09, 1.0f,  1.2f,  0.05f,  9000},
    {0x6,  SFX_6_BANJO_LANDING_02,  1.0f,  1.2f,  0.05f,  7000},
    {0x7,  SFX_28_RUSTLING_NOISE,   1.0f,  1.0f,  0.05f, 10000},
    {0x8,  SFX_5_BANJO_LANDING_01,  0.7f,  0.8f,  0.05f, 17000},
    {0xB,  SFX_10_BANJO_LANDING_07, 0.5f,  0.55f, 0.01f, 16000},
    {0x9,  SFX_98_DEAF_THUD,        1.0f,  1.1f,  0.05f, 21000},
    {0xA,  SFX_99_METALLIC_THUD,    1.0f,  1.1f,  0.05f, 21000},
    {0xC,  SFX_123_BANJO_LANDING_10, 0.85f, 0.89f, 0.05f, 21000},
    {0xD,  SFX_3F2_BOING,           0.96f, 1.04f, 0.02f, 10000},
    {0xE,  SFX_10_BANJO_LANDING_07, 1.2f,  1.35f, 0.05f, 13000},
    {0xF,  SFX_DC_IDLE_PADDLING,    0.95f, 1.1f,  0.05f, 16000},
    {0}
};

LocalStruct_0 D_80368F30[] = {
    {0x01, SFX_70_WALKING_NOISE_1,  1.0f, 0.05f, 12000},
    {0x02, SFX_74_WALKING_NOISE_5,  1.0f, 0.05f,  3000},
    {0x03, SFX_B_BANJO_LANDING_06,  1.0f, 0.05f, 14000},
    {0x04, SFX_10_BANJO_LANDING_07, 1.0f, 0.05f, 13000},
    {0x05, SFX_76_WALKING_NOISE_7,  1.0f, 0.05f, 11000},
    {0x06, SFX_72_WALKING_NOISE_3,  1.0f, 0.05f, 10000},
    {0x07, SFX_28_RUSTLING_NOISE,   1.0f, 0.05f, 17000},
    {0x08, SFX_5_BANJO_LANDING_01,  0.7f, 0.05f, 17000},
    {0x0B, SFX_10_BANJO_LANDING_07, 0.5f, 0.03f, 17000},
    {0x09, SFX_98_DEAF_THUD,        1.0f, 0.05f, 22000},
    {0x0A, SFX_99_METALLIC_THUD,    1.0f, 0.05f, 22000},
    {0x0C, SFX_123_BANJO_LANDING_10,0.9f, 0.05f, 22000},
    {0}
};

/* .code */

s32 func_802F4420(Struct5Ds *this){
    f32 f0;
    if(this->unk0 == 0)
        return 0;

    f0 = this->unk10 - this->unk4[1];
    if(0.0f < f0 && f0 < 60.0f){
        return 4;
    }

    return func_803246B4(gsworld_getMap(), this->unk0);
}
void func_802F44AC(Struct5Ds *this, enum sfx_e sfx_id, f32 arg2, f32 arg3, s32 arg4){
    u8 sfxsourceIdx;
    f32 f0;

    sfxsourceIdx = (this->unk1E) ? this->unk1C : this->unk1D;

    sfxsource_setSfxId(sfxsourceIdx, sfx_id);
    f0 = arg3*0.5;
    sfxsource_playSfxAtVolume(sfxsourceIdx, randf2(arg2 - f0, arg2 + f0));
    sfxsource_setSampleRate(sfxsourceIdx, arg4);
    sfxSource_func_8030E2C4(sfxsourceIdx);
    this->unk1E ^= 1;
}
void func_802F4554(Struct5Ds *this, enum sfx_e sfx_id, f32 arg2, f32 arg3, f32 arg4, s32 arg5){
    f32 sp24;
    u8  sp20;
    f32 range;

    if(this->unk1E){
        sp20 = this->unk1C;
        sp24 = arg2;
    }
    else{
        sp20 = this->unk1D;
        sp24 = arg3;
    }

    sfxsource_setSfxId(sp20, sfx_id);
    range = arg4*0.5;
    sfxsource_playSfxAtVolume(sp20, randf2(sp24 - range, sp24 + range));
    sfxsource_setSampleRate(sp20, arg5);
    sfxSource_func_8030E2C4(sp20);
    this->unk1E ^= 1;

}
bool func_802F4604(Struct5Ds *this, f32 arg1, s32 arg2){
    int i;

    for(i = 0; D_80368DF0[i].unk0 != 0; i++ ){
        if(arg2 == D_80368DF0[i].unk0){
            func_802F4554(this, D_80368DF0[i].unk2, D_80368DF0[i].unk4 + arg1, D_80368DF0[i].unk8 + arg1, D_80368DF0[i].unkC, D_80368DF0[i].unk10);
            return TRUE;
        }
    }
    return FALSE;
}
void func_802F4690(Struct5Ds *this, f32 arg1){
    s32 a2 = func_802F4420(this);
    if(this->unk1F){
        func_802F4604(this, arg1, a2);
    }
    if(this->unk14){
        this->unk14(this, a2);
    }
}
void func_802F46F4(Struct5Ds *this){
    int i;
    s32 a1;
    
    a1 = func_802F4420(this);
    for(i = 0; D_80368F30[i].unk0 != 0; i++ ){
        if(D_80368F30[i].unk0 == a1){
            if(this->unk18){
                this->unk18(this, a1);
            }
            if(this->unk1F){
                func_802F44AC(this, D_80368F30[i].unk2, D_80368F30[i].unk4, D_80368F30[i].unk8, D_80368F30[i].unkC);
            }
            break;
        }
    }
}
void func_802F487C(Struct5Ds *this, void (*arg1)(Struct5Ds *, s32)){
    this->unk18 = arg1;
}
void func_802F4884(Struct5Ds *this, s32 arg1, f32 arg2){
    this->unk0 = arg1;
    this->unk10 = arg2;
}
void func_802F4894(Struct5Ds *this, f32 arg1[3]){
    ml_vec3f_copy(this->unk4, arg1);
}
void func_802F48B4(Struct5Ds *this, void (*arg1)(Struct5Ds *, s32)){
    this->unk14 = arg1;
}
void func_802F48BC(Struct5Ds *this){
    this->unk1F = 1;
    func_802F46F4(this);
}
void func_802F48E0(Struct5Ds *this){
    this->unk1F = 0;
    func_802F46F4(this);
}
void func_802F4900(Struct5Ds *this, s32 arg1){
    func_802F4604(this, 0.0f, arg1);
}
void func_802F4924(Struct5Ds *this){
    this->unk1F = 1;
    func_802F4690(this, 0.0f);
}
void func_802F494C(Struct5Ds *this, f32 arg1){
    this->unk1F = 1;
    func_802F4690(this, arg1);
}
void func_802F4978(Struct5Ds *this){
    this->unk1F = 0;
    func_802F4690(this, 0.0f);
}





extern void func_802F494C(Struct5Ds *, f32);
extern void func_802F4884(Struct5Ds *, s32, f32);
extern f32  floor_getCurrentFloorYPosition(void);
extern Struct5Ds *func_802F47D0(void);
extern Struct5Ds *func_802F499C(Struct5Ds *);

void func_8029AE74(s32 arg0);
void func_8029AEE4(s32 arg0);

/* .bss */
Struct5Ds *D_8037D190;
u8 D_8037D194;

/* .code */

void func_8029ACD4(void){
    f32 plyr_pos[3];

    playerPosition_get(plyr_pos);
    func_802F4894(D_8037D190, plyr_pos);
    func_802F4884( D_8037D190, func_80294660(), floor_getCurrentFloorYPosition());
}
void func_8029AD28(f32 arg0, s32 arg1){
    AnimCtrl *plyr_animCtrl = baanim_getAnimCtrlPtr();
    if(anctrl_isAt(plyr_animCtrl, arg0)){
        func_8029AE74(arg1);
    }
}
void func_8029AD68(f32 arg0, s32 arg1){
    AnimCtrl *plyr_animCtrl = baanim_getAnimCtrlPtr();
    if(anctrl_isAt(plyr_animCtrl, arg0)){
        func_8029AEE4(arg1);
    }
}
void func_8029AE1C(void){
    func_8029ACD4();
    func_802F48BC(D_8037D190);
}
void func_8029AE48(void){
    func_8029ACD4();
    func_802F48E0(D_8037D190);
}
void func_8029AE74(s32 arg0){
    enum bsgroup_e player_movement_group;
    func_8029ACD4();
    D_8037D194 = arg0;
    player_movement_group = player_movementGroup();
    if(player_movement_group == BSGROUP_6_TURBO_TALON_TRAINERS || player_movement_group == BSGROUP_8_TROT || player_movement_group == BSGROUP_9_LONG_LEG){
        func_802F494C(D_8037D190, 0.2f);
    }
    else{
        func_802F4924(D_8037D190);
    }
}
void func_8029AEE4(s32 arg0){
    func_8029ACD4();
    D_8037D194 = arg0;
    func_802F4978(D_8037D190);
}
void sfxsource_playHighPriority(enum sfx_e uid){
    func_8030D6C4(uid, 1.0f, 22000, 0, 2);
}
void func_8030E4E4(enum sfx_e uid){
    func_8030D6C4(uid, 1.0f, 22000, 0, 0);
}
void func_8030E560(enum sfx_e uid, s32 arg1){
    func_8030D6C4(uid, 1.0f, arg1, 0, 0);
}
void func_8030E58C(enum sfx_e uid, f32 arg1){
    func_8030D6C4(uid, arg1, 22000, 0, 2);
}
void func_8030E5F4(enum sfx_e uid, f32 arg1){
    func_8030D6C4(uid, arg1, 22000, 0, 0);
}
void gcsfx_playWithPitch(enum sfx_e uid, f32 pitch, s32 arg2){
    func_8030D6C4(uid, pitch, arg2, 0, 2);
}
void func_8030E6D4(enum sfx_e uid){
    func_8030D6C4(uid, 1.0f, 0x7ff8, 0, 2);
}
void func_8030E760(enum sfx_e uid, f32 arg1, s32 arg2){
    func_8030D6C4(uid, arg1, arg2, 0, 0);
}
void func_8030EB00(enum sfx_e uid, f32 arg1, f32 arg2){
    func_8030D6C4(uid, sfx_randf2(arg1, arg2), 22000, 0, 2);
}
void func_8030EB88(enum sfx_e uid, f32 arg1, f32 arg2){
    func_8030D6C4(uid, sfx_randf2(arg1, arg2), 22000, 0, 0);
}
void func_8030EBC8(enum sfx_e uid, f32 arg1, f32 arg2, s32 arg3, s32 arg4){
    func_8030D6C4(uid, sfx_randf2(arg1, arg2), sfx_randi2(arg3, arg4), 0, 2);
}
void func_8030EC20(enum sfx_e uid, f32 arg1, f32 arg2, u32 arg3, u32 arg4){
    func_8030D6C4(uid, sfx_randf2(arg1, arg2), sfx_randi2(arg3, arg4), 0, 0);
}
void func_8030EAAC(enum sfx_e uid, f32 arg1, s32 arg2, s32 arg3){
    func_8030D6C4(uid, arg1, arg2, arg3, 2);
}




/* .bss */
u8 s_active;
f32 s_flap_max_timer;
f32 s_flap_list[5];

/* .code */

/**
 * @brief returns the number of nonzero flap timers in `s_flap_list`
 * 
 * @return s32 number of active flaps
 */
s32 baflap_getCount(void) {
    s32 i;
    s32 cnt;

    cnt = 0;
    for(i = 0; i < 5; i++){
        if(s_flap_list[i] != 0.0f){
            cnt++;
        }
    }
    return cnt;
}

/**
 * @brief add a flap duration to the flap list
 * 
 * @param duration duration of flap in seconds
 * @return true if baflap duration was extended
 * @return false if baflap does not extend duration or all timers in flap queue are occupied
 */
bool baflap_add(f32 duration) {
    s32 i;

    // check that timer is far enough away from any value
    for(i = 0; i < 5; i++){
        if(duration - 0.25 < s_flap_list[i]){
            s_flap_max_timer = duration;
            return FALSE;
        }
    }
    // add to list
    for(i = 0; i < 5; i++){
        if (s_flap_list[i] == 0.0f) {
            s_flap_list[i] = duration;
            return TRUE;
        }
    }
    s_flap_max_timer = duration;
    return FALSE;
}

/**
 * @brief zeros all flap timers and sets as inactive
 * 
 */
void baflap_reset(void) {
    s32 i;

    for(i = 0; i < 5; i++){
        s_flap_list[i] = 0.0f;
    }
    s_active = s_flap_max_timer = 0.0f;
}

/**
 * @brief activates or deactivates flap timers
 * 
 * @param active false (0) or true (!0)
 */
void baflap_activate(bool active){
    s_active = active;
    if(!s_active){
        baflap_reset();
    }
}

/**
 * @brief updates flap timers if active
 * 
 */
void baflap_update(void) {
    f32 temp_f0;
    s32 i;

    if (s_active != 0) {
        //update timers
        for(i = 0; i < 5; i++){
            ml_sub_delta_time(&s_flap_list[i]);
        }
        if (s_flap_max_timer != 0.0f) {
            temp_f0 = s_flap_max_timer;
            s_flap_max_timer = 0.0f;
            baflap_add(temp_f0);
        }
    }
}





typedef struct{
    u8 id;
    u8 unk1;
    f32 vertical_velocity;
    f32 gravity;
    f32 horizontal_velocity;
}BaRebound;

/* .data */
BaRebound s_rebound_list[] = {
    {BA_REBOUND_1_UNK, 0x01, 510.0f, -1200.0f, 200.0f},
    {BA_REBOUND_2_UNK, 0x01, 600.0f, -1500.0f, 300.0f},
    {BA_REBOUND_3_UNK, 0x01, 510.0f, -1200.0f, 100.0f},
    {BA_REBOUND_4_UNK, 0x01, 510.0f, -1200.0f, 200.0f},
    {BA_REBOUND_5_UNK, 0x01, 510.0f, -1200.0f, 300.0f},
    {BA_REBOUND_6_UNK, 0x01, 510.0f, -1200.0f, 400.0f},
    {BA_REBOUND_7_UNK, 0x01, 510.0f, -1200.0f, 500.0f},
    {BA_REBOUND_8_UNK, 0x01, 600.0f, -1500.0f, 100.0f},
    {BA_REBOUND_9_UNK, 0x01, 600.0f, -1500.0f, 200.0f},
    {BA_REBOUND_A_UNK, 0x01, 600.0f, -1500.0f, 300.0f},
    {BA_REBOUND_B_UNK, 0x01, 600.0f, -1500.0f, 400.0f},
    {BA_REBOUND_C_UNK, 0x01, 600.0f, -1500.0f, 500.0f},
    {BA_REBOUND_D_UNK, 0x02, 300.0f, -1200.0f, 0.0f},
    {BA_REBOUND_F_UNK, 0x01, 300.0f, -1200.0f, 0.0f},
    {BA_REBOUND_E_UNK, 0x03, 300.0f, -1200.0f, 0.0f},
    {BA_REBOUND_10_UNK, 0x03, 300.0f, -1200.0f, 0.0f},
    {00}
};

/*.bss*/
BaRebound *s_active_rebound;

/*.code*/
int barebound_set_active(enum ba_rebound_id id){
    int i;
    for(i = 0; s_rebound_list[i].id; i++){
        if(id == s_rebound_list[i].id){
            s_active_rebound = &s_rebound_list[i];
            break;
        }
    }
    return 0;
}

s32 barebound_802987B4(void){
    return s_active_rebound->unk1;
}

f32 barebound_get_vertical_velocity(void){
    return s_active_rebound->vertical_velocity;
}

f32 barebound_get_horizontal_velocity(void){
    return s_active_rebound->horizontal_velocity;
}

f32 barebound_get_gravity(void){
    return s_active_rebound->gravity;
}








void itemscore_noteScores_update(s32);

s32  item_adjustByDiffWithHud(enum item_e item, s32 diff);

/* .bss */
s32 D_80385F30[0x2C];
s32 D_80385FE0;
s32 D_80385FE4;
s32 D_80385FE8;
f32 D_80385FEC;
u8  sItemscoreNoteScores[0xB]; // best note count per level, indexed by level id (up to 0xD, past the end of the array)
f32 sItemscoreTimeScores[0xE]; // per level, indexed by level id
s32 D_80386038;

/* .code */

void func_80345EB0(enum item_e item){
    if(func_802FAFE8(item)){
        item_adjustByDiffWithHud(item, (s32)(-time_getDelta()*(float)(FRAMERATE) * 1.1));
    }else{
        code_73640_printItemCount(item);
    }
}
s32 item_empty(enum item_e item){
    return (D_80385F30[item] != 0)? 0 : 1;
}
s32 item_getCount(enum item_e item){
    return D_80385F30[item];
}
void item_dec(enum item_e item){
    if(!func_802E4A08())
        item_adjustByDiffWithHud(item, -1);
}
void item_inc(enum item_e item){
    item_adjustByDiffWithHud(item, 1);
}
s32 item_adjustByDiff(enum item_e item, s32 diff, s32 no_hud){
    // Modifies the count of an item by the diff
    // no_hud determines whether the HUD pops up during the adjustment
    s32 oldVal;
    s32 sp40;
    s32 sp3C;
    s32 sp38;
    s32 sp34;
    s32 sp30;
    s32 sp2C;
    s32 sp28;
    
    oldVal = D_80385F30[item];

    if(ucode_stub3())
        diff = 0;

    if(diff < 0){
        if( (item == ITEM_D_EGGS && volatileFlag_get(VOLATILE_FLAG_74_SANDCASTLE_INFINITE_EGGS))
            || (item == ITEM_16_LIFE && volatileFlag_get(VOLATILE_FLAG_73_SANDCASTLE_INFINITE_LIVES))
            || (item == ITEM_F_RED_FEATHER && volatileFlag_get(VOLATILE_FLAG_75_SANDCASTLE_INFINITE_RED_FEATHERS))
            || (item == ITEM_10_GOLD_FEATHER && volatileFlag_get(VOLATILE_FLAG_76_SANDCASTLE_INFINITE_GOLD_FEATHERS))
            || (item == ITEM_17_AIR && volatileFlag_get(VOLATILE_FLAG_96_SANDCASTLE_INFINITE_AIR))
        ){
            diff = 0;
        }
    }

    sp28 =  D_80385F30[item] =  MAX(0, D_80385F30[item] + diff);
   // sp20;

    sp34 = ((fileProgressFlag_get(FILEPROG_B9_DOUBLE_HEALTH))? 2 : 1);
    D_80385F30[ITEM_15_HEALTH_TOTAL] = MIN(sp34*8, D_80385F30[ITEM_15_HEALTH_TOTAL]);
    D_80385F30[ITEM_14_HEALTH]= MIN(D_80385F30[ITEM_15_HEALTH_TOTAL], D_80385F30[ITEM_14_HEALTH]);
    D_80385F30[ITEM_17_AIR] = MIN(VER_SELECT(3600, 3000, 0, 0), D_80385F30[ITEM_17_AIR]);
    D_80385F30[ITEM_25_MUMBO_TOKEN_TOTAL] = D_80385F30[ITEM_1C_MUMBO_TOKEN];
    D_80385F30[ITEM_16_LIFE] = MIN(0xFF, D_80385F30[ITEM_16_LIFE]);

    switch(item){
        case ITEM_D_EGGS:
            sp38 = (fileProgressFlag_get(FILEPROG_BE_CHEATO_BLUEEGGS))? 200 : 100;
            break;

        case ITEM_F_RED_FEATHER:
            sp38 = (fileProgressFlag_get(FILEPROG_BF_CHEATO_REDFEATHERS))? 100 : 50;
            break;

        case ITEM_10_GOLD_FEATHER:
            sp38 = (fileProgressFlag_get(FILEPROG_C0_CHEATO_GOLDFEATHERS))? 20 : 10;
            break;

        default:
            sp38 = 0;
            break;
    }
    if(sp38){
        D_80385F30[item] = MIN(sp38, D_80385F30[item]);
    }
    if(!no_hud){
        code_73640_printItemCount(item); // displays item on HUD
        if(item == ITEM_14_HEALTH || item == ITEM_17_AIR)
            code_73640_printItemCount(ITEM_16_LIFE);
    }

    sp3C = item_empty(item);
    if(item < 6 && sp3C)
        D_80385F30[item + ITEM_6_HOURGLASS] = 0;

    switch(item){
        case ITEM_14_HEALTH:
            if(sp3C)
                D_80385FE4 = 1;
            break;
        case ITEM_17_AIR:
            sp30 = fxairscore_time_to_count(oldVal);
            sp2C = fxairscore_time_to_count(sp28);
            if(sp3C){
                bs_checkInterrupt(0x11);
                D_80385FE4 = 1;
            }
            if(sp2C && sp30 != sp2C ){
                if(sp2C < sp30){
                    coMusicPlayer_playMusic(SFX_AIR_METER_DROPPING, 28000);
                }
                else{
                    func_8030E760(0x3e9, 1.2f, 28000);
                }
            }
            break;
        case ITEM_C_NOTE:
            sp28 = itemscore_noteScores_get(level_get());
            itemscore_noteScores_update(D_80385F30[item]);
            if(D_80385F30[item] == 100 && sp28 != 100){
                coMusicPlayer_playMusic(COMUSIC_36_100TH_NOTE_COLLECTED, 20000);
                item_inc(ITEM_16_LIFE);
            }
            break;
        case ITEM_26_JIGGY_TOTAL:
            D_80385F30[ITEM_2B_UNKNOWN] += diff;
            break;
    }
    return D_80385F30[item];
}
s32 item_adjustByDiffWithHud(enum item_e item, s32 diff){
    // Modifies the count of an item by the diff
    // Displays the HUD during the adjustment
    return item_adjustByDiff(item, diff, 0);
}
void func_803465E4(void){
    s32 sp54 = bs_getState();
    s32 sp50 = 0;
    s32 sp4C = level_get();
    s32 i;
    int is_underwater;
    int is_on_water_surface;
    int is_in_polluted_or_winter_water;

    if(gsworld_getUnk0() != 2) return;
    if(D_80385FE8){
        if( ncCamera_getType() != 3 // CAMERA_TYPE_3_STATIC
            && func_8028F070()
            && gsworld_getMap() != MAP_33_STUB_DEMO_INTRO_ROOM
            && gsworld_getMap() != MAP_91_FILE_SELECT
        ){
            D_80385FE0 = TRUE;
        }//L80346674
        D_80385FE8 = FALSE;
    }//L8034667C
    
    if(D_80385FE0){
        if(gctransition_done() || volatileFlag_get(VOLATILE_FLAG_0_IN_FURNACE_FUN_QUIZ)){
            if(D_80385FE4){
                item_dec(ITEM_16_LIFE);
                code_73640_printItemCount(ITEM_14_HEALTH);
            }
            D_80385FE4 = FALSE;
            sp50 = TRUE;
            D_80385FE0 = FALSE;
        }
    }
    else{//L803466E8
        if( D_80385F30[ITEM_14_HEALTH] != 0
            && D_80385F30[ITEM_14_HEALTH] < 3
            && func_80347A4C()
        ){
            sp50 = TRUE;
        }
    }//L80346710

    if(sp50){
        item_adjustByDiffWithHud(ITEM_14_HEALTH, 0);
    }

    if(sp54 == BS_24_FLY || sp54 == BS_23_FLY_ENTER){
        item_adjustByDiffWithHud(ITEM_F_RED_FEATHER, 0);
    }

    if(!func_8028EC04() && func_8028F070()){
        if(level_get() != LEVEL_2_TREASURE_TROVE_COVE || !levelSpecificFlags_get(LEVEL_FLAG_5_TTC_UNKNOWN)){
            is_underwater = (player_getWaterState() == BSWATERGROUP_2_UNDERWATER);
            is_on_water_surface = (player_getWaterState() == BSWATERGROUP_1_SURFACE);
            is_in_polluted_or_winter_water = ((level_get() == LEVEL_9_RUSTY_BUCKET_BAY) || (gsworld_getMap() == MAP_46_CCW_WINTER));
            if( is_in_polluted_or_winter_water && (is_underwater || is_on_water_surface)){ //L803467EC
                D_80385FEC = 2.0f;
            }
            else{//L80346804
                D_80385FEC = MAX(0.0, D_80385FEC - time_getDelta());
            }//L80346870
            if( (!is_in_polluted_or_winter_water && is_underwater) || (is_in_polluted_or_winter_water && is_on_water_surface) ){//L80346894
                item_adjustByDiffWithHud(ITEM_17_AIR, (s32)((f64)((-time_getDelta())*(float)(FRAMERATE))*1.1));
            }
            else{ 
                if(is_in_polluted_or_winter_water && is_underwater){//L803468D8
                    item_adjustByDiffWithHud(ITEM_17_AIR, (s32)(f64)((-time_getDelta()*(float)(FRAMERATE))*2.1));
                }//L80346930
                if(!is_in_polluted_or_winter_water || D_80385FEC == 0.0f){
                    if(!D_80385FE4 && D_80385F30[ITEM_17_AIR] < VER_SELECT(3600, 3000, 0, 0)){
                        item_adjustByDiffWithHud(ITEM_17_AIR, (s32)(((time_getDelta()*(float)(FRAMERATE))*100.0)*1.1));
                        D_80385F30[ITEM_17_AIR] = MIN(D_80385F30[ITEM_17_AIR], VER_SELECT(3600, 3000, 0, 0));
                    }
                }
            }
        }//L803469E4
    }//L803469E4

    if(!volatileFlag_get(VOLATILE_FLAG_BF)){
        for(i = 0; i < 6; i++){
            if(D_80385F30[ITEM_6_HOURGLASS + i]){
                func_80345EB0(ITEM_0_HOURGLASS_TIMER + i);
            }
        }
    }//L80346A2C

    if( getGameMode() != GAME_MODE_4_PAUSED
        && func_8028F070()
    ){
        if(sp4C == LEVEL_C_BOSS)
            sp4C = LEVEL_6_LAIR;
        if(sp4C > 0  && sp4C < 0xC && gsworld_getMap() != MAP_91_FILE_SELECT){
            sItemscoreTimeScores[sp4C] = MAX(1.0, MIN(65535.0, sItemscoreTimeScores[sp4C] + time_getDelta()));
        }
    }//L80346B6C

    if((globalTimer_getTime() & 7) == 6){
        if(!volatileflag_func_80320708() || !volatileflag_stub2()){
            D_80385F30[randi2(0, 0x2C)] = 1;
            sItemscoreNoteScores[randi2(0, 0xE)] = 1;
            sItemscoreTimeScores[randi2(0, 0xE)] = 1.0f;
        }
    }
}
void func_80346C10(enum bs_e *retVal, enum bs_e fail_state, enum bs_e success_state, enum item_e item_id, int use_item){
    if(item_empty(item_id)){
        item_adjustByDiffWithHud(item_id, 0);
        coMusicPlayer_playMusic(COMUSIC_2C_BUZZER, 22000);
        if(fail_state != -1){
            *retVal = fail_state;
        }
    }
    else{
        if(use_item){
            item_dec(item_id);
        }
        if(success_state != -1)
            *retVal = success_state;
    }
}
s32 fxairscore_time_to_count(s32 time) {
    s32 minutes;
    s32 var_v0;

    var_v0 = (time != 0) ? 1 : 0;
    minutes = (((s32) (6*time) / 60) / 60) + var_v0;
    return MIN(6, minutes);
}
s32 can_beak_bomb(void){
    return ability_hasLearned(ABILITY_1_BEAK_BOMB);
}
s32 can_beak_barge(void){
    return ability_hasLearned(ABILITY_0_BARGE);
}
s32 can_beak_bust(void){
    return ability_hasLearned(ABILITY_2_BEAK_BUSTER);
}
s32 can_claw(void){ 
    return ability_hasLearned(ABILITY_4_CLAW_SWIPE);
}
s32 can_egg(void){ 
    return ability_hasLearned(ABILITY_6_EGGS);
}
bool can_feathery_flap(void){
    return baflag_isFalse(BA_FLAG_12_HAS_FLAPPED) 
        && baflag_isFalse(BA_FLAG_5_HAS_PECKED) 
        && ability_hasLearned(ABILITY_7_FEATHERY_FLAP);
}
s32 can_flap_flip(void){
    return ability_hasLearned(ABILITY_8_FLAP_FLIP);
}
s32 can_control_jump_height(void){
    return ability_hasLearned(ABILITY_A_HOLD_A_JUMP_HIGHER);
}
bool can_peck(void){
    return baflag_isFalse(BA_FLAG_5_HAS_PECKED)
        && baflag_isFalse(BA_FLAG_12_HAS_FLAPPED)
        && ability_hasLearned(ABILITY_B_RATATAT_RAP);
}
s32 can_roll(void){
    return ability_hasLearned(ABILITY_C_ROLL);
}
s32 can_trot(void){
    return ability_hasLearned(ABILITY_10_TALON_TROT);
}
s32 can_wonderwing(void){
    return ability_hasLearned(ABILITY_12_WONDERWING);
}
bool player_isOnDangerousGround(void){
    return baflag_isTrue(BA_FLAG_13_TOUCHING_DANGEROUS_GROUND);
}
bool player_isSliding(void){
    return stateTimer_isActive(STATE_TIMER_5_UNKNOWN) 
        || 1.0 == get_slope_timer();
}
bool player_shouldSlideTrot(void){
    return stateTimer_isActive(STATE_TIMER_6_UNKNOWN)
        || (1.0 == get_slope_timer() && func_80294610(0x40));
}
bool player_shouldFall(void){
    return (60.0f < playerPosition_getY() - func_80294438());
}
bool func_8028B254(s32 arg0) {
    return (player_isStable() || (baphysics_get_vertical_velocity() < 0.0f && (playerPosition_getY() - func_80294438()) < (f32) arg0));
}
bool func_8028B4C4(void){
    return 135.0f < mlAbsF(mlDiffDegF(yaw_getIdeal(), yaw_get()));
}







extern f32 func_802E4B38(void);

void baanim_80289F30(void);

#define BAANIM_BIGHEAD 0x4
#define BAANIM_SMALLHEAD 0x8
#define BAANIM_LONGBODY 0x10
#define BAANIM_BIGKAZOOIEHEAD 0x20
#define BAANIM_BIGWINGS 0x40
#define BAANIM_WISHYWASHY 0x80

/* .data */
f32 D_803635E0[3] = {0.0f, 5.0f, 0.0f};
s32 D_803635EC[7] = { //bottles bonus modification
    BAANIM_BIGHEAD, 
    0x2 | 0x1, 
    BAANIM_BIGWINGS | BAANIM_BIGKAZOOIEHEAD, 
    BAANIM_LONGBODY | BAANIM_SMALLHEAD, 
    BAANIM_LONGBODY | BAANIM_SMALLHEAD | 0x2 | 0x1,
    BAANIM_BIGWINGS | BAANIM_BIGKAZOOIEHEAD | BAANIM_BIGHEAD | 0x2 | 0x1, 
    BAANIM_WISHYWASHY
};

/* .bss */
AnimCtrl *playerAnimCtrl;
s32 baAnimState;
f32 baAnimMinDuration;
f32 baAnimMaxDuration;
struct {
    f32 velocity_min; //velocity_min
    f32 velocity_max; //velocity_max
    f32 duration_min; //duration_min
    f32 duration_max; //duration_max
    f32 duration_scale; //duration_scale
    u8  scalable_duration; //scalable_duration
}baAnimScale;
void (*baAnimModifyFunction)(s32, s32);

/* .code */

void __baanim_setUpdateType(enum baanim_update_type_e arg0){
    baAnimState = arg0;
}
void __baanim_update_scaleToHorizontalVelocity(void) {
    f32 velocity[3];
    f32 temp_f12;
    f32 scale;
    
    scale = (baAnimScale.scalable_duration != 0) ? baAnimScale.duration_scale : 1.0f;
    baphysics_get_velocity(velocity);
    temp_f12 = ml_mapRange_f(sqrtf(velocity[0]*velocity[0] + velocity[2] * velocity[2]), baAnimScale.velocity_min, baAnimScale.velocity_max, baAnimScale.duration_min * scale, baAnimScale.duration_max * scale);
    anctrl_setDuration(playerAnimCtrl, ml_clamp_f(temp_f12, baAnimMinDuration, baAnimMaxDuration));
    anctrl_update(playerAnimCtrl);
}
void __baanim_update_scaleToVerticalVelocity(void) {
    anctrl_setDuration(playerAnimCtrl, ml_clamp_f(ml_mapRange_f(mlAbsF(baphysics_get_vertical_velocity()), baAnimScale.velocity_min, baAnimScale.velocity_max, baAnimScale.duration_min, baAnimScale.duration_max), baAnimMinDuration, baAnimMaxDuration));
    anctrl_update(playerAnimCtrl);
}
void baAnim_update(void){
    switch(baAnimState){
        case BAANIM_UPDATE_2_SCALE_HORZ:
            __baanim_update_scaleToHorizontalVelocity();
            break;
        
        case BAANIM_UPDATE_3_SCALE_VERT:
            __baanim_update_scaleToVerticalVelocity();
            break;

        case BAANIM_UPDATE_1_NORMAL:
            anctrl_update(playerAnimCtrl);
            break;

        case BAANIM_UPDATE_0_NONE:
            break;
    }
}
void baanim_setDurationRange(f32 min, f32 max){
    baAnimMinDuration = min;
    baAnimMaxDuration = max;
}
void baanim_setVelocityMapRanges(f32 vel_min, f32 vel_max, f32 dur_slowest, f32 dur_fastest){
    baAnimScale.velocity_min = vel_min;
    baAnimScale.velocity_max = vel_max;
    baAnimScale.duration_min = dur_slowest;
    baAnimScale.duration_max = dur_fastest;
    baAnimScale.scalable_duration = FALSE;
}
void baanim_scaleDuration(f32 arg0){
    baAnimScale.duration_scale = arg0;
    baAnimScale.scalable_duration = TRUE;
}
void baanim_setUpdateType(enum baanim_update_type_e arg0){
    __baanim_setUpdateType(arg0);
}
AnimCtrl *baanim_getAnimCtrlPtr(void){
    return playerAnimCtrl;
}
f32 baanim_getTimer(void){
    return anctrl_getAnimTimer(playerAnimCtrl);
}
bool baanim_isAt(f32 time){
    return anctrl_isAt(playerAnimCtrl, time);
}
bool baanim_isStopped(void){
    return anctrl_isStopped(playerAnimCtrl);
}
void baanim_playForDuration_loopSmooth(enum asset_e anim_id, f32 duration){
    anctrl_reset(playerAnimCtrl);
    anctrl_setIndex(playerAnimCtrl, anim_id);
    anctrl_setDuration(playerAnimCtrl, duration);
    anctrl_setPlaybackType(playerAnimCtrl, ANIMCTRL_LOOP);
    anctrl_start(playerAnimCtrl, "baanim.c", 0x188);
}
void baanim_playForDuration_loop(enum asset_e anim_id, f32 duration){
    anctrl_reset(playerAnimCtrl);
    anctrl_setSmoothTransition(playerAnimCtrl, FALSE);
    anctrl_setIndex(playerAnimCtrl, anim_id);
    anctrl_setDuration(playerAnimCtrl, duration);
    anctrl_setPlaybackType(playerAnimCtrl, ANIMCTRL_LOOP);
    anctrl_start(playerAnimCtrl, "baanim.c", 0x193);
}
void baanim_playForDuration_once(enum asset_e anim_id, f32 duration){
    anctrl_reset(playerAnimCtrl);
    anctrl_setIndex(playerAnimCtrl, anim_id);
    anctrl_setDuration(playerAnimCtrl, duration);
    anctrl_setPlaybackType(playerAnimCtrl, ANIMCTRL_ONCE);
    anctrl_start(playerAnimCtrl, "baanim.c", 0x1a8);
}
void baanim_playForDuration_onceStartingAt(enum asset_e anim_id, f32 duration, f32 start_position){
    anctrl_reset(playerAnimCtrl);
    anctrl_setIndex(playerAnimCtrl, anim_id);
    anctrl_setDuration(playerAnimCtrl, duration);
    anctrl_setStart(playerAnimCtrl, start_position);
    anctrl_setPlaybackType(playerAnimCtrl, ANIMCTRL_ONCE);
    anctrl_start(playerAnimCtrl, "baanim.c", 0x1b3);
}
void baanim_playForDuration_onceSmooth(enum asset_e anim_id, f32 duration){
    anctrl_reset(playerAnimCtrl);
    anctrl_setSmoothTransition(playerAnimCtrl, FALSE);
    anctrl_setIndex(playerAnimCtrl, anim_id);
    anctrl_setDuration(playerAnimCtrl, duration);
    anctrl_setPlaybackType(playerAnimCtrl, ANIMCTRL_ONCE);
    anctrl_start(playerAnimCtrl, "baanim.c", 0x1bd);
}
void baanim_setEnd(f32 end_position){
    anctrl_setSubRange(playerAnimCtrl, 0.0f, end_position);
    anctrl_setPlaybackType(playerAnimCtrl, ANIMCTRL_ONCE);
}
void baanim_setEndAndDuration(f32 end_position, f32 duration){
    anctrl_setSubRange(playerAnimCtrl, 0.0f, end_position);
    anctrl_setDuration(playerAnimCtrl, duration);
    anctrl_setPlaybackType(playerAnimCtrl, ANIMCTRL_ONCE);
}
void baanim_playForDuration_loopStartingAt(enum asset_e anim_id, f32 duration, f32 start_position){
    anctrl_reset(playerAnimCtrl);
    anctrl_setIndex(playerAnimCtrl, anim_id);
    anctrl_setDuration(playerAnimCtrl, duration);
    anctrl_setStart(playerAnimCtrl, start_position);
    anctrl_setPlaybackType(playerAnimCtrl, ANIMCTRL_LOOP);
    anctrl_start(playerAnimCtrl, "baanim.c", 0x19e);
}
f32 D_8037C4FC,D_8037C500;struct{u8 state;f32 start_position[3],end_position[3],duration,elapsed_time;}baphysics_goto;
void baphysics_set_type(BaPhysicsType arg0){
    if((arg0 == BA_PHYSICS_TRANSFORM) && (arg0 != baphysics_type)){
        D_8037C4FC = s_next_position[1];
        D_8037C500 = 0.0f;
    }
    if(arg0 == BA_PHYSICS_GOTO){
        baphysics_goto.state = 1;
    }
    baphysics_type = arg0;
}
void __baphysics_update_goto(void){
    f32 sp2C;

    switch(baphysics_goto.state){
        case 0: //L80297628
            break;
        case 1: //L802974E8
            baphysics_goto.state = 2;
            playerPosition_get(baphysics_goto.start_position);
            baphysics_goto.elapsed_time = 0.0f;
            baphysics_set_velocity(0);
            break;
        case 2: //L80297510
            baphysics_goto.elapsed_time += time_getDelta();
            sp2C = ml_map_f(baphysics_goto.elapsed_time, 0.0f, baphysics_goto.duration, 0.0f, 1.0f);
            ml_vec3f_copy(s_player_velocity, s_next_position);
            s_next_position[0] = ml_interpolate_f(sp2C, baphysics_goto.start_position[0], baphysics_goto.end_position[0]);
            s_next_position[1] = ml_interpolate_f(sp2C, baphysics_goto.start_position[1], baphysics_goto.end_position[1]);
            s_next_position[2] = ml_interpolate_f(sp2C, baphysics_goto.start_position[2], baphysics_goto.end_position[2]);
            ml_vec3f_diff_copy(s_player_velocity, s_next_position, s_player_velocity);
            ml_vec3f_scale(s_player_velocity, 1.0/time_getDelta());
            if(1.0 == sp2C){
                baphysics_set_velocity(0);
                baphysics_goto.state = 3;
            }
            break;
        case 3: //L80297628
            break;    
    }
}
void __baphysics_update_transform(void){
    f32 temp_f0;

    D_8037C500 += time_getDelta();
    temp_f0 = func_80257A44(D_8037C500, 1.2f);
    temp_f0 = ml_sin_deg(temp_f0 * 360.0f);
    s_next_position[1] = 5.0 * temp_f0 + D_8037C4FC;
}
int baphysics_goto_done(void){
    return baphysics_goto.state == 3;
}
void baphysics_set_goto_position(f32 src[3]) { \
    ml_vec3f_copy(baphysics_goto.end_position, src);
}
void baphysics_set_goto_duration(f32 arg0){
    baphysics_goto.duration = arg0;
}
void baphysics_set_target_velocity(f32 src[3]){
    if(src)
        ml_vec3f_copy(baphysics_target_velocity, src);
    else
        ml_vec3f_clear(baphysics_target_velocity);
}
void __baphysics_update_climb(void){
    f32 sp34[3];
    f32 sp28[3];

    climb_getBottom(sp28);
    s_next_position[0] = sp28[0];
    s_next_position[2] = sp28[2];
    func_80256E24(sp34, 0.0f, yaw_get(), 0.0f, 0.0f, -climb_getRadius());

    s_player_velocity[2] = 0.0f;
    s_next_position[0] += sp34[0];\
    s_next_position[1] += sp34[1];\
    s_next_position[2] += sp34[2];

    
    s_player_velocity[0] = baphysics_target_velocity[0] = baphysics_target_velocity[2] =  s_player_velocity[2];
    __baphysics_update_no_gravity();
}
void func_8029737C(void){
    s_delta_position[0] = s_player_velocity[0];
    s_delta_position[1] = s_player_velocity[1];
    s_delta_position[2] = s_player_velocity[2];
    ml_vec3f_scale(s_delta_position, time_getDelta());
    s_next_position[0] += s_delta_position[0];
    s_next_position[1] += s_delta_position[1];
    s_next_position[2] += s_delta_position[2];
}
void func_8029740C(void){
    s_delta_position[0] = s_player_velocity[0];
    s_delta_position[1] = s_player_velocity[1];
    s_delta_position[2] = s_player_velocity[2];
    ml_vec3f_clear(s_player_velocity);
    ml_vec3f_scale(s_delta_position, time_getDelta());
    s_next_position[0] += s_delta_position[0];
    s_next_position[1] += s_delta_position[1];
    s_next_position[2] += s_delta_position[2];
}
void baphysics_set_target_horizontal_velocity(f32 arg0){
    baphysics_target_horizontal_velocity = arg0;
}
void baphysics_set_target_yaw(f32 arg0){
    baphysics_target_yaw = mlNormalizeAngle(arg0);
}
void baphysics_set_vertical_velocity(f32 arg0){
    s_player_velocity[1] = arg0;
}
void baphysics_set_horizontal_velocity(f32 yaw, f32 magnitude) { \
    func_80256D0C(0.0f, yaw, 0.0f, 0.0f, magnitude, &s_player_velocity[0], &s_player_velocity[1], &s_player_velocity[2]);
}
void baphysics_set_velocity(f32 src[3]){
    if(src)
        ml_vec3f_copy(s_player_velocity, src);
    else
        ml_vec3f_clear(s_player_velocity);
}
f32 baphysics_get_gravity(void){
    return s_gravity;
}
BaPhysicsType baphysics_get_type(void){
    return baphysics_type;
}
f32 baphysics_get_target_horizontal_velocity(void){
    return baphysics_target_horizontal_velocity;
}
f32 baphysics_get_target_vertical_velocity(void){
    return baphysics_target_velocity[1];
}
f32 baphysics_get_target_yaw(void){
    return baphysics_target_yaw;
}
void baphysics_get_velocity(f32 dst[3]){
    ml_vec3f_copy(dst, s_player_velocity);
}
f32 baphysics_get_vertical_velocity(void){
    return s_player_velocity[1];
}
f32 baphysics_get_horizontal_velocity(void){
    return sqrtf(s_player_velocity[0]*s_player_velocity[0] + s_player_velocity[2]*s_player_velocity[2]);
}
f32 baphysics_get_horizontal_velocity_percentage(void){
    f32 horz_vel;
    f32 target_vel;
    f32 temp_f12;

    horz_vel = baphysics_get_horizontal_velocity();
    target_vel = baphysics_get_target_horizontal_velocity();
    
    if(horz_vel < target_vel){
        temp_f12 = horz_vel/target_vel;
    }
    else{
        temp_f12 = 1.0f;
    }
    return temp_f12;
}
void baphysics_reset(void){
    baphysics_reset_gravity();
    baphysics_reset_terminal_velocity();
}
void baphysics_reset_horizontal_velocity(void){
    baphysics_set_target_horizontal_velocity(0.0f);
    s_player_velocity[0] = s_player_velocity[2] = 0.0f;
}
void baphysics_reset_gravity(void){
    baphysics_set_gravity(baphysics_default_gravity);
}
void baphysics_reset_terminal_velocity(void){
    baphysics_set_terminal_velocity(baphysics_default_terminal_velocity);
}
void baphysics_set_acceleration(f32 arg0){
    baphysics_acceleration = arg0;
}
void baphysics_set_gravity(f32 arg0){
    s_gravity = arg0;
}
void baphysics_set_terminal_velocity(f32 arg0){
    s_terminal_velocity = arg0;
}
int baphysics_is_slower_than(f32 arg0){
    return s_player_velocity[0]*s_player_velocity[0] + s_player_velocity[2]*s_player_velocity[2] <= (arg0*arg0);
}
s32 D_8037D160,D_8037D164,D_8037D168,currentInterrupt,interruptResponse;
void bs_clearState(void) {
    D_8037D160 = 0;
    D_8037D164 = 0;
    D_8037D168 = 0;
}
void bs_setState(s32 state_id) {

    if (state_id == 0) {
        return;
    }
    
    D_8037D168 = state_id;
    if (bsList_getEndMethod(D_8037D164) != NULL) {
        bsList_getEndMethod(D_8037D164)();
    }

    
    D_8037D160 = D_8037D164;
    D_8037D164 = D_8037D168;
    D_8037D168 = 0;

    if (bsList_getInitMethod(D_8037D164) != NULL) {
        bsList_getInitMethod(D_8037D164)();
    }
}
s32 bs_getPrevState(void) {
    return D_8037D160;
}
s32 bs_getState(void) {
    return D_8037D164;
}
s32 bs_getNextState(void) {
    return D_8037D168;
}
void bs_updateState(void) {
    if (bsList_getUpdateMethod(D_8037D164) != NULL) {
        bsList_getUpdateMethod(D_8037D164)();
    }
}
s32 bs_checkInterrupt(enum bs_interrupt_e interruptId) {
    currentInterrupt = interruptId;
    interruptResponse = 0;

    if (bsList_getInterruptMethod(D_8037D164) != NULL) {
        bsList_getInterruptMethod(D_8037D164)();
    }

    return interruptResponse;
}
void bs_setInterruptResponse(s32 response) {
    interruptResponse = response;
}
enum bs_interrupt_e bs_getInterruptType(void) {
    return currentInterrupt;
}




extern f32 bastick_getX(void);

void func_8029957C(s32 arg0);

/* .bss*/
s32 D_8037C6B0;
f32 D_8037C6B4;

/* .code */

void func_8029932C(f32 arg0){
    D_8037C6B4 = arg0;
}
void func_80299338(void){
    f32 stickX = bastick_getX();
    f32 d_yaw_deg;
    d_yaw_deg =(0.03 < (f64)mlAbsF(stickX)) ? ml_mapAbsRange_f(stickX, 0.0f, 1.0f, 1.0f, 6.0f) : 0.0f;
    yaw_setIdeal(yaw_getIdeal() + d_yaw_deg);
}
void func_802993C8(void){
    switch(D_8037C6B0){
        case 1://802993F8
            if(bastick_distance() != 0.0f){
                yaw_setIdeal(bastick_getAngleRelativeToBanjo());
            }
            yaw_update();
            break;
        case 5://80299438
            if(bastick_distance() != 0.0f){
                yaw_setIdeal(bastick_getAngleRelativeToBanjo() + 180.0f);
            }
            yaw_update();
            break; 
        case 3://80299480
            yaw_update();
            break; 
        case 6://80299490
            func_80299338();
            yaw_update();
            break; 
        case 4://802994A8
            if(bastick_distance() != 0.0f){
                yaw_setIdeal(bastick_getAngleRelativeToBanjo());
                yaw_set(yaw_getIdeal());
            }
            yaw_update();
            break;
        case 7://802994F8
            if(bastick_distance() != 0.0f){
                f32 sp1C = bastick_getAngleRelativeToBanjo();
                f32 diff = mlDiffDegF(yaw_getIdeal(), sp1C);
                if(D_8037C6B4 <= mlAbsF(diff)){
                    yaw_setIdeal(bastick_getAngleRelativeToBanjo());
                }
            }
            yaw_update();
            break;
        case 0://8029956C
        case 2:
            break; 
    }
}
void func_8029957C(s32 arg0){
    D_8037C6B0 = arg0;
}
void func_80299594(s32 arg0, f32 arg1){
    f32 sp2C[3];
    f32 sp20[3];
    func_80294480(sp2C);
    if(arg0){
        func_8025901C(mlNormalizeAngle(yaw_get() + 180.0f), sp2C, sp20, arg1);
    } else {
        func_8025901C(yaw_get(), sp2C, sp20, arg1);
    }
    pitch_setIdeal(sp20[0]);
    roll_setIdeal(sp20[2]);
}
void func_80299628(s32 arg0){
    func_80299594(arg0, 1.0f);
}





extern f32 func_802944A8(void);

/* .bss */
f32 D_8037C2A0[3]; //recoil_target_position
f32 D_8037C2B0[3]; //talk_target_position
f32 D_8037C2C0[3]; //throw_target_position
f32 s_turbo_duration;
enum transformation_e D_8037C2D0;
f32 D_8037C2D8[3];
f32 D_8037C2E4;
enum asset_e D_8037C2E8;
u8 D_8037C2EC;
u8 D_8037C2ED;

struct{
    f32 unk0;
    f32 unk4;
    u8 unk8;
}D_8037C2F0;

/* .code */

f32 get_slope_timer(void){
    return D_8037C2E4 * (f64)1;
}
void func_80294BDC(void) {
    BKCollisionTriangle *temp_v0;
    f32 sp30;
    f32 sp2C;
    f32 sp28;
    s32 sp24;

    sp28 = time_getDelta();
    sp2C = func_802944A8();
    sp24 = func_80294660();
    if ((gsworld_getMap() == MAP_34_RBB_ENGINE_ROOM) && ((sp24 * 0x10) < 0)) {
        D_8037C2ED = 1;
    }
    if (D_8037C2ED != 0) {
        D_8037C2E4 = (sp2C > 35.0f) ? 1.0f : 0.0f;
    } else {
        sp30 = ml_map_f(sp2C, 20.0f, 60.0f, 0.6f, 1.3f);
        if (!func_80294548() && !(sp24 & 0x50)) {
            temp_v0 = func_802946F0();
            if (temp_v0) {
                if (temp_v0->flags & 0x50) {
                    sp24 = temp_v0->flags;
                }
            }
        }
        if (gsworld_getMap() == MAP_C_MM_TICKERS_TOWER) {
            sp28 *= 2.0;
        }
        if ((sp24 & 0x50) && !player_inWater()) {
            D_8037C2E4 = ml_min_f((sp28 * sp30) + D_8037C2E4, 1.0f);
        } else {
            D_8037C2E4 = 0.0f;
        }
        if (D_8037C2E4 == 1.0) {
            if (sp24 & 0x10) {
                stateTimer_set(STATE_TIMER_5_UNKNOWN, 0.18f);
            } else if (sp24 & 0x40) {
                stateTimer_set(STATE_TIMER_6_UNKNOWN, 0.18f);
            }
        }
    }
    D_8037C2ED = 0;
}
struct {
    f32 zone_position;
    s32 zone;
    f32 zone_markers[5];
    f32 value[2];
    f32 angle;
    f32 distance;
    s32 zeroed_count;
    s32 nonzero_count;
    u8  locked_at_zero;
} bastick;

/*.code */

f32 bastick_calculateZonePosition(f32 arg0, f32 arg1, f32 arg2){
    return (arg0 - arg1)/(arg2 - arg1);
}
void bastick_updateZone(void) {
    s32 i;

    if (bastick.distance <= bastick.zone_markers[0]) {
        bastick.zone = 0;
        bastick.zone_position = 0.0f;
        return;
    }

    if ((bastick.zone_markers[0] < bastick.distance) && (bastick.distance <= bastick.zone_markers[1])) {
        bastick.zone = 1;
        bastick.zone_position = bastick_calculateZonePosition(bastick.distance, bastick.zone_markers[0], bastick.zone_markers[1]);
        return;
    }
    if ((bastick.zone_markers[1] < bastick.distance) && (bastick.distance <= bastick.zone_markers[2])) {
        bastick.zone = 2;
        bastick.zone_position = bastick_calculateZonePosition(bastick.distance, bastick.zone_markers[1], bastick.zone_markers[2]);
        return;
    }
    if ((bastick.zone_markers[2] < bastick.distance) && (bastick.distance <= bastick.zone_markers[3])) {
        bastick.zone = 3;
        bastick.zone_position = bastick_calculateZonePosition(bastick.distance, bastick.zone_markers[2], bastick.zone_markers[3]);
        return;
    }
    if ((bastick.zone_markers[3] < bastick.distance) && (bastick.distance <= bastick.zone_markers[4])) {
        bastick.zone = 4;
        bastick.zone_position = bastick_calculateZonePosition(bastick.distance, bastick.zone_markers[3], bastick.zone_markers[4]);
        return;
    }
}
void bastick_resetZones(void) {
    bastick_setZoneMax(0, 0.12f);
    bastick_setZoneMax(1, 0.2f);
    bastick_setZoneMax(2, 0.5f);
    bastick_setZoneMax(3, 0.75f);
    bastick_setZoneMax(4, 1.0f);
}
void bastick_reset(void) {
    bastick.value[0] = bastick.value[1] = bastick.distance = bastick.angle = bastick.zone_position = 0.0f;
    bastick.locked_at_zero = 0;
    bastick.nonzero_count = 0;
    bastick.zeroed_count = 0;
    bastick.zone = 0;
    bastick_resetZones();
}
f32 bastick_getX(void){
    return bastick.value[0];
}
f32 bastick_getY(void){
    return bastick.value[1];
}
f32 bastick_distance(void){
    return bastick.distance;
}
f32 bastick_getAngle(void){
    return bastick.angle;
}
s32 bastick_getZone(void){
    return bastick.zone;
}
f32 bastick_getZonePosition(void){
    return bastick.zone_position;
}
void bastick_setZoneMax(s32 zone_id, f32 value){
    bastick.zone_markers[zone_id] = value;
}
BK_API void bk_raw_axes(f32 x,f32 y){bastick.value[0]=ml_clamp_f(x,-1,1);bastick.value[1]=ml_clamp_f(y,-1,1);}
void bk_set_stick(f32 amount,f32 angle){bastick.distance=amount;bastick.angle=angle;bastick.value[0]=sinf(angle*.01745329252f)*amount;bastick.value[1]=cosf(angle*.01745329252f)*amount;bastick_updateZone();}
