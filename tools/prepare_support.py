from prepare_states import r,v,out,functions
import re
parts=['static u16 bk_acos_table[10001];u16 *D_80276CB8=bk_acos_table;\nvoid bk_math_init(void){for(int i=0;i<10001;i++)bk_acos_table[i]=sinf(i*90.0/10000*3.14159265358979323846/180)*65535.f;}']
protos=[]
def selected(path,names,preamble=True):
 text=(v/path).read_text(); fs=functions(text)
 if preamble:parts.append(re.sub(r'^#include.*$','',text[:min(f['start'] for f in fs.values())],flags=re.M))
 for n in names:
  f=fs[n];code=f['code'].replace('    item_adjustByDiff(item, diff, 0);', '    return item_adjustByDiff(item, diff, 0);');code=code[:-1]+'    return 0;\n}' if n=='barebound_set_active' else code;parts.append(code);protos.append(f['sig']+';')
def entire(path):
 text=(v/path).read_text();parts.append(re.sub(r'^#include.*$','',text,flags=re.M))
 text=re.sub(r'typedef enum\s*\{[^}]+\} BaLookAtState;','',text,flags=re.S) if path.endswith('balookat.c') else text
 parts[-1]=re.sub(r'typedef struct\s*\{[^}]+\} Struct_core2_7060_0;','',parts[-1],flags=re.S) if path.endswith('code_90E0.c') else parts[-1]
 parts[-1]=re.sub(r'typedef enum\s*\{[^}]+\} BaLookAtState;','',parts[-1],flags=re.S) if path.endswith('balookat.c') else parts[-1]
 fs=functions(text);protos.extend(f['sig']+';' for f in fs.values() if not f['sig'].startswith('static'))
selected('src/core1/ml.c',['ml_sub_delta_time','func_802589E4','ml_acosf','ml_horizontal_and_vertical_angles','func_80258108','func_8025901C'],False)
entire('src/core2/yaw.c')
entire('src/core2/pitch.c')
entire('src/core2/roll.c')
entire('src/core2/baflag.c')
entire('src/core2/bainput.c')
entire('src/core2/bakey.c')
entire('src/core2/balookat.c')
entire('src/core2/ba/drone.c')
entire('src/core2/baeyes.c')
entire('src/core2/code_90E0.c')
entire('src/core2/ba/carry.c')
entire('src/core2/basfx.c')
entire('src/core2/babuzz.c')
entire('src/core2/code_15F20.c')
selected('src/core2/code_6D490.c',['func_802F4420','func_802F44AC','func_802F4554','func_802F4604','func_802F4690','func_802F46F4','func_802F487C','func_802F4884','func_802F4894','func_802F48B4','func_802F48BC','func_802F48E0','func_802F4900','func_802F4924','func_802F494C','func_802F4978'])
selected('src/core2/code_13A00.c',['func_8029ACD4','func_8029AD28','func_8029AD68','func_8029AE1C','func_8029AE48','func_8029AE74','func_8029AEE4'])
selected('src/core2/code_85800.c',['sfxsource_playHighPriority','func_8030E4E4','func_8030E560','func_8030E58C','func_8030E5F4','gcsfx_playWithPitch','func_8030E6D4','func_8030E760','func_8030EB00','func_8030EB88','func_8030EBC8','func_8030EC20','func_8030EAAC'],False)
entire('src/core2/ba/flap.c')
entire('src/core2/code_117D0.c')
selected('src/core2/code_BEF20.c',['func_80345EB0','item_empty','item_getCount','item_dec','item_inc','item_adjustByDiff','item_adjustByDiffWithHud','func_803465E4','func_80346C10'])
selected('src/core2/fx/airscore.c',['fxairscore_time_to_count'],False)
selected('src/core2/playerutils.c',['can_beak_bomb','can_beak_barge','can_beak_bust','can_claw','can_egg','can_feathery_flap','can_flap_flip','can_control_jump_height','can_peck','can_roll','can_trot','can_wonderwing','player_isOnDangerousGround','player_isSliding','player_shouldSlideTrot','player_shouldFall','func_8028B254','func_8028B4C4'],False)
selected('src/core2/ba/anim.c',['__baanim_setUpdateType','__baanim_update_scaleToHorizontalVelocity','__baanim_update_scaleToVerticalVelocity','baAnim_update','baanim_setDurationRange','baanim_setVelocityMapRanges','baanim_scaleDuration','baanim_setUpdateType','baanim_getAnimCtrlPtr','baanim_getTimer','baanim_isAt','baanim_isStopped','baanim_playForDuration_loopSmooth','baanim_playForDuration_loop','baanim_playForDuration_once','baanim_playForDuration_onceStartingAt','baanim_playForDuration_onceSmooth','baanim_setEnd','baanim_setEndAndDuration','baanim_playForDuration_loopStartingAt'])
parts.append('f32 D_8037C4FC,D_8037C500;struct{u8 state;f32 start_position[3],end_position[3],duration,elapsed_time;}baphysics_goto;')
selected('src/core2/ba/physics.c',['baphysics_set_type','__baphysics_update_goto','__baphysics_update_transform','baphysics_goto_done','baphysics_set_goto_position','baphysics_set_goto_duration','baphysics_set_target_velocity','__baphysics_update_climb','func_8029737C','func_8029740C','baphysics_set_target_horizontal_velocity','baphysics_set_target_yaw','baphysics_set_vertical_velocity','baphysics_set_horizontal_velocity','baphysics_set_velocity','baphysics_get_gravity','baphysics_get_type','baphysics_get_target_horizontal_velocity','baphysics_get_target_vertical_velocity','baphysics_get_target_yaw','baphysics_get_velocity','baphysics_get_vertical_velocity','baphysics_get_horizontal_velocity','baphysics_get_horizontal_velocity_percentage','baphysics_reset','baphysics_reset_horizontal_velocity','baphysics_reset_gravity','baphysics_reset_terminal_velocity','baphysics_set_acceleration','baphysics_set_gravity','baphysics_set_terminal_velocity','baphysics_is_slower_than'],False)
parts.append('s32 D_8037D160,D_8037D164,D_8037D168,currentInterrupt,interruptResponse;')
selected('src/core2/code_13780.c',['bs_clearState','bs_setState','bs_getPrevState','bs_getState','bs_getNextState','bs_updateState','bs_checkInterrupt','bs_setInterruptResponse','bs_getInterruptType'],False)
selected('src/core2/code_12360.c',['func_8029932C','func_80299338','func_802993C8','func_8029957C','func_80299594','func_80299628'],True)
selected('src/core2/code_D9B0.c',['get_slope_timer','func_80294BDC'])
# Explicit stick-zone source; the host supplies camera-relative magnitude and yaw.
t=(v/'src/core2/bastick.c').read_text();fs=functions(t)
prefix=t[t.index('struct {'):min(f['start'] for f in fs.values())]
parts.append(prefix)
selected('src/core2/bastick.c',['bastick_calculateZonePosition','bastick_updateZone','bastick_resetZones','bastick_reset','bastick_getX','bastick_getY','bastick_distance','bastick_getAngle','bastick_getZone','bastick_getZonePosition','bastick_setZoneMax'],False)
parts.append('BK_API void bk_raw_axes(f32 x,f32 y){bastick.value[0]=ml_clamp_f(x,-1,1);bastick.value[1]=ml_clamp_f(y,-1,1);}')
parts.append('void bk_set_stick(f32 amount,f32 angle){bastick.distance=amount;bastick.angle=angle;bastick.value[0]=sinf(angle*.01745329252f)*amount;bastick.value[1]=cosf(angle*.01745329252f)*amount;bastick_updateZone();}')
# Discover typed host dependencies of extracted support bodies as well as move bodies.
calls=set(re.findall(r'\b([A-Za-z_]\w*)\s*\(', '\n'.join(parts)))
for path in (v/'src').rglob('*.c'):
 for name,f in functions(path.read_text()).items():
  if name in calls and name not in {x.split('(')[0].split()[-1] for x in protos} and not f['sig'].startswith('static') and name not in ['ml_vec3f_copy','player_isStable','player_getWaterState','func_80294684','bsList_getInitMethod','bsList_getUpdateMethod','bsList_getEndMethod','bsList_getInterruptMethod','bsStoredState_getTransformation']:
   protos.append(f['sig'].replace('void func_802FAFE8','int func_802FAFE8')+';');calls.discard(name)
parts=[p.replace('            break;\n        }\n    }\n}\n\ns32 barebound_802987B4', '            break;\n        }\n    }\n    return 0;\n}\n\ns32 barebound_802987B4') for p in parts]
(out/'support_original.c').write_text('#include "state_shim.h"\n'+ '\n'.join(parts).replace('func_802F494C(void *','func_802F494C(Struct5Ds *').replace('func_802F4884(void *','func_802F4884(Struct5Ds *')+'\n')
(out/'support_prototypes.h').write_text('\n'.join(protos)+'\n')
