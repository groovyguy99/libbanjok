from prepare_states import r,v,out,functions
import json,hashlib
paths=['src/core1/ml.c','src/core2/yaw.c','src/core2/pitch.c','src/core2/roll.c','src/core2/baflag.c','src/core2/bainput.c','src/core2/ba/flap.c','src/core2/code_117D0.c','src/core2/code_BEF20.c','src/core2/fx/airscore.c','src/core2/playerutils.c','src/core2/ba/anim.c','src/core2/ba/physics.c','src/core2/code_13780.c','src/core2/code_12360.c','src/core2/bastick.c']
paths+=['src/core2/basfx.c','src/core2/babuzz.c','src/core2/bakey.c','src/core2/balookat.c','src/core2/baeyes.c','src/core2/code_90E0.c','src/core2/code_15F20.c','src/core2/code_D9B0.c','src/core2/code_6D490.c','src/core2/code_13A00.c','src/core2/ba/carry.c','src/core2/ba/drone.c','src/core2/code_85800.c']
original={n:(path,f) for path in paths for n,f in functions((v/path).read_text()).items()}
records=[]
for name,f in functions((out/'support_original.c').read_text()).items():
 if name in ['bk_raw_axes','bk_set_stick','bk_math_init']:continue
 path,source=original[name]
 expected=source['code'].replace('    item_adjustByDiff(item, diff, 0);','    return item_adjustByDiff(item, diff, 0);')
 if name=='barebound_set_active':expected=expected[:-1]+'    return 0;\n}'
 assert expected==f['code'],name
 records.append({'function':name,'source':path,'original_sha256':hashlib.sha256(source['code'].encode()).hexdigest(),'compiled_sha256':hashlib.sha256(f['code'].encode()).hexdigest()})
(r/'research/support-function-provenance.json').write_text(json.dumps({'count':len(records),'functions':records,'compatibility_fix':'item_adjustByDiffWithHud explicitly returns the original item_adjustByDiff result; original decomp omitted return; barebound_set_active returns zero after its side effect, avoiding a second missing-return UB'},indent=2))
print('PASS:',len(records),'original support bodies verified')
