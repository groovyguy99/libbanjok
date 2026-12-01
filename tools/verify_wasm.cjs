const fs=require('fs'),assert=require('assert');
(async()=>{
const bytes=fs.readFileSync(process.argv[2]||'build/libbanjo_probe.wasm');
const module=new WebAssembly.Module(bytes);
assert.deepStrictEqual(WebAssembly.Module.imports(module).map(x=>x.module+'.'+x.name),['math.sin','math.cos']);
const e=(await WebAssembly.instantiate(module,{math:{sin:Math.sin,cos:Math.cos}})).exports;
e.bk_demo_reset(0,0,0);e.bk_demo_motion(0,710,0,-1350,-4000);e.bk_demo_drive(0,500,.29);e.bk_demo_tick(1);
assert(Math.abs(e.bk_demo_get(1)-665/30)<.001);assert(Math.abs(e.bk_demo_get(5)-145)<.001);
e.bk_demo_reset(0,0,0);e.bk_demo_motion(0,0,0,0,-4000);e.bk_probe_start_invulnerability();
for(let i=0;i<17;i++){e.bk_demo_tick(0);assert(e.bk_demo_get(6)===1)}
e.bk_demo_tick(0);e.bk_demo_tick(0);assert(e.bk_demo_get(6)===0);
console.log('PASS: freestanding Wasm import contract, original normal integration, invulnerability expiry');
})();
