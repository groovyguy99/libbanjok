"""Extract raw character asset records from a verified BK US 1.0 ROM.

This is an asset-table/decompression tool, not a model or animation converter.
Format references: n64decomp/banjo-kazooie tools/rareunzip.py and
MittenzHugg/bk_asset_tool src/banjo_kazooie/mod.rs (AssetFolder::from_bytes).
"""
from pathlib import Path
import argparse, hashlib, json, re, struct, zlib
SHA1='1fe1632098865f639e22c11b9a81ee8f29c75d7a'
TABLE=0x5e90
ROOT=Path(__file__).resolve().parents[1]

def extract(rom, output):
    b=Path(rom).read_bytes()
    if len(b)!=16777216 or hashlib.sha1(b).hexdigest()!=SHA1:
        raise ValueError('Expected unmodified big-endian Banjo-Kazooie US 1.0 ROM; no output written')
    enums=(ROOT/'vendor/include/enums.h').read_text()
    ids={name:int(h,16) for name,h in re.findall(r'\b(ASSET_([0-9A-F]+)_\w+)\b',enums)}
    requested=set()
    for folder in ('src/core2/bs','src/core2/ba'):
        for p in (ROOT/'vendor'/folder).glob('*.c'):
            requested.update(re.findall(r'\bASSET_[0-9A-F]+_\w+\b',p.read_text()))
    # Original sources also use literal asset IDs, including bee takeoff.
    literal_ids=set()
    for p in (ROOT/'vendor/src/core2/bs').glob('*.c'):
        t=p.read_text()
        for value in re.findall(r'(?:anctrl_setIndex\([^,]+,\s*|baanim_playForDuration_\w+\(\s*)(0x[0-9a-fA-F]+|[0-9]+)\s*[,)]',t):literal_ids.add(int(value,0))
    requested.update(n for n in ids if ids[n] in literal_ids and '_ANIM_' in n)
    requested.update(n for n in ids if n.startswith(('ASSET_34D_','ASSET_34E_','ASSET_34F_','ASSET_356_','ASSET_359_','ASSET_362_','ASSET_36F_','ASSET_374_')))
    for p in (ROOT/'generated/states').glob('*.c'):
        requested.update(re.findall(r'\bASSET_[0-9A-F]+_\w+\b',p.read_text()))
    requested.update(n for n in ids if n.startswith('ASSET_708_'))
    missing=requested-ids.keys()
    if missing: raise ValueError(f'Unknown asset constants: {sorted(missing)}')
    count=struct.unpack_from('>I',b,TABLE)[0]
    base=TABLE+8+8*count
    records=[]; pending=[]
    for name in sorted(requested,key=lambda n:ids[n]):
        uid=ids[name]
        if not 0<=uid<count-1: raise ValueError('Asset index out of range')
        offset,compressed,flags=struct.unpack_from('>IHH',b,TABLE+8+8*uid)
        end=struct.unpack_from('>I',b,TABLE+8+8*(uid+1))[0]
        if flags==4 or not 0<=offset<end<=len(b)-base: raise ValueError(f'Invalid asset entry {name}')
        raw=b[base+offset:base+end]
        if compressed:
            if raw[:2]!=b'\x11\x72': raise ValueError(f'Unknown compression header {name}')
            size=struct.unpack_from('>I',raw,2)[0]
            dec=zlib.decompressobj(-15)
            data=dec.decompress(raw[6:],size+1)
            if not dec.eof or len(data)!=size: raise ValueError(f'Invalid compressed size {name}')
        else: data=raw
        filename=f'{uid:04X}_{name}.bin'
        pending.append((filename,data))
        records.append({'id':uid,'name':name,'filename':filename,'size':len(data),'sha256':hashlib.sha256(data).hexdigest(),'compressed':bool(compressed),'flags':flags})
    out=Path(output); out.mkdir(parents=True,exist_ok=True)
    for name,data in pending: (out/name).write_bytes(data)
    manifest={'rom_sha1':SHA1,'asset_table_offset':TABLE,'asset_table_entries':count,'format':'raw BK assets, not render-ready','assets':records}
    (out/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
    print(f'Verified US 1.0 ROM; extracted and validated {len(records)} raw character-referenced assets')
    return manifest

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('rom',type=Path); p.add_argument('output',type=Path)
    a=p.parse_args()
    try: extract(a.rom,a.output)
    except (ValueError,OSError,zlib.error) as e: p.exit(1,str(e)+'\n')
