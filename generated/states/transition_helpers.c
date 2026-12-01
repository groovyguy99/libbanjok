#include "state_shim.h"


















typedef struct {
    s16 state_id;
    s16 anim_id;
    f32 anim_duration;
} Struct_core2_13FC0;

enum bs_14420_e{
    BS14420_0_TERMITE,
    BS14420_1_PUMPKIN,
    BS14420_2_CROC,
    BS14420_3_WALRUS,
    BS14420_4_WATER_SURFACE,
    BS14420_5_UNDERWATER,

    BS14420_7_FLY = 0x7,
    BS14420_8_TROT,
    BS14420_9_LONGLEG,
    BS14420_A_WALRUS_SLED,
    BS14420_B_BEE,
    BS14420_C_CLIMB,
    BS14420_D_WONDERWING
};

/* .data */ 
s32 D_80364620 = 0;

s16 D_80364624[14] = {
    BS_35_ANT_IDLE,
    BS_48_PUMPKIN_IDLE,
    BS_5E_CROC_IDLE,
    BS_67_WALRUS_IDLE,
    BS_2D_SWIM_IDLE,
    BS_2B_DIVE_IDLE,
    BS_1_IDLE,
    BS_24_FLY,
    BS_15_BTROT_IDLE,
    BS_26_LONGLEG_IDLE,
    BS_7D_WALRUS_SLED,
    BS_85_BEE_IDLE,
    BS_4F_CLIMB_IDLE,
    BS_1B_WONDERWING_IDLE
};

u8 D_80364640[14] = {
    TRUE,
    TRUE,
    TRUE,
    TRUE,
    FALSE,
    FALSE,
    TRUE,
    FALSE,
    TRUE,
    TRUE,
    TRUE,
    TRUE,
    FALSE,
    TRUE
};

Struct_core2_13FC0 D_80364650[14] = {
    {BS_92_ANT_DRONE,             ASSET_5F_ANIM_BSANT_WALK,       0.4f},
    {BS_93_PUMPKIN_DRONE,         ASSET_A0_ANIM_BSPUMPKIN_WALK,   0.4f},
    {BS_94_CROC_DRONE,            ASSET_E0_ANIM_BSCROC_WALK,      0.6f},
    {BS_95_WALRUS_DRONE,          ASSET_120_ANIM_BSWALRUS_WALK,   0.7f},
    {BS_96_SWIM_DRONE,            ASSET_39_ANIM_BSSWIM_MOVE,      0.8f},
    {BS_97_DIVE_DRONE,            ASSET_71_ANIM_BSSWIM_DIVE_SLOW, 0.75f},
    {BS_98_WALK_DRONE,            ASSET_3_ANIM_BSWALK,            0.43f},
    {BS_99_BFLY_DRONE,            ASSET_38_ANIM_BSBFLY,           0.62f},
    {BS_9A_BTROT_DRONE,           ASSET_15_ANIM_BSBTROT_WALK,     0.53f},
    {BS_9B_LONGLEG_DRONE,         ASSET_42_ANIM_BSLONGLEG_WALK,   0.8f},
    {BS_9C_WALRUS_SLED_DRONE,     ASSET_19E_ANIM_BSWALRUS_SLED,   0.8f},
    {BS_9D_BEE_DRONE,             ASSET_1DC_ANIM_BEE_FLY,         0.38f},
    {BS_98_WALK_DRONE,            ASSET_3_ANIM_BSWALK,            0.43f},
    {BS_A4_WONDERWING_DRONE,      ASSET_11_ANIM_BSWHIRL_WALK,     0.53f}
};

Struct_core2_13FC0 D_803646C0[14] = {
    {BS_92_ANT_DRONE,             ASSET_5E_ANIM_BSANT_IDLE,        1.2f},
    {BS_93_PUMPKIN_DRONE,         ASSET_A0_ANIM_BSPUMPKIN_WALK,    0.8f},
    {BS_94_CROC_DRONE,            ASSET_E1_ANIM_BSCROC_IDLE,       1.0f},
    {BS_95_WALRUS_DRONE,          ASSET_11F_ANIM_BSWALRUS_IDLE,    4.0f},
    {BS_96_SWIM_DRONE,            ASSET_57_ANIM_BSSWIM_IDLE,       1.2f},
    {BS_97_DIVE_DRONE,            ASSET_70_ANIM_BSSWIM_DIVE_IDLE,  2.0f},
    {BS_98_WALK_DRONE,            ASSET_19B_ANIM_UNKNOWN,          4.5f},
    {BS_99_BFLY_DRONE,            ASSET_38_ANIM_BSBFLY,            0.62f},
    {BS_9A_BTROT_DRONE,           ASSET_26_ANIM_BSBTROT_IDLE,      1.2f},
    {BS_9B_LONGLEG_DRONE,         ASSET_41_ANIM_BSLONGLEG_IDLE,    1.0f},
    {BS_9C_WALRUS_SLED_DRONE,     ASSET_19E_ANIM_BSWALRUS_SLED,    0.8f},
    {BS_9D_BEE_DRONE,             ASSET_1DE_ANIM_BEE_IDLE,         3.0f},
    {BS_98_WALK_DRONE,            ASSET_B2_ANIM_BSCLIMB_IDLE_2,    2.64f},
    {BS_A4_WONDERWING_DRONE,      ASSET_23_ANIM_BSWONDERWING_IDLE, 1.0f}
};

Struct_core2_13FC0 D_80364730[14] = {
    {BS_92_ANT_DRONE,             ASSET_5E_ANIM_BSANT_IDLE,        1.2f},
    {BS_93_PUMPKIN_DRONE,         ASSET_A0_ANIM_BSPUMPKIN_WALK,    0.8f},
    {BS_94_CROC_DRONE,            ASSET_E1_ANIM_BSCROC_IDLE,       1.0f},
    {BS_95_WALRUS_DRONE,          ASSET_11F_ANIM_BSWALRUS_IDLE,    4.0f},
    {BS_96_SWIM_DRONE,            ASSET_57_ANIM_BSSWIM_IDLE,       1.2f},
    {BS_97_DIVE_DRONE,            ASSET_70_ANIM_BSSWIM_DIVE_IDLE,  2.0f},
    {BS_98_WALK_DRONE,            ASSET_19B_ANIM_UNKNOWN,          4.5f},
    {BS_99_BFLY_DRONE,            ASSET_38_ANIM_BSBFLY,            0.62f},
    {BS_9A_BTROT_DRONE,           ASSET_26_ANIM_BSBTROT_IDLE,      1.2f},
    {BS_9B_LONGLEG_DRONE,         ASSET_41_ANIM_BSLONGLEG_IDLE,    1.0f},
    {BS_9C_WALRUS_SLED_DRONE,     ASSET_19E_ANIM_BSWALRUS_SLED,    0.8f},
    {BS_9D_BEE_DRONE,             ASSET_1DE_ANIM_BEE_IDLE,         3.0f},
    {BS_98_WALK_DRONE,            ASSET_B2_ANIM_BSCLIMB_IDLE_2,    2.64f},
    {BS_A4_WONDERWING_DRONE,      ASSET_23_ANIM_BSWONDERWING_IDLE, 1.0f}
};

Struct_core2_13FC0 D_803647A0[14] = {
    {BS_92_ANT_DRONE,              ASSET_5E_ANIM_BSANT_IDLE,        1.2f},
    {BS_93_PUMPKIN_DRONE,          ASSET_A0_ANIM_BSPUMPKIN_WALK,    0.8f},
    {BS_94_CROC_DRONE,             ASSET_E1_ANIM_BSCROC_IDLE,       1.0f},
    {BS_95_WALRUS_DRONE,           ASSET_11F_ANIM_BSWALRUS_IDLE,    4.0f},
    {BS_96_SWIM_DRONE,             ASSET_57_ANIM_BSSWIM_IDLE,       1.2f},
    {BS_97_DIVE_DRONE,             ASSET_70_ANIM_BSSWIM_DIVE_IDLE,  2.0f},
    {BS_98_WALK_DRONE,             ASSET_6F_ANIM_BSSTAND_IDLE,      5.5f},
    {BS_99_BFLY_DRONE,             ASSET_38_ANIM_BSBFLY,            0.62f},
    {BS_9A_BTROT_DRONE,            ASSET_26_ANIM_BSBTROT_IDLE,      1.2f},
    {BS_9B_LONGLEG_DRONE,          ASSET_41_ANIM_BSLONGLEG_IDLE,    1.0f},
    {BS_9C_WALRUS_SLED_DRONE,      ASSET_19E_ANIM_BSWALRUS_SLED,    0.8f},
    {BS_9D_BEE_DRONE,              ASSET_1DE_ANIM_BEE_IDLE,         3.0f},
    {BS_98_WALK_DRONE,             ASSET_B2_ANIM_BSCLIMB_IDLE_2,    2.64f},
    {BS_A4_WONDERWING_DRONE,       ASSET_23_ANIM_BSWONDERWING_IDLE, 1.0f}
};

Struct_core2_13FC0 D_80364810[14] = {
    {BS_8E_ANT_LOCKED,                          0,  0.0f},
    {BS_8F_PUMPKIN_LOCKED,                      0,  0.0f},
    {BS_8D_CROC_LOCKED,                         0,  0.0f},
    {BS_73_UNKNOWN,  ASSET_11F_ANIM_BSWALRUS_IDLE,  4.0f},
    {BS_77_SWIM_LOOKAT_DRONE,                   0,  0.0f},
    {BS_78_DIVE_LOOKAT_DRONE,                   0,  0.0f},
    {BS_73_UNKNOWN,  ASSET_14A_ANIM_BSREST_LISTEN, 11.4f},
    {BS_76_BFLY_LOCKED,                         0,  0.0f},
    {BS_79_BTROT_LOCKED,                        0,  0.0f},
    {BS_62_LONGLEG_LOCKED,                      0,  0.0f},
    {BS_81_WALRUS_SLED_LOCKED,                  0,  0.0f},
    {BS_6B_BEE_LOCKED,                          0,  0.0f},
    {BS_9E_CLIMB_LOCKED,                        0,  0.0f},
    {BS_A5_WONDERWING_UNKA5,                    0,  0.0f}
};

Struct_core2_13FC0 D_80364880[14] = {
    {BS_8E_ANT_LOCKED,                         0, 0.0f},
    {BS_8F_PUMPKIN_LOCKED,                     0, 0.0f},
    {BS_8D_CROC_LOCKED,                        0, 0.0f},
    {BS_74_UNKNOWN, ASSET_11F_ANIM_BSWALRUS_IDLE, 4.0f},
    {BS_77_SWIM_LOOKAT_DRONE,                  0, 0.0f},
    {BS_78_DIVE_LOOKAT_DRONE,                  0, 0.0f},
    {BS_74_UNKNOWN,   ASSET_6F_ANIM_BSSTAND_IDLE, 5.5f},
    {BS_76_BFLY_LOCKED,                        0, 0.0f},
    {BS_79_BTROT_LOCKED,                       0, 0.0f},
    {BS_62_LONGLEG_LOCKED,                     0, 0.0f},
    {BS_81_WALRUS_SLED_LOCKED,                 0, 0.0f},
    {BS_6B_BEE_LOCKED,                         0, 0.0f},
    {BS_9E_CLIMB_LOCKED,                       0, 0.0f},
    {BS_A5_WONDERWING_UNKA5,                   0, 0.0f}
};
Struct_core2_13FC0 D_803648F0[14] = {
    {BS_8E_ANT_LOCKED,                         0,  0.0f},
    {BS_8F_PUMPKIN_LOCKED,                     0,  0.0f},
    {BS_8D_CROC_LOCKED,                        0,  0.0f},
    {BS_75_UNKNOWN, ASSET_11F_ANIM_BSWALRUS_IDLE,  4.0f},
    {BS_77_SWIM_LOOKAT_DRONE,                  0,  0.0f},
    {BS_78_DIVE_LOOKAT_DRONE,                  0,  0.0f},
    {BS_75_UNKNOWN, ASSET_14A_ANIM_BSREST_LISTEN, 11.4f},
    {BS_76_BFLY_LOCKED,                        0,  0.0f},
    {BS_79_BTROT_LOCKED,                       0,  0.0f},
    {BS_62_LONGLEG_LOCKED,                     0,  0.0f},
    {BS_81_WALRUS_SLED_LOCKED,                 0,  0.0f},
    {BS_6B_BEE_LOCKED,                         0,  0.0f},
    {BS_9E_CLIMB_LOCKED,                       0,  0.0f},
    {BS_A5_WONDERWING_UNKA5,                   0,  0.0f}
};

/* .bss */
// extern struct {
//     s32 map_id;
//     s32 exit_id;
// }gVoidOutReturnLocation;
s32 gVoidOutReturnLocation[2];
u8  D_8037D1E8;

/* .code */

enum bs_e func_8029B458(void){
    enum bs_e sp1C;
    
    sp1C = bs_getState();
    switch(bsStoredState_getTransformation()){
        case TRANSFORM_2_TERMITE:
            return BS_38_ANT_FALL;

        case TRANSFORM_3_PUMPKIN:
            return BS_4B_PUMPKIN_FALL;

        case TRANSFORM_5_CROC:
            return BS_61_CROC_FALL;

        case TRANSFORM_4_WALRUS:
            if(bswalrus_inSledSet(sp1C))
                return BS_82_WALRUS_SLED_LOSE_IN_AIR;
            return BS_6A_WALRUS_FALL;

        case TRANSFORM_6_BEE:
            return BS_88_BEE_FALL;

        default:
            if(bsbtrot_inSet(sp1C))
                return BS_71_BTROT_FALL;
            return BS_2F_FALL;
    }
}
enum bs_e func_8029B504(void){
    enum bs_e sp1C;

    if(baflag_isTrue(BA_FLAG_F))
        return 0;

    baflag_set(BA_FLAG_F);
    sp1C = func_8029B458();
    if(bs_getState() != sp1C)
        return sp1C;
    return 0;

}
enum bs_e func_8029BA80(void){
    switch (bsStoredState_getTransformation())
    {
    case TRANSFORM_3_PUMPKIN:
        return BS_4B_PUMPKIN_FALL;

    case TRANSFORM_2_TERMITE:
        return BS_38_ANT_FALL;

    case TRANSFORM_5_CROC:
        return BS_61_CROC_FALL;

    case TRANSFORM_4_WALRUS:
        return BS_6A_WALRUS_FALL;

    case TRANSFORM_6_BEE:
        return BS_88_BEE_FALL;

    case TRANSFORM_1_BANJO:
    default:
        return BS_2F_FALL;
    }
}
enum bs_14420_e func_8029BAF0(void){
    enum bs_e state_id = bs_getState();
    switch (bsStoredState_getTransformation())
    {
    case TRANSFORM_3_PUMPKIN://L8029BB2C
        return BS14420_1_PUMPKIN;

    case TRANSFORM_2_TERMITE://L8029BB34
        return BS14420_0_TERMITE;

    case TRANSFORM_5_CROC://L8029BB3C
        return BS14420_2_CROC;

    case TRANSFORM_4_WALRUS://L8029BB44
        if (bswalrus_inSledSet(state_id)) {
            return BS14420_A_WALRUS_SLED;
        }
        return BS14420_3_WALRUS;

    case TRANSFORM_6_BEE://L8029BB64
        return BS14420_B_BEE;

    case TRANSFORM_1_BANJO://L8029BB6C
    default:
        if (bsclimb_inSet(state_id)) {
            return BS14420_C_CLIMB;
        }
        if (bsbfly_inSet(state_id)) {
            return BS14420_7_FLY;
        }
        if (bsbtrot_inSet(state_id)) {
            return BS14420_8_TROT;
        }
        if (stateTimer_get(STATE_TIMER_2_LONGLEG) != 0.0f) {
            return BS14420_9_LONGLEG;
        }
        if (baflag_isTrue(BA_FLAG_18_UNDERWATER)) {
            return BS14420_5_UNDERWATER;
        }
        if (player_movementGroup() == BSGROUP_3_WONDERWING) {
            return BS14420_D_WONDERWING;
        }
        if (player_inWater()) {
            switch(player_getWaterState()){
                case BSWATERGROUP_2_UNDERWATER:
                    return BS14420_5_UNDERWATER;
                case BSWATERGROUP_1_SURFACE: 
                default:
                    return BS14420_4_WATER_SURFACE;

            }
        }
        return 6;
        break;
    }
}
void func_8029BC60(enum asset_e *anim_id, f32 *anim_duration) {
    s32 indx;

    indx = func_8029BAF0();
    *anim_id = D_80364650[indx].anim_id;
    *anim_duration = D_80364650[indx].anim_duration;
}
void func_8029BCAC(enum asset_e *anim_id, f32 *anim_duration) {
    s32 indx;

    indx = func_8029BAF0();
    *anim_id = D_803646C0[indx].anim_id;
    *anim_duration = D_803646C0[indx].anim_duration;
}
void func_8029BCF8(enum asset_e *anim_id, f32 *anim_duration) {
    s32 indx;

    indx = func_8029BAF0();
    *anim_id = D_803647A0[indx].anim_id;
    *anim_duration = D_803647A0[indx].anim_duration;
}
void func_8029BD44(enum asset_e *anim_id, f32 *anim_duration) {
    s32 indx;

    indx = func_8029BAF0();
    *anim_id = D_80364730[indx].anim_id;
    *anim_duration = D_80364730[indx].anim_duration;
}
enum bs_e func_8029BD90(void) {
    return D_80364650[func_8029BAF0()].state_id;
}
enum bs_e func_8029BDBC(void) {
    return D_80364624[func_8029BAF0()];
}
bool func_8029BDE8(void) {
    return D_80364640[func_8029BAF0()];
}
void func_8029BE10(enum asset_e *anim_id, f32 *anim_duration) {
    s32 indx;

    indx = func_8029BAF0();
    *anim_id = D_80364810[indx].anim_id;
    *anim_duration = D_80364810[indx].anim_duration;
}
enum bs_e func_8029BE5C(void) {
    return D_80364810[func_8029BAF0()].state_id;
}
void func_8029BE88(enum asset_e *anim_id, f32 *anim_duration) {
    s32 indx;

    indx = func_8029BAF0();
    *anim_id = D_80364880[indx].anim_id;
    *anim_duration = D_80364880[indx].anim_duration;
}
enum bs_e func_8029BED4(void) {
    return D_80364880[func_8029BAF0()].state_id;
}
void func_8029BF00(enum asset_e *anim_id, f32 *anim_duration) {
    s32 indx;

    indx = func_8029BAF0();
    *anim_id = D_803648F0[indx].anim_id;
    *anim_duration = D_803648F0[indx].anim_duration;
}
enum bs_e func_8029BF4C(void) {
    return D_803648F0[func_8029BAF0()].state_id;
}
enum bs_e bs_getIdleState(void){
    switch (bsStoredState_getTransformation()) {
        case TRANSFORM_3_PUMPKIN:
            return BS_48_PUMPKIN_IDLE;

        case TRANSFORM_2_TERMITE:
            return BS_35_ANT_IDLE;

        case TRANSFORM_5_CROC:
            return BS_5E_CROC_IDLE;

        case TRANSFORM_4_WALRUS:
            return BS_67_WALRUS_IDLE;

        case TRANSFORM_6_BEE:
            return BS_85_BEE_IDLE;

        case TRANSFORM_1_BANJO:
        default:
            if (baflag_isTrue(BA_FLAG_16_FLYING)) {
                return BS_24_FLY;
            }
            if (baflag_isTrue(BA_FLAG_18_UNDERWATER)) {
                return BS_2B_DIVE_IDLE;
            }
            if (stateTimer_get(STATE_TIMER_3_TURBO_TALON) != 0.0f) {
                return BS_15_BTROT_IDLE;
            }
            if (stateTimer_get(STATE_TIMER_2_LONGLEG) != 0.0f) {
                return BS_26_LONGLEG_IDLE;
            }
            if (player_inWater()) {
                if (playerPosition_getY() > (floor_getCurrentFloorYPosition() - 80.0f)) {
                    return BS_2D_SWIM_IDLE;
                }
                return BS_2B_DIVE_IDLE;
            }
            if (bsStoredState_getTrotFlag()) {
                return BS_15_BTROT_IDLE;
            }
            return BS_1_IDLE;
            break;
    }
}
enum bs_e bs_getTypeOfJump(void){
    if(bakey_held(BUTTON_Z) && can_flap_flip())
        return BS_12_BFLIP;

    if(baflag_isTrue(BA_FLAG_2_ON_SPRING_PAD))
        return BS_5_JUMP;

    if(baflag_isTrue(BA_FLAG_1_ON_FLIGHT_PAD))
        return BS_23_FLY_ENTER;

    return BS_5_JUMP;
}
void func_8029C848(AnimCtrl *arg0) {
    switch(bsStoredState_getTransformation()) {
        case TRANSFORM_2_TERMITE: //L8029C880
            anctrl_setIndex(arg0, ASSET_5E_ANIM_BSANT_IDLE);
            anctrl_setDuration(arg0, 2.0f);
            break;

        case TRANSFORM_3_PUMPKIN: //L8029C8A0
            anctrl_setIndex(arg0, ASSET_A0_ANIM_BSPUMPKIN_WALK);
            anctrl_setDuration(arg0, 0.8f);
            break;

        case TRANSFORM_5_CROC: //L8029C8C4
            anctrl_setIndex(arg0, ASSET_E1_ANIM_BSCROC_IDLE);
            anctrl_setDuration(arg0, 1.0f);
            break;

        case TRANSFORM_4_WALRUS: //L8029C8E4
            anctrl_setIndex(arg0, ASSET_11F_ANIM_BSWALRUS_IDLE);
            anctrl_setDuration(arg0, 1.0f);
            break;

        case TRANSFORM_6_BEE: //L8029C904
            anctrl_setIndex(arg0, ASSET_1DC_ANIM_BEE_FLY);
            anctrl_setDuration(arg0, 0.38f);
            break;

        case TRANSFORM_1_BANJO:
        default:
            if (player_inWater()) {
                anctrl_setIndex(arg0, ASSET_57_ANIM_BSSWIM_IDLE);
                anctrl_setDuration(arg0, 1.2f);
            }
            else{
                anctrl_setIndex(arg0, ASSET_6F_ANIM_BSSTAND_IDLE);
                anctrl_setDuration(arg0, 5.5f);
            }
            break;
    }
}
s32 func_8029C9C0(s32 arg0){
    if(baflag_isTrue(BA_FLAG_F))
        return arg0;
    
    if(bakey_pressed(BUTTON_A))
        arg0 = bs_getTypeOfJump();

    if(bakey_pressed(BUTTON_B) && can_claw())
        arg0 = BS_6_CLAW;

    if(bakey_held(BUTTON_Z) && bainput_should_beak_barge())
        arg0 = BS_13_BBARGE;

    if(bainput_should_look_first_person_camera())
        arg0 = badrone_look();
    
    if(player_isSliding())
        arg0  = BS_32_SLIDE;

    return arg0;
}
s32 func_8029CA94(s32 arg0){
    if(baflag_isTrue(BA_FLAG_19_SHOULD_TRANSFORM))
        arg0 = badrone_transform();
    
    if(baflag_isTrue(BA_FLAG_1A_OPEN_NOTEDOOR))
        arg0 = (player_getTransformation() == TRANSFORM_6_BEE) ? 0x46 : BS_34_JIG_NOTEDOOR;

    if(baflag_isTrue(BA_FLAG_E_TOUCHING_WADING_BOOTS))
        arg0 = BS_25_LONGLEG_ENTER;

    if(baflag_isTrue(BA_FLAG_10_TOUCHING_TURBO_TRAINERS))
        arg0 = BS_14_BTROT_ENTER;

    if(baflag_isTrue(BA_FLAG_6))
        arg0 = BS_53_TIMEOUT_BANJO;

    if(baflag_isTrue(BA_FLAG_7_TOUCHING_JIGGY))
        arg0 = BS_44_JIG_JIGGY;

    if(baflag_isTrue(BA_FLAG_14_LOSE_BOGGY_RACE))
        arg0 = (player_getTransformation() == TRANSFORM_4_WALRUS) ? BS_80_WALRUS_SLED_LOSE : BS_53_TIMEOUT_BANJO;
    
    baflag_clear(BA_FLAG_F);

    return arg0;
}
void func_8029CB84(void){
    pitch_setIdeal(0.0f);
    pitch_applyIdeal();

    roll_setIdeal(0.0f);
    roll_applyIdeal();
}
void func_8029CBC4(void){
    func_8025A55C(-1, 4000, 0xc);
    midichannel_incOrDecCounter(TRUE);
}
void func_8029CBF4(void){
    if(item_getCount(ITEM_E_JIGGY) == 10){
        if( jiggyscore_total() == 100 && fileProgressFlag_get(FILEPROG_FC_DEFEAT_GRUNTY)){
            timedFunc_set_3(4.1f, (GenFunction_3)transitionToMap, MAP_95_CS_END_ALL_100, 0, 1);
        }//L8029CC58

        timedFunc_set_0(4.0f, func_8029CBC4);
        coMusicPlayer_playMusic(COMUSIC_42_NOTEDOOR_OPENING_FANFARE, -1);
    }//L8029CC7C
    else{
        if( jiggyscore_total() == 100 && fileProgressFlag_get(FILEPROG_FC_DEFEAT_GRUNTY)){
            transitionToMap(MAP_95_CS_END_ALL_100, 0, 1);
        }
        func_8029CBC4();
    }

}
void func_8029CCC4(void){
    if(baflag_isFalse(BA_FLAG_7_TOUCHING_JIGGY)) return;
    if( baflag_isTrue(BA_FLAG_F)
        && baflag_isFalse(BA_FLAG_6)
        && baflag_isFalse(BA_FLAG_14_LOSE_BOGGY_RACE)
    ){
        baflag_clear(BA_FLAG_F);
    }
    baflag_clear(BA_FLAG_7_TOUCHING_JIGGY);
    func_802B0CD8();
    item_inc(ITEM_E_JIGGY);
    if(jiggyscore_total() == 100 && fileProgressFlag_get(FILEPROG_FC_DEFEAT_GRUNTY)){
        func_8028F918(2);
    }
    midichannel_incOrDecCounter(FALSE);
    func_8025A55C(0, 4000, 0xC);
    coMusicPlayer_playMusic(COMUSIC_D_JINGLE_JIGGY_COLLECTED, -1);
    timedFunc_set_0(4.0f, func_8029CBF4);
}
void func_8029CDA0(void){
    item_inc(ITEM_E_JIGGY);
}
