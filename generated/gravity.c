#include "shim.h"
void func_802971DC(void){
    s_player_velocity[1] = s_player_velocity[1] + time_getDelta()*s_gravity;
    if(s_player_velocity[1] < s_terminal_velocity)
        s_player_velocity[1] = s_terminal_velocity;
    
    s_delta_position[0] = s_player_velocity[0];\
    s_delta_position[1] = s_player_velocity[1];\
    s_delta_position[2] = s_player_velocity[2];
    ml_vec3f_scale(s_delta_position, time_getDelta());

    s_next_position[0] += s_delta_position[0];\
    s_next_position[1] += s_delta_position[1];\
    s_next_position[2] += s_delta_position[2];
}
void __baphysics_update_normal(void){
    f32 sp84[3];
    f32 sp78[3];
    f32 sp6C[3];
    f32 sp60[3];
    f32 sp54[3];
    f32 sp48[3];
    f32 sp44;
    f32 sp40;


    func_80256D0C(0.0f, baphysics_target_yaw, 0.0f, 0.0f, baphysics_target_horizontal_velocity, &baphysics_target_velocity[0], &baphysics_target_velocity[1], &baphysics_target_velocity[2]);
    sp6C[0] = s_player_velocity[0];\
    sp6C[1] = 0.0f;\
    sp6C[2] = s_player_velocity[2];
    // sp6C[1] = s_player_velocity[1];

    ml_vec3f_copy(sp60, baphysics_target_velocity);
    sp60[1] = 0.0f;
    if(func_80294548()){
        func_80294480(sp54);
        ml_vec3f_normalize_copy(sp48, sp60);
        sp44 = ml_vec3f_dot_product(sp48, sp54);
        sp40 = get_slope_timer();
        if(sp44 != 0.0f){
            if(sp44 < 0){
                //sp44 = 0.0f;
                if(player_isActive()){
                    sp40 = ml_map_f(sp40, 0.0f, 1.0f, sp44*0.5, -1.0f);
                }
                else{//L80296E3C
                    sp40 = 0.5*sp44;
                }//L80296E54
                ml_vec3f_scale(sp60, 1.0 + sp40);
            }
            else{//L80296E84
                sp40 = sp44*0.2;
                ml_vec3f_scale(sp60, sp40 + 1.0);
            }
        }//L80296EBC
    }//L80296EBC

    ml_vec3f_scale_copy(sp84, sp60, func_8029CED0());
    ml_vec3f_scale_copy(sp78, sp6C, func_8029CED0());
    ml_vec3f_diff(sp84, sp78);
    ml_vec3f_scale(sp84, time_getDelta()/0.0333333);
    s_player_velocity[0] += sp84[0];\
    s_player_velocity[1] += sp84[1];\
    s_player_velocity[2] += sp84[2];

    sp6C[0] = s_player_velocity[0];
    sp6C[2] = s_player_velocity[2];
    ml_vec3f_scale_copy(s_delta_position, sp6C, 1.0f);
    if(mlAbsF(s_player_velocity[0]) < 0.0001)
        s_player_velocity[0] = 0;

    if(mlAbsF(s_player_velocity[2]) < 0.0001)
        s_player_velocity[2] = 0;

    //update velocity for gravity
    s_player_velocity[1] = s_player_velocity[1] + time_getDelta()*s_gravity ;
    if(s_player_velocity[1] < s_terminal_velocity)
        s_player_velocity[1] = s_terminal_velocity;

    //update position
    s_delta_position[1] = s_delta_position[1] + s_player_velocity[1];
    ml_vec3f_scale(s_delta_position, time_getDelta());
    s_next_position[0] += s_delta_position[0];\
    s_next_position[1] += s_delta_position[1];\
    s_next_position[2] += s_delta_position[2]; 
}
void __baphysics_update_no_gravity(void){
    f32 sp24[3];
    //update velocity
    ml_vec3f_diff_copy(sp24, baphysics_target_velocity, s_player_velocity);
    ml_vec3f_scale(sp24, time_getDelta()*baphysics_acceleration);

    if (LENGTH_SQ_VEC3F(sp24) < 0.02) {
        ml_vec3f_copy(s_player_velocity, baphysics_target_velocity);
    }
    else{
        s_player_velocity[0] += sp24[0];\
        s_player_velocity[1] += sp24[1];\
        s_player_velocity[2] += sp24[2];
    }
    //update position
    s_delta_position[0] = s_player_velocity[0];\
    s_delta_position[1] = s_player_velocity[1];\
    s_delta_position[2] = s_player_velocity[2];
    ml_vec3f_scale( s_delta_position, time_getDelta());

    s_next_position[0] += s_delta_position[0];\
    s_next_position[1] += s_delta_position[1];\
    s_next_position[2] += s_delta_position[2];
}
