from prepare_states import r,out,allf,required,functions
import re,json,hashlib
records=[]
for name in sorted(required):
 f=allf[name]
 original=f['code']
 expected=re.sub(r'^static\s+','',original)
 expected=expected.replace('    ml_map_f(sqrtf(', '    return ml_map_f(sqrtf(').replace('ncDynamicCam5_func_802BF590(&D_8037D338)', 'ncDynamicCam5_func_802BF590(D_8037D338)')
 expected=expected.replace('particleEmitter_manualFree();','particleEmitter_manualFree(p_ctrl);').replace('UNK_TYPE(s32)', 'uintptr_t').replace('boneTransformList_setBoneScale(arg0,','boneTransformList_setBoneScale((BoneTransformList*)arg0,').replace('baModel_80292554(&sp20)', 'baModel_80292554(sp20)').replace('baModel_80292578(&sp20)', 'baModel_80292578(sp20)').replace('func_8029BC60(&anim_id,','func_8029BC60((enum asset_e *)&anim_id,')
 expected=expected.replace('(s32)sp24 == (s32)&D_803649C4', '(uintptr_t)sp24 == (uintptr_t)&D_803649C4').replace('(s32)sp24 != (s32)&D_803649C4', '(uintptr_t)sp24 != (uintptr_t)&D_803649C4')
 expected=re.sub(r'bastick_getZone\([^)]*\)','bastick_getZone()',expected)
 actual=functions((out/(f['file']+'.c')).read_text())[name]['code']
 assert expected==actual,name
 records.append({'function':name,'original_file':f['file'],'original_sha256':hashlib.sha256(original.encode()).hexdigest(),'compiled_excerpt_sha256':hashlib.sha256(actual.encode()).hexdigest()})
(r/'research/original-function-provenance.json').write_text(json.dumps({'functions':records,'allowed_transforms':['remove file-local static on helper function definitions for extracted-module linkage','remove ignored arguments to bastick_getZone (original function accepts none)','correct decompiler pointer types for camera/walrus vectors and drone animation enum output','use uintptr_t for native bone callback pointers and bee-table pointer equality','supply the active particle emitter to the decompiled missing-argument manualFree call'],'count':len(records),'additional_compatibility_fixes':['func_802A716C: explicit return of the original mapped speed expression, avoiding undefined return behavior on native compilers','func_80294684 host boundary uses u32 return, matching its bitmask use in original flight code']},indent=2)+'\n')
print('PASS:',len(records),'move-function bodies verified against original source with listed native compatibility transforms')
