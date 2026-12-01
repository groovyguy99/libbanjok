from pathlib import Path
import re,json
r=Path(__file__).resolve().parents[1];v=r/'vendor';out=r/'generated/states';out.mkdir(parents=True,exist_ok=True)
# Explicit coverage list. No unsupported state is silently treated as implemented.
states=['BS_1_IDLE','BS_2_WALK_SLOW','BS_3_WALK','BS_4_WALK_FAST','BS_5_JUMP','BS_6_CLAW','BS_7_CROUCH','BS_9_EGG_HEAD','BS_A_EGG_ASS','BS_C_SKID','BS_12_BFLIP','BS_1F_WALK_CREEP','BS_20_LANDING','BS_2F_FALL','BS_31_ROLL','BS_7A_WALK_MUD','BS_10_BFLAP','BS_11_BPECK','BS_13_BBARGE','BS_F_BBUSTER','BS_14_BTROT_ENTER','BS_15_BTROT_IDLE','BS_16_BTROT_WALK','BS_17_BTROT_EXIT','BS_8_BTROT_JUMP','BS_1A_WONDERWING_ENTER','BS_1B_WONDERWING_IDLE','BS_1C_WONDERWING_WALK','BS_1D_WONDERWING_JUMP','BS_1E_WONDERWING_EXIT','BS_3D_FALL_TUMBLING','BS_72_SPLAT','BS_41_DIE','BS_2D_SWIM_IDLE','BS_2E_SWIM','BS_30_DIVE_ENTER','BS_2B_DIVE_IDLE','BS_2C_DIVE_B','BS_39_DIVE_A','BS_4C_LANDING_IN_WATER','BS_23_FLY_ENTER','BS_24_FLY','BS_2A_BOMB','BS_57_BOMB_END','BS_58_BEAKBOMB_CRASH','BS_59_BFLY_UNK59','BS_18_FLY_KNOCKBACK','BS_91_FLY_OW','BS_21_BSHOCK_CHARGE','BS_22_BSHOCK_JUMP','BS_4F_CLIMB_IDLE','BS_50_CLIMB_MOVE','BS_51_CLIMB_EXIT','BS_E_OW','BS_56_RECOIL','BS_7B_BTROT_OW','BS_7F_DIVE_OW','BS_25_LONGLEG_ENTER','BS_26_LONGLEG_IDLE','BS_27_LONGLEG_WALK','BS_28_LONGLEG_JUMP','BS_29_LONGLEG_EXIT','BS_35_ANT_IDLE','BS_36_ANT_WALK','BS_37_ANT_WALK','BS_38_ANT_FALL','BS_3E_ANT_OW','BS_43_ANT_DIE','BS_48_PUMPKIN_IDLE','BS_49_PUMPKIN_WALK','BS_4A_PUMPKIN_JUMP','BS_4B_PUMPKIN_FALL','BS_4D_PUMPKIN_OW','BS_4E_PUMPKIN_DIE','BS_5E_CROC_IDLE','BS_5F_CROC_WALK','BS_60_CROC_JUMP','BS_61_CROC_FALL','BS_63_CROC_OW','BS_64_CROC_DIE','BS_6E_CROC_BITE','BS_6F_CROC_EAT_BAD','BS_70_CROC_EAT_GOOD','BS_67_WALRUS_IDLE','BS_68_WALRUS_WALK','BS_69_WALRUS_JUMP','BS_6A_WALRUS_FALL','BS_6C_WALRUS_OW','BS_6D_WALRUS_DIE','BS_85_BEE_IDLE','BS_86_BEE_WALK','BS_87_BEE_JUMP','BS_88_BEE_FALL','BS_89_BEE_OW','BS_8A_BEE_DIE','BS_8B_UNKNOWN','BS_8C_BEE_FLY','BS_9F_ANT_BOUNCE','BS_A0_ANT_BOUNCE','BS_A1_CROC_BOUNCE','BS_A2_WALRUS_BOUNCE','BS_A3_BEE_BOUNCE','BS_54_SWIM_DIE','BS_32_SLIDE','BS_45_BTROT_SLIDE','BS_55_LONGLEG_SLIDE','BS_3A_CARRY_IDLE','BS_3B_CARRY_WALK','BS_5B_CARRY_THROW','BS_7C_SLED','BS_7D_WALRUS_SLED','BS_7E_WALRUS_SLED','BS_80_WALRUS_SLED_LOSE','BS_81_WALRUS_SLED_LOCKED','BS_82_WALRUS_SLED_LOSE_IN_AIR','BS_D_TIMEOUT_TRANSFORMATION','BS_34_JIG_NOTEDOOR','BS_3C_TALK','BS_3F_UNKNOWN','BS_40_PUMPKIN_FLUSH','BS_42_DINGPOT','BS_44_JIG_JIGGY','BS_46_UNKNOWN','BS_52_SURF','BS_53_TIMEOUT_BANJO','BS_62_LONGLEG_LOCKED','BS_6B_BEE_LOCKED','BS_71_BTROT_FALL','BS_73_UNKNOWN','BS_74_UNKNOWN','BS_75_UNKNOWN','BS_76_BFLY_LOCKED','BS_77_SWIM_LOOKAT_DRONE','BS_78_DIVE_LOOKAT_DRONE','BS_79_BTROT_LOCKED','BS_8D_CROC_LOCKED','BS_8E_ANT_LOCKED','BS_8F_PUMPKIN_LOCKED','BS_9E_CLIMB_LOCKED','BS_A5_WONDERWING_UNKA5','BS_33_WASHY_UNKNOWN','BS_92_ANT_DRONE','BS_93_PUMPKIN_DRONE','BS_94_CROC_DRONE','BS_95_WALRUS_DRONE','BS_96_SWIM_DRONE','BS_97_DIVE_DRONE','BS_98_WALK_DRONE','BS_99_BFLY_DRONE','BS_9A_BTROT_DRONE','BS_9B_LONGLEG_DRONE','BS_9C_WALRUS_SLED_DRONE','BS_9D_BEE_DRONE','BS_A4_WONDERWING_DRONE']
paths=['stand','walk','jump','claw','crouch','bEggHead','bEggAss','turn','bFlip','twirl','bFlap','bPeck','bBarge','bbuster','bTrot','bWhirl','splat','die','swim','bSwim','bFly','bShock','climb','ow','rebound','bLongLeg','ant','pumpkin','croc','walrus','bee','beeFly','beeMain','slide','carry','throw','sled','rest','jig','talk','surf','timeout','drone','dronegoto','dronelook','dronexform','droneenter','dronevanish','washy']
pat=r'^((?:static\s+)?(?:const\s+)?(?:(?:enum|struct)\s+\w+|[A-Za-z_]\w*)\s+(?:\*\s*)*([A-Za-z_]\w*)\s*\([^;{}]*\))\s*\{'
def functions(text):
 result={}
 for m in re.finditer(pat,text,re.M):
  pos=m.end();depth=1
  while depth and pos<len(text):
   depth+=(text[pos]=='{')-(text[pos]=='}');pos+=1
  if depth:continue
  result[m[2]]={'sig':m[1],'code':text[m.start():pos],'start':m.start()}
 return result
texts={name:(v/f'src/core2/bs/{name}.c').read_text() for name in paths}
texts['interrupt_common']=(v/'src/core2/code_EF50.c').read_text()
texts['transition_helpers']=(v/'src/core2/code_14420.c').read_text()
allf={n:{**f,'file':path} for path,t in texts.items() for n,f in functions(t).items()}
# Keep explicitly reviewed host/presentation boundaries outside source extraction.
host_names=set(functions((r/'src/state_adapters.c').read_text()))
for name in list(allf):
 if allf[name]['file'] in ['interrupt_common','transition_helpers'] and name in host_names:allf.pop(name)
rows={}
for state,cbs in re.findall(r'\{\s*(BS_\w+)\s*,\s*([^{}\n]+)\}',(v/'src/core2/bsmethods.c').read_text()):
 if state in states:
  cbs=re.sub(r'VER_SELECT\(([^,]+),[^)]+\)',r'\1',cbs)
  rows[state]=[x.strip() for x in cbs.split(',')[:4]]
required={'func_8029BD90','bsclaw_hitboxActive','bstwirl_hitboxActive','bsbpeck_hitboxActive','bsbbuster_hitboxActive','bsbbarge_hitboxActive','bsbfly_bombHitboxActive','bsbfly_inSet','bsbswim_underwater','bsclimb_inSet','func_802A6388','func_80296C30','func_80296C90','func_80296C9C','func_80296CA8','func_80296CB4','func_80296CC0'}|set(n for row in rows.values() for n in row if n!='NULL');calls=set()
required|={n for n in allf if n in ['bsDroneGoTo_init','bsDroneGoTo_update','bsDroneGoTo_end','bsDroneLook_init','bsDroneLook_update','bsDroneLook_end','bsdronexform_init','bsdronexform_update','bsdronexform_end','bsdronexform_interrupt','bsDroneEnter_init','bsDroneEnter_update','bsDroneEnter_end','bsDroneVanish_init','bsDroneVanish_update','bsDroneVanish_end']}
while True:
 before=len(required)
 for name in list(required):
  if name not in allf:continue
  source=re.sub(r'/\*.*?\*/|//[^\n]*','',allf[name]['code'],flags=re.S)
  used=set(re.findall(r'\b([A-Za-z_]\w*)\s*\(',source))-{'if','while','for','switch','sizeof','return'}
  calls|=used;required|=(used|set(re.findall(r'\b[A-Za-z_]\w*\b',source)))&allf.keys()
 if len(required)==before:break
protos={n:allf[n]['sig'].replace('static ','')+';' for n in required}
for name,text in texts.items():
 defs=functions(text);preamble=text[:min(f['start'] for f in defs.values())]
 preamble=re.sub(r'^#include.*$','',preamble,flags=re.M)
 preamble=re.sub(r'^[^\n{}=]*\([^\n{}]*\);[^\n]*$','',preamble,flags=re.M)
 code='\n'.join(re.sub(r'^static\s+', '', f['code']) for n,f in defs.items() if n in required)
 code=code.replace('particleEmitter_manualFree();','particleEmitter_manualFree(p_ctrl);').replace('UNK_TYPE(s32)', 'uintptr_t').replace('boneTransformList_setBoneScale(arg0,','boneTransformList_setBoneScale((BoneTransformList*)arg0,')
 code=code.replace('    ml_map_f(sqrtf(', '    return ml_map_f(sqrtf(').replace('ncDynamicCam5_func_802BF590(&D_8037D338)', 'ncDynamicCam5_func_802BF590(D_8037D338)').replace('baModel_80292554(&sp20)', 'baModel_80292554(sp20)').replace('baModel_80292578(&sp20)', 'baModel_80292578(sp20)') # decomp missing-return UB
 code=code.replace('(s32)sp24 == (s32)&D_803649C4', '(uintptr_t)sp24 == (uintptr_t)&D_803649C4').replace('(s32)sp24 != (s32)&D_803649C4', '(uintptr_t)sp24 != (uintptr_t)&D_803649C4')
 code=code.replace('func_8029BC60(&anim_id,', 'func_8029BC60((enum asset_e *)&anim_id,')
 code=re.sub(r'bastick_getZone\([^)]*\)', 'bastick_getZone()', code)
 (out/f'{name}.c').write_text('#include "state_shim.h"\n'+preamble+'\n'+code+'\n')
# Retain the real controller clock/markers; exclude allocation and renderer coupling.
anim=(v/'src/core2/anctrl.c').read_text();anims=functions(anim)
skip={'anctrl_new','anctrl_free','anctrl_defrag','anctrl_drawSetup','anctrl_isContiguous','func_8028746C','func_8028748C','anctrl_8028780C'}
kept={n:f for n,f in anims.items() if n not in skip}
(out/'anctrl.c').write_text('#include "state_shim.h"\n'+'\n'.join(re.sub(r'^static\s+', '', f['code']) for f in kept.values())+'\n')
# Animation metadata fields are original; bone interpolation stays with the render host.
animfields=['anim_resetSmooth','anim_getIndex','anim_getTimer','anim_getDuration','anim_setIndex','anim_setTimer','anim_setDuration','anim_resetNow']
af=functions((v/'src/core2/code_2240.c').read_text())
(out/'anim_fields.c').write_text('#include "state_shim.h"\n'+'\n'.join(af[n]['code'] for n in animfields)+'\n')
(out/'batimer.c').write_text('#include "state_shim.h"\n'+re.sub(r'^#include.*$','',(v/'src/core2/batimer.c').read_text(),flags=re.M))
# Recover explicit prototypes of external calls from source definitions where possible.
external=calls-required
found={}
for path in (v/'src').rglob('*.c'):
 for name,f in functions(path.read_text()).items():
  if name in external and name not in found:found[name]=f['sig'].replace('static ','')+';'
# Do not import unsupported actor structs from unused states. Selected support signatures
# are reviewed in state_adapters.c; event-only presentation routes are typed explicitly.
(out/'state_prototypes.h').write_text('\n'.join(protos[n] for n in sorted(protos))+'\n')
(out/'external_signatures.json').write_text(json.dumps({n:found.get(n) for n in sorted(external)},indent=2))
(out/'dispatch.inc').write_text('\n'.join('{'+state+','+','.join(row)+'},' for state,row in rows.items())+'\n')
(out/'coverage.json').write_text(json.dumps({'states':states,'original_move_functions':sorted(required),'external_functions':sorted(external)},indent=2))
print(len(states),'original states,',len(required),'original move functions,',len(external),'external calls')

(out/'state_external.h').write_text('\n'.join(('u32 func_80294684(void);' if n=='func_80294684' else ('ActorMarker *'+sig.split(' ',1)[1] if n in ['baMarker_8028D688','func_80291660'] else sig.replace('Vtx **vtx','void *vtx').replace('void (*arg0)(s32, s32)','void (*arg0)(uintptr_t, uintptr_t)'))) for n,sig in found.items() if sig and n not in ['mlAbsF','ml_vec3f_copy','player_isStable','player_getWaterState','bsStoredState_getTransformation','anctrl_start'] and not n.startswith('anctrl_'))+'\n')

# Reflect the compiled subset without implying full implementation of each dependency.
inventory=r/'generated/states.json'
if inventory.exists():
 items=json.loads(inventory.read_text())
 for item in items:
  item['portable_runtime']='original init/update/end callbacks compiled; host adapters partial; original interrupt callback compiled' if item['state'] in states else 'not implemented'
 inventory.write_text(json.dumps(items,indent=2)+'\n')
