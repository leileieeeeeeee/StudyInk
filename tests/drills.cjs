const {readFileSync:r}=require('node:fs')
const test=require('node:test')
const assert=require('node:assert/strict')
const tasks=JSON.parse(r('docs/drills.js','utf8').split('const DRILLS = ')[1].split(';\n')[0])
const wasm=r('docs/runtime/micropython.wasm')
test('30 local MicroPython programs, including every boundary case',async()=>{
 const {loadMicroPython}=await import('../docs/runtime/micropython.mjs')
 const run=new Function('loadMicroPython','self',r('docs/runtime/driver.js','utf8')+'\nreturn runCases')(loadMicroPython,{})
 assert.equal(tasks.length,30)
 const problems=[]
 for(const row of tasks){
   const o=await run({wasm,program:row[8],cases:row[7]})
   if(o.error||o.results.length!==row[7].length||o.results.some(v=>!v.pass))problems.push([row[0],o])
 }
 assert.deepEqual(problems,[])
 const failed=await run({wasm,program:'def solve(a):\n    return 0',cases:[[1,2]]})
 assert.equal(failed.results[0].pass,false)
})
