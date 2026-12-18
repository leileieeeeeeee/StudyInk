// Local, offline smoke tests. No real users, credentials, handwriting or API calls.
const test = require("node:test")
const assert = require("node:assert/strict")
const {readFileSync} = require("node:fs")
const {stripTypeScriptTypes} = require("node:module")
const {randomUUID} = require("node:crypto")
const read = path => readFileSync(path,"utf8")
const sheet = Buffer.alloc(36)
sheet.set([137,80,78,71,13,10,26,10])
sheet.writeUInt32BE(1350,16)
sheet.writeUInt32BE(1800,20)
const page = {type:'a',page:1,uri:'data:image/png;base64,'+sheet.toString('base64')}
const payload = {day:31,notes:'',pages:[page]}
const feedback = {transcript:'2² = 4',uncertain:'无',steps:'正确',first_error:'无',hint:'继续',practice:'f(3)'}
const files = ['lessons','calculus','cloud','ink'].map(n=>read('docs/'+n+'.js'))
const bank = JSON.parse(files[0].match(/const D=(.*), W=/)[1]).concat(JSON.parse(files[1].match(/const MATH=(.*);/)[1]))
const cs=JSON.parse(read('docs/cs408.js').split('const CS = ')[1].split(';\nconst csSubjects')[0])
bank.push(...cs.map(r=>[r[0],'','','',r[1],r[4]]))
const server = read('supabase/functions/studyink-grade/index.ts')
test("all 86 lessons match the server reference and every literal element id exists",()=>{
  assert.equal(bank.length,86)
  assert.deepEqual(JSON.parse(server.split("const lessons: string[][] = ")[1].split("\nconst fields")[0]),bank.map(r=>[r[0],r[4],r[5]]))
  const ids = new Set([...read('docs/index.html').matchAll(/ id="([^"]+)"/g)].map(x=>x[1]))
  for (const f of files) {
    new Function(f)
    for(const m of f.matchAll(/(?:\$|el)\(['"]([\w-]+)['"]\)/g))assert(ids.has(m[1]),m[1])
  }
})
test("only a verified owner can submit an answer to the model",async()=>{
  let handler, owner=false, count=0, quota=0
  const resp = data=>Response.json(data)
  const fake = async (url,init)=>{
    if(url.endsWith('/auth/v1/user'))return resp({id:'owner',email_confirmed_at:'yes'})
    if(url.includes('studyink_owners'))return resp(owner?[{user_id:'owner'}]:[])
    if(url.endsWith('studyink_requests')){quota++;return new Response(null,{status:201})}
    assert.equal(url,'https://api.openai.com/v1/responses')
    const r=JSON.parse(init.body)
    assert.equal(r.store,false)
    assert.equal(r.input[0].content[2].image_url,page.uri)
    assert(r.input[0].content[0].text.includes(bank[30][4].split('\n')[0]))
    count++
    return resp({status:'completed',output:[{type:'message',content:[{type:'output_text',text:JSON.stringify(feedback)}]}]})
  }
  new Function('Deno','fetch',stripTypeScriptTypes(server))({env:{get:()=> 'mock'},serve:fn=>handler=fn},fake)
  const send = (body,authorization='Bearer a.b.c',origin='https://leileieeeeeeee.github.io')=>handler(
    new Request("https://unit.invalid",{method:'POST',headers:{origin,authorization},body:JSON.stringify(body)}))
  const valid={...payload,action:"grade",requestId:randomUUID()}
  assert.equal((await send(valid,'')).status,401)
  assert.equal((await send(valid)).status,403)
  owner=true
  assert.equal((await send(valid,undefined,'https://other.invalid')).status,403)
  assert.equal((await send({action:'status'})).status,200)
  for (const pages of [[],[{...page,type:'s'}],Array(7).fill(page),[{...page,uri:'https://invalid.invalid/image'}]]) {
    assert.equal((await send({...valid,pages})).status,400)
  }
  assert.equal(count,0)
  assert.equal(quota,0)
  assert.deepEqual(await (await send(valid)).json(),{result:feedback})
  assert.equal(count,1)
  assert.equal(quota,1)
})
test("saving, restoring and syncing a batch result never contacts the model",async()=>{
  const elements = {}, snaps=new Map(), rows=[]
  const document={getElementById:id=>elements[id]??={value:'test',reset(){},showModal(){},close(){this.onclose()}}}
  const fake=async (url,o)=>{
    const path=new URL(url).pathname, body=o.body?JSON.parse(o.body):null
    if(path.endsWith('/token')) return Response.json({user:{id:'me'},expires_at:Date.now()/1000+600,access_token:'mock'})
    if(path.includes('/functions/')){assert.equal(body.action,'status');return Response.json({owner:true,ready:true})}
    if(path.includes('/storage/')){
      const k=path.split('/').pop()
      if(body){snaps.set(k,body);return Response.json({success:true})}
      return Response.json(snaps.get(k))
    }
    assert(path.endsWith('/studyink_submissions'))
    if(o.method==='PATCH') rows[0].feedback=body.feedback
    else if(body) rows.push(body)
    return Response.json(rows)
  }
  const cloud=new Function('fetch','location','document',files[2]+'\nreturn studyCloud')(fake,{origin:'https://leileieeeeeeee.github.io'},document)
  const login=cloud.account()
  await elements.loginForm.onsubmit({preventDefault(){}})
  await login
  let local={id:'abc123-ab123',when:1,rev:1,payload}
  const jobs=async x=>x?(local=x):local?[local]:[]
  const sync=()=>cloud.sync(jobs,()=>{})
  await sync()
  assert.equal(snaps.size,1)
  assert.equal(rows.length,1)
  local=null
  await sync()
  assert.deepEqual(local.payload,payload)
  local.result=feedback
  await sync()
  local=null
  await sync()
  assert.deepEqual(local.result,feedback)
  assert.equal(rows.length,1)
})

test("follow-ups carry only the selected question, optional handwriting and recent turns",async()=>{
 let handler, body, calls=0
 const fake=async (url,o)=>{
   if(url.endsWith('/auth/v1/user'))return Response.json({id:'owner',email_confirmed_at:'yes'})
   if(url.includes('studyink_owners'))return Response.json([{user_id:'owner'}])
   if(url.endsWith('studyink_requests'))return new Response(null,{status:201})
   calls++;body=JSON.parse(o.body)
   return Response.json({status:'completed',output:[{type:'message',content:[{type:'output_text',text:'讲解'}]}]})
 }
 new Function('Deno','fetch',stripTypeScriptTypes(server))({env:{get:()=> 'mock'},serve:fn=>handler=fn},fake)
 const send=(data,token='Bearer a.b.c')=>handler(new Request('https://example.invalid',{method:'POST',headers:{authorization:token},body:JSON.stringify({action:'ask',day:33,topic:'lesson',part:2,ask:'为什么要同乘？',history:[{q:'共轭？',a:'平方差'}],requestId:randomUUID(),...data})}))
 assert.equal((await send({},'')).status,401)
 for(const bad of [{ask:''},{history:Array(7).fill({q:'q',a:'a'})},{part:3},{day:87},{feedback:{}}])assert.equal((await send(bad)).status,400)
 assert.equal(calls,0)
 assert.equal((await (await send({})).json()).reply,'讲解')
 assert.equal(body.store,false)
 assert.equal(body.input.length,4)
 const context=JSON.parse(body.input[0].content[0].text)
 assert(context.question.startsWith('③')&&!context.question.includes('②'))
 assert.equal(body.input[0].content.length,1)
 assert.equal(body.input[2].content,'平方差')
 assert.equal((await send({day:66,part:-1,feedback,pages:[page]})).status,200)
 assert.equal(body.input[0].content[2].image_url,page.uri)
 assert.deepEqual(JSON.parse(body.input[0].content[0].text).previousReview,feedback)
})
