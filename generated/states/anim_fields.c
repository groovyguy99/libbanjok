#include "state_shim.h"
void anim_resetSmooth(Animation *this){
    this->reset = 1;
}
enum asset_e anim_getIndex(Animation *this){
    return this->index;
}
f32  anim_getTimer(Animation *this){
    return this->timer;
}
f32  anim_getDuration(Animation *this){
    return this->duration;
}
void anim_setIndex(Animation *this, enum asset_e arg1){
    this->index = arg1;
}
void anim_setTimer(Animation *this, f32 arg1){
    this->timer = arg1;
}
void anim_setDuration(Animation *this, f32 arg1){
    this->duration = arg1;
}
void anim_resetNow(Animation *this){
    this->reset = 2;
}
