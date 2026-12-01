import {readFileSync,writeFileSync} from 'node:fs';
import {parseBK,RenderZMode} from '../../upstream/noclip/src/BanjoKazooie/geo';
import ArrayBufferSlice from '../../upstream/noclip/src/ArrayBufferSlice';
(globalThis as any).window={};
const b=readFileSync(process.argv[2]);
const geo=parseBK(new ArrayBufferSlice(b.buffer,b.byteOffset,b.byteLength),RenderZMode.OPA,true);
function node(n:any):any{return {bone:n.boneIndex,parent:n.parentIndex,selector:n.nodeData,draws:n.rspOutput?.drawCalls,children:n.children.map(node)}}
const o={vertices:geo.sharedOutput.vertices,indices:geo.sharedOutput.indices,textures:geo.sharedOutput.textureCache.textures.map((t:any)=>({...t,pixels:Buffer.from(t.pixels).toString('base64')})),animationSetup:geo.animationSetup,vertexBoneTable:geo.vertexBoneTable,node:node(geo.rootNode)};
writeFileSync(process.argv[3],JSON.stringify(o,(_k,v)=>ArrayBuffer.isView(v)?Array.from(v as any):v));
console.log(o.vertices.length,o.indices.length,o.textures.length);
