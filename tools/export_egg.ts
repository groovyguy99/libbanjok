import {readFileSync,writeFileSync} from 'node:fs';
import {parse} from '../../upstream/noclip/src/BanjoKazooie/flipbook';
import ArrayBufferSlice from '../../upstream/noclip/src/ArrayBufferSlice';
(globalThis as any).window={};
const b=readFileSync(process.argv[2]);const s=parse(new ArrayBufferSlice(b.buffer,b.byteOffset,b.byteLength));
writeFileSync(process.argv[3],JSON.stringify({width:s.width,height:s.height,frames:s.sharedOutput.textureCache.textures.map((t:any)=>({width:t.width,height:t.height,pixels:Buffer.from(t.pixels).toString('base64')}))}));
