const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const read=p=>fs.readFileSync('docs/'+p,'utf8')
test('every foundation unit, AI lesson and written CS exercise is scheduled once',()=>{
  const plan=JSON.parse(read('academy.js').split('const PLAN = ')[1].split(';\n')[0])
  assert.equal(plan.length,30)
  for(const [key,n] of [['math',36],['cs',20],['ai',30]]){
    assert.deepEqual(plan.flatMap(d=>d[key]).sort((a,b)=>a-b),Array.from({length:n},(_,i)=>i+1))
  }
  const html=read('index.html')
  const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1])
  assert.equal(new Set(ids).size,ids.length)
  for(const file of html.matchAll(/<script src="([^"]+)"/g)){
    const js=read(file[1].split('?')[0]);new Function(js)
    for(const ref of js.matchAll(/\$\(['"]([\w-]+)['"]\)/g))assert(ids.includes(ref[1])||read('layout.js').includes('id="'+ref[1]+'"'),file[1]+ref[1])
  }
})
test('studio options respect constraints and yield an editable slide archive',async()=>{
 const {generateLayouts,swatches,editableReport}=new Function(read('layout.js')+';return {generateLayouts,swatches,editableReport}')()
 const plans=generateLayouts(20,14,25,84,'fit')
 assert.equal(plans.length,3)
 for(const p of plans){
  assert(Math.abs(p.rooms.reduce((a,r)=>a+r.area,0)-280)<1e-6)
  assert(p.rooms.slice(0,4).every(r=>r.area>=25))
 }
 assert.equal(generateLayouts(10,9,45,50,'fit').length,0)
 const doc=await editableReport(JSON.parse(read('runtime/slide-base.json')),plans[0],swatches[0],'A').arrayBuffer()
 assert.equal(Buffer.from(doc).subarray(0,2).toString(),'PK')
})
