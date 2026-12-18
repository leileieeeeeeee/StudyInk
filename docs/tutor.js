// Conversations are scoped to the exercise or the exact submitted version.
const tutor = (() => {
  const memory=new Map(), pending=new Set()
  const elem=(tag,cls='',content='')=>{
    const node=document.createElement(tag)
    node.className=cls
    node.textContent=content
    return node
  }
  function read(key){
    if(memory.has(key))return memory.get(key)
    try{
      const a=JSON.parse(localStorage.getItem(key)||'[]')
      if(Array.isArray(a))return a.filter(t=>typeof t?.q==='string'&&typeof t.a==='string')
    }catch{}
    return []
  }
  function panel({day,part=-1,result,id,pages,getPages,code,example,draft}){
    const topic=code?'code':'lesson'
    const key='studyink-chat-v1-'+[topic,day,part,id||'lesson'].join('-')
    const box=elem('div','tutor screen')
    const header=elem('div','tutorTitle')
    header.append(elem('strong','',result?'就这份批改继续问':'问 AI 助教'),elem('small','',result?'已关联识别过程和评语':code?'已关联练习要求':'已关联本题与解法'))
    const log=elem('div','chatLog');log.setAttribute('role','log')
    function render(){
      log.replaceChildren()
      for(const {q,a} of read(key)){
        log.append(elem('div','fromMe',q),elem('div','fromTutor',a))
      }
      log.scrollTop=log.scrollHeight
    }
    render()
    const chips=elem('div','quickQuestions')
    const field=elem('textarea','chatInput')
    field.rows=2;field.maxLength=1200
    field.placeholder=result?'我这一步为什么不成立？也可以补充你写的那一行。':'哪一步没看懂？写下你的问题…'
    field.setAttribute('aria-label',(part>=0?'第 '+(part+1)+' 小题':'本题')+'追问')
    const prompts=draft?['我看不懂题，第一行怎么写？','请按要点帮我检查草稿','这类简答题怎么组织语言？']:code?['手推第一组样例','给我一个提示，先不写代码','怎么分析时间和空间复杂度？']:
      day===33&&(part===2||result)?['什么是有理化？','怎样选择共轭式？',result?'我写的有理化哪一步不等价？':'为什么要分子分母一起乘？']:
      result?['第一处错误在哪一行？','按我的思路能做对吗？','能换个简单例子吗？']:
      ['从最基础讲起','为什么能这样变形？','再出一道同类题']
    for(const q of prompts){
      const b=elem('button','',q);b.type='button';b.onclick=()=>{field.value=q;field.focus()}
      chips.append(b)
    }
    const send=elem('button','primary','发送');send.type='button'
    const opt=elem('input');opt.type='checkbox'
    const label=elem('label','includePage')
    label.append(opt,draft?'附上我的文字草稿':code?'附上当前代码':'重新查看原答题纸（不含草稿）')
    const controls=elem('div','chatActions')
    const notice=elem('small','chatNotice')
    notice.textContent='对话只存本机。发送时会带上题目、相关解析'+(result?'、识别文本和批改':'')+'及最近 6 轮对话，OpenAI API 按用量计费。'
    if(pages||getPages||code||draft) controls.append(label)
    const state=elem('span','chatState')
    state.setAttribute('role','status')
    controls.append(state,send)
    box.append(header,log,chips,field,controls,notice)
    function lock(v){send.disabled=v;field.disabled=v;opt.disabled=v;chips.inert=v;send.textContent=v?'回答中…':'发送'}
    async function submit(){
      const q=field.value.trim()
      if(!q){field.focus();return}
      if(pending.has(key))return
      pending.add(key);lock(true);state.textContent='正在连接…'
      try{
        const original=opt.checked&&!code&&!draft?(pages||await getPages()||[]).filter(p=>p.type==='a'):[]
        if(opt.checked&&!code&&!draft&&!original.length)throw Error('未找到原答卷，可取消勾选并直接写出该行。')
        const thread=read(key)
        const history=thread.slice(-6).map(t=>({q:t.q,a:t.a.slice(0,3600)}))
        const context=code?example+(opt.checked?'\n当前代码\n'+code():''):undefined
        if(context?.length>4000)throw Error('代码过长。请只粘贴要讨论的几行。')
        const reply=await studyCloud.call('ask',{topic,day,part,ask:q,draft:opt.checked&&draft?draft():undefined,history,feedback:result,example:context,pages:original})
        if(typeof reply?.reply!=='string'||!reply.reply.trim())throw Error('没有收到完整回答。')
        const updated=[...thread,{q,a:reply.reply}]
        memory.set(key,updated)
        state.textContent=''
        try{localStorage.setItem(key,JSON.stringify(updated))}catch{state.textContent='存储空间不足，仅本页保留。'}
        field.value='';opt.checked=false;render()
        document.dispatchEvent(new CustomEvent('tutor-updated',{detail:key}))
      }catch(e){state.textContent=e.message}
      finally{pending.delete(key);lock(false)}
    }
    box.dataset.thread=key
    box.refreshHistory=render
    field.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&!e.isComposing){e.preventDefault();submit()}}
    send.onclick=submit
    return box
  }
  document.addEventListener('tutor-updated',e=>{
    for(const el of document.querySelectorAll('.tutor'))if(el.dataset.thread===e.detail)el.refreshHistory()
  })
  document.addEventListener('toggle',e=>{
    if(e.target.open)e.target.querySelectorAll('.chatLog').forEach(l=>l.scrollTop=l.scrollHeight)
  },true)
  return panel
})()
