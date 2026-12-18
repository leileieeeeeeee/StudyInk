let drillIndex=1,enginePromise
async function checkProgram(program,cases){
  if(location.protocol==='file:')throw Error('请从线上网站打开运行环境。')
  if(!enginePromise){
    enginePromise=Promise.all(['micropython.mjs','micropython.wasm','driver.js'].map(async f=>{
      const r=await fetch('runtime/'+f,{signal:AbortSignal.timeout(18000)})
      if(!r.ok) throw Error('运行组件加载失败，请检查网络。')
      return f.endsWith('wasm')?new Uint8Array(await r.arrayBuffer()):r.text()
    })).catch(e=>{enginePromise=null;throw e})
  }
  const [engine,wasm,driver]=await enginePromise
  return new Promise((ok,bad)=>{
    const frame=document.createElement('iframe')
    frame.setAttribute('sandbox','allow-scripts')
    frame.title='独立运行 Python';frame.hidden=true
    const timer=setTimeout(()=>end(null,Error('运行超时，检查循环或刷新页面。')),10000)
    function end(v,err){
      clearTimeout(timer);window.removeEventListener('message',receive);frame.remove()
      if(err)bad(err);else ok(v)
    }
    function receive(e){
      if(e.source===frame.contentWindow&&e.origin==='null')end(e.data)
    }
    window.addEventListener('message',receive)
    frame.onload=()=>frame.contentWindow.postMessage({engine,wasm,driver,program,cases},'*')
    frame.src='python-box.html';document.body.append(frame)
  })
}
const programStart='def solve(a):\n    # 在这里写解法，返回结果\n    return None'
function updateDrills(){
  let total=0
  all('#drillList button').forEach((b,i)=>{
    const done=studyGet('codeDone'+(i+1),false)
    if(done)total++
    b.classList.toggle('finished',done)
    b.setAttribute('aria-current',i+1===drillIndex?'step':'false')
  })
  put('codeTotal',total+' / 30')
}
function showDrill(n){
  if(n<1||n>30)return
  const [id,title,slug,skill,question,hint,cost,cases,reference]=DRILLS[n-1]
  drillIndex=n;studySet('drillIndex',n)
  put('drillLabel','DAY '+pad(n)+'　/　自编热身')
  $('drillPick').value=n
  put('drillTitle',skill);put('drillQ',question)
  put('firstCase','输入 a = '+JSON.stringify(cases[0][0])+'　 →　返回 '+JSON.stringify(cases[0][1]))
  put('hintContent',hint);put('refProgram',reference)
  const [t,s]=cost.split(' / ')
  put('refCost','时间 O('+t+')　·　空间 O('+s+')　·　n、m 表示输入规模')
  $('drillHint').open=$('refCode').open=false
  $('editor').value=studyGet('program'+n,programStart)
  put('runLog',studyGet('report'+n,'完成 solve(a) 后运行测试。卡住时可以展开参考程序。'))
  put('realProblem','#'+id+'　'+title)
  $('lcCn').href='https://leetcode.cn/problems/'+slug+'/'
  $('lcEn').href='https://leetcode.com/problems/'+slug+'/'
  $('codeTutor').replaceChildren(tutor({day:n,code:()=>$('editor').value,example:question+'　'+$('firstCase').textContent+'\n参考程序\n'+reference}))
  for(const key of ['codeDone','lcDone']){
    $(key).checked=studyGet(key+n,false)
    $(key).onchange=()=>{studySet(key+n,$(key).checked);updateDrills()}
  }
  $('codePrev').disabled=n===1;$('codeNext').disabled=n===30
  updateDrills();view('code')
}
function initCode(){
  DRILLS.forEach(([id,,,skill],i)=>{
    const label=pad(i+1)+'　'+skill+' · '+id
    const b=cNew('button',label);b.onclick=()=>showDrill(i+1);$('drillList').append(b)
    const o=cNew('option',label);o.value=i+1;$('drillPick').append(o)
  })
  $('drillPick').onchange=e=>showDrill(+e.target.value)
  $('codePrev').onclick=()=>showDrill(drillIndex-1)
  $('codeNext').onclick=()=>showDrill(drillIndex+1)
  const ed=$('editor')
  ed.oninput=()=>{
    studySet('program'+drillIndex,ed.value)
    studySet('report'+drillIndex,'已编辑，请重新运行。')
    put('runLog','已编辑，请重新运行。')
  }
  function insert(value){
    ed.setRangeText(value,ed.selectionStart,ed.selectionEnd,'end')
    ed.oninput();ed.focus()
  }
  $('fillSpaces').onclick=()=>insert('    ')
  ed.onkeydown=e=>{
    if(e.key==='Enter'&&!e.isComposing){
      e.preventDefault()
      if(e.ctrlKey||e.metaKey){$('runCode').click();return}
      const line=ed.value.slice(0,ed.selectionStart).split('\n').pop()
      insert('\n'+line.match(/^ */)[0]+(line.trimEnd().endsWith(':')?'    ':''))
    }
  }
  $('templateCode').onclick=()=>{
    if(ed.value!==programStart&&confirm('用初始模板替换本题的代码？')){ed.value=programStart;ed.oninput()}
  }
  $('copyCode').onclick=async()=>{
    try{await navigator.clipboard.writeText(ed.value);put('runLog','已复制编辑区的代码。')}
    catch{ed.focus();ed.select();put('runLog','已选中代码，请复制。')}
  }
  $('runCode').onclick=async()=>{
    const n=drillIndex,cases=DRILLS[n-1][7],src=ed.value
    if(!src.trim()||src.length>14000){put('runLog','请填写有效的 Python 程序，最多 14000 个字符。');return}
    $('runCode').disabled=true
    put('runLog','正在本机运行…')
    try{
      const result=await checkProgram(src,cases)
      if(studyGet('program'+n,programStart)!==src)return
      const outputs=result?.results||[]
      const count=outputs.filter(r=>r.pass).length
      const report=['通过 '+count+' / '+cases.length+' 组测试',...outputs.map((r,i)=>
        (r.pass?'✓ ':'× ')+JSON.stringify(cases[i][0])+' → '+r.actual+(r.pass?'':'  预期 '+JSON.stringify(cases[i][1])))]
      if(result?.error)report.push(result.error)
      if(result?.logs?.length)report.push('打印输出',...result.logs)
      if(count===cases.length&&!result.error){
        studySet('codeDone'+n,true)
        if(drillIndex===n)$('codeDone').checked=true
        updateDrills()
      }else if(!result?.error||result.error.includes('PythonError'))markForReview('code',n,true)
      studySet('report'+n,report.join('\n'))
      if(drillIndex===n)put('runLog',report.join('\n'))
    }catch(e){if(drillIndex===n)put('runLog','本次未运行完成。'+e.message)}
    finally{$('runCode').disabled=false}
  }
}
