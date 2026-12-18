(()=>{
'use strict';
const root=$('ink'), cards={}, names={a:'答题纸',s:'草稿纸'}, WIDE=900,HIGH=1200,SCALE=1.5;
const page=()=>({strokes:[],paper:'grid'}), notebook=()=>({a:[page()],s:[{strokes:[],paper:'ruled'}],at:{a:0,s:0},marks:[],revision:0});
const paperSize=()=>matchMedia('(min-width:761px)').matches;
let doc,idx,selected='a',layout='both',color='#132f4a',rub=false,active=null,redoMap=new WeakMap(),pen=false;
let backend=false,proofs=[],busy=false,runInfo='',lastProblem=false,opening=false,saving=0;
const memory=new Map(), db=new Promise(resolve=>{
 try{
  const r=indexedDB.open('studyink-drafts-v1',1);
  r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('notes'))r.result.createObjectStore('notes')};
  r.onsuccess=()=>resolve(r.result);r.onerror=r.onblocked=()=>resolve(null)
 }catch(e){resolve(null)}
});
const val=(id,t,err=false)=>{put(id,t);$(id).classList.toggle('problem',err)};
const here=k=>doc[k][doc.at[k]], noteKey=i=>'ink-day-v1-'+i;
const dbop=(base,i,value)=>new Promise((ok,bad)=>{
 const tx=base.transaction('notes',value?'readwrite':'readonly'),os=tx.objectStore('notes'),r=value?os.put(value,i):os.get(i);
 tx.oncomplete=()=>ok(r.result);tx.onerror=tx.onabort=()=>bad(tx.error);
});
async function loadPage(i){
 if(memory.has(i))return memory.get(i);
 const base=await db;let a,b,failed=false;
 try{if(base)a=await dbop(base,i)}catch(e){failed=true}
 try{b=JSON.parse(localStorage.getItem(noteKey(i))||'null')}catch(e){if(!base)failed=true}
 if(failed&&!a&&!b)throw Error('无法读取本机笔迹，请检查浏览器存储权限。');
 const rec=b&&(!a||b.updated>a.updated)?b:(a||notebook());memory.set(i,rec);return rec
}
async function persist(){
 const id=idx,record=doc,seq=++saving;
 record.updated=Date.now();val('inkSave','正在保存…');
 const base=await db;
 try{
  if(!base)throw Error();
  await dbop(base,id,record);
  if(seq===saving)val('inkSave','已存至本机')
 }catch(e){
  try{localStorage.setItem(noteKey(id),JSON.stringify(record));if(seq===saving)val('inkSave','已存至本机')}
  catch(err){if(seq===saving)val('inkSave','本机存储不足，请先保存答卷图片',true)}
 }
}
function makePad(k){
 const el=document.createElement('div');el.id='p-'+k;el.className='pad';
 el.innerHTML='<div class="pad-head"><b>'+names[k]+'</b><select aria-label="'+names[k]+'样式"><option value="grid">网格</option><option value="ruled">横线</option><option value="plain">白纸</option></select><div class="grow"></div><button aria-label="上一页">‹</button><span></span><button aria-label="下一页">›</button><button>＋ 加页</button></div><div class="ink-scroll"><div class="paper"><canvas width="1350" height="1800" aria-label="'+names[k]+'手写区"></canvas></div></div>';
 $('panes').append(el);
 const q=s=>el.querySelector(s),canvas=q('canvas'),ctx=canvas.getContext('2d'),[prev,next,add]=el.querySelectorAll('button');
 ctx.scale(SCALE,SCALE);
 const p=cards[k]={el,canvas,ctx,paper:q('.paper'),scroll:q('.ink-scroll'),sel:q('select'),current:q('span'),prev,next,add};
 const resize=()=>p.paper.style.setProperty('--pitch',(p.paper.clientWidth/22.5)+'px');
 new ResizeObserver(resize).observe(p.paper);
 el.querySelector('.pad-head').onpointerdown=()=>activate(k);
 p.sel.onchange=()=>{end();activate(k);here(k).paper=p.sel.value;refresh(k);persist()};
 const go=(n,append=false)=>{end();if(append){if(doc[k].length>=12)return;doc[k].push({...page(),paper:here(k).paper})}
  doc.at[k]=Math.max(0,Math.min(n,doc[k].length-1));activate(k);refresh(k);p.scroll.scrollTop=0;persist()};
 prev.onclick=()=>go(doc.at[k]-1);next.onclick=()=>go(doc.at[k]+1);add.onclick=()=>go(doc[k].length,true);
 canvas.onpointerdown=e=>start(e,k);canvas.onpointermove=move;
 canvas.onpointerup=e=>{if(active&&active.id===e.pointerId){addPoints(e);end()}};
 canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(active&&active.id===e.pointerId)end()};
 canvas.oncontextmenu=e=>e.preventDefault()
}
function activate(k){
 selected=k;
 for(const j of ['a','s'])cards[j].el.classList.toggle('focus',k===j);
 controls()
}
function controls(){
 const p=here(selected);
 $('undo').disabled=!p.strokes.length;$('redo').disabled=!redoMap.get(p)?.length;$('clear').disabled=!p.strokes.length;
 for(const b of all('[data-pen]'))b.setAttribute('aria-pressed',String(!rub&&b.dataset.pen===color));
 $('rubber').setAttribute('aria-pressed',String(rub));
 val('inkStatus',names[selected]+' · 第 '+(doc.at[selected]+1)+' 页　'+(rub?'橡皮擦':pen?'仅接受触控笔':'支持笔、手指、鼠标'))
}
function setMode(m){
 end();layout=m==='both'&&!paperSize()?'a':m;root.dataset.mode=layout;
 all('button[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===layout)));
 activate(layout==='both'?selected:layout);
}
function refresh(k){
 const ui=cards[k],p=here(k),n=doc.at[k]+1;
 ui.sel.value=p.paper;ui.paper.dataset.paper=p.paper;ui.current.textContent=n+' / '+doc[k].length;
 ui.prev.disabled=n===1;ui.next.disabled=n===doc[k].length;ui.add.disabled=doc[k].length>=12;
 ui.ctx.clearRect(0,0,WIDE,HIGH);
 for(const s of p.strokes){if(s.clear)ui.ctx.clearRect(0,0,WIDE,HIGH);else for(let j=0;j<s.pts.length;j+=3)segment(ui.ctx,s,j)}
 controls()
}
function segment(ctx,s,j){
 const a=s.pts;
 ctx.globalCompositeOperation=s.erase?'destination-out':'source-over';
 ctx.strokeStyle=ctx.fillStyle=s.color;ctx.lineCap=ctx.lineJoin='round';ctx.lineWidth=a[j+2];
 ctx.beginPath();
 if(j===0){ctx.arc(a[0],a[1],a[2]/2,0,Math.PI*2);ctx.fill()}
 else{ctx.moveTo(a[j-3],a[j-2]);ctx.lineTo(a[j],a[j+1]);ctx.stroke()}
}
function start(e,k){
 if(active||e.button!==0&&e.button!==5||pen&&e.pointerType!=='pen')return;
 e.preventDefault();activate(k);
 const ui=cards[k];ui.canvas.setPointerCapture(e.pointerId);
 active={id:e.pointerId,k,box:ui.canvas.getBoundingClientRect(),s:{color,erase:rub||e.button===5,pts:[]}};
 addPoints(e)
}
function addPoints(e){
 const {s,box,k}=active;
 let es=e.getCoalescedEvents?.()||[];if(!es.length)es=[e];
 for(const v of es){
  const x=Math.round((v.clientX-box.left)*WIDE/box.width*10)/10,y=Math.round((v.clientY-box.top)*HIGH/box.height*10)/10;
  if(!Number.isFinite(x+y))continue;
  const a=s.pts,n=a.length;if(n&&Math.hypot(x-a[n-3],y-a[n-2])<.45)continue;
  const pressure=(e.pointerType==='pen'&&v.pressure>0) ? .65+Math.min(1,v.pressure)*.85 : 1;
  a.push(x,y,s.erase?36:Math.round(100*pressure*Number($('nib').value))/100);
  segment(cards[k].ctx,s,n)
 }
}
function move(e){if(active&&e.pointerId===active.id){e.preventDefault();addPoints(e)}}
function changed(k){doc.revision++;controls();persist()}
function end(){
 if(!active)return;
 const {k,s}=active;active=null;
 if(!s.pts.length)return;
 const p=here(k);p.strokes.push(s);redoMap.delete(p);changed(k)
}
function rewind(again=false){
 end();const p=here(selected),future=redoMap.get(p)||[];
 if(again&&future.length)p.strokes.push(future.pop());else if(!again&&p.strokes.length)future.push(p.strokes.pop());else return;
 redoMap.set(p,future);refresh(selected);changed(selected)
}
makePad('a');makePad('s');
$('undo').onclick=()=>rewind();$('redo').onclick=()=>rewind(true);
$('clear').onclick=()=>{end();put('confirmLabel','仅清空'+names[selected]+'的第 '+(doc.at[selected]+1)+' 页。可以撤销。');const dlg=$('inkConfirm');dlg.returnValue='cancel';dlg.showModal()};
$('inkConfirm').onclose=()=>{if($('inkConfirm').returnValue==='yes'){const p=here(selected);p.strokes.push({clear:true});redoMap.delete(p);refresh(selected);changed(selected)}};
all('[data-pen]').forEach(b=>b.onclick=()=>{end();rub=false;color=b.dataset.pen;controls()});
$('rubber').onclick=()=>{end();rub=!rub;controls()};$('nib').onchange=()=>{rub=false;controls()};
$('penOnly').onchange=()=>{end();pen=$('penOnly').checked;controls()};
all('button[data-mode]').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
window.addEventListener('resize',()=>{if(!root.hidden){end();if(layout==='both'&&!paperSize())setMode(selected)}});
window.addEventListener('pagehide',end);document.addEventListener('visibilitychange',()=>{if(document.hidden)end()});
let endpoint=null,serverBusy=false,hasAnswer=false;
function resetLink(){
 linkSeq++;serverBusy=false;
 endpoint=null;put('linkAI','1　连接 AI');$('linkAI').disabled=false;$('grade').disabled=true;
}
async function openInk(){
 if(opening)return;opening=true;
 try{
  idx=!$('cs').hidden?66+csIndex:$('calc').hidden?day:30+cIndex;doc=await loadPage(idx);const d=D[idx-1];
  put('saveWhere','交卷只存此浏览器 · 默认不含草稿 · 从纸边滑动');put('inkDay',labelOf(idx));put('inkTitle',d[0]+'　·　点击收起或展开题目');put('inkText',d[4]);put('reviewDay',labelOf(idx)+'　交卷与反馈');put('reviewQuestion',d[4]);
  $('markupNotes').value='';$('review').hidden=true;$('inkQuestion').open=true;
  $('outbox').hidden=$('sentToast').hidden=true;document.body.classList.add('inked');document.querySelector('body > header').inert=true;document.querySelector('body > .wrap').inert=true;
  root.hidden=false;selected='a';setMode(paperSize()?'both':'a');refresh('a');refresh('s');for(const ui of Object.values(cards))ui.scroll.scrollTop=0;
  put('inkTip','写完点「提交答卷」。快照保存在本机，稍后可到答卷箱同步或统一批改。');
  val('inkSave',doc.updated?'已恢复本机记录':'本机自动保存');$('inkExit').focus()
 }catch(e){val('inkTip','无法打开笔记。'+e.message,true)}finally{opening=false}
}
function closeInk(){
 end();root.hidden=true;document.body.classList.remove('inked');document.querySelector('body > header').inert=false;document.querySelector('body > .wrap').inert=false;
 resetLink();clearProofs();$(idx>66?'csInk':idx>30?'calcInk':'startInk').focus({preventScroll:true})
}
$('csInk').onclick=$('calcInk').onclick=$('startInk').onclick=openInk;$('inkExit').onclick=closeInk;
document.addEventListener('keydown',e=>{
 if(root.hidden||$('loginSheet').open||$('inkConfirm').open||e.target.tagName==='TEXTAREA'||e.target.tagName==='INPUT')return;
 if(!$('outbox').hidden){if(e.key==='Escape'&&!queueBusy)$('outBack').click();return}
 if(e.key==='Escape'){if(!$('review').hidden)edit();else closeInk()}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&$('review').hidden){e.preventDefault();rewind(e.shiftKey)}
});
const out=document.createElement('canvas');out.width=1350;out.height=1800;
const ctx=out.getContext('2d',{willReadFrequently:true});ctx.scale(SCALE,SCALE);
const small=document.createElement('canvas');small.width=225;small.height=300;
const sc=small.getContext('2d',{willReadFrequently:true});
function raster(p){
 if(!p.strokes.length)return null;ctx.clearRect(0,0,WIDE,HIGH);
 for(const s of p.strokes){if(s.clear)ctx.clearRect(0,0,WIDE,HIGH);else for(let j=0;j<s.pts.length;j+=3)segment(ctx,s,j)}
 sc.clearRect(0,0,225,300);sc.drawImage(out,0,0,225,300);
 const bytes=sc.getImageData(0,0,225,300).data;let seen=false;
 for(let i=3;i<bytes.length;i+=4)if(bytes[i]){seen=true;break}
 if(!seen)return null;
 ctx.globalCompositeOperation='destination-over';ctx.fillStyle='#ffffff';ctx.fillRect(0,0,WIDE,HIGH);
 return out.toDataURL('image/png')
}
function clearProofs(){$('proofs').replaceChildren();proofs=[]}
function buildProofs(){
 clearProofs();hasAnswer=false;
 for(const k of ($('withScratch').checked?['a','s']:['a'])){
  doc[k].forEach((p,i)=>{
   const uri=raster(p);if(!uri)return;
   const name=(idx>66?'CS'+pad(idx-66):idx>30?'Calc'+pad(idx-30):'Day'+pad(idx))+'-'+(k==='a'?'answer':'scratch')+'-'+(i+1)+'.png';
   const label=names[k]+' · 第 '+(i+1)+' 页';
   const pic=document.createElement('img'),f=document.createElement('figure'),cap=document.createElement('figcaption'),download=document.createElement('a');
   pic.src=uri;pic.alt=label;pic.onclick=()=>pic.classList.toggle('zoom');download.className='download';download.textContent='保存 PNG';download.download=name;download.href=uri;
   cap.textContent=label;cap.append(download);f.append(pic,cap);$('proofs').append(f);
   proofs.push({type:k,page:i+1,uri,name});if(k==='a')hasAnswer=true
  })
 }
 $('shareInk').hidden=!(navigator.share&&navigator.canShare&&proofs.length);
 $('privacy').textContent='连接只核对登录和服务状态。确认后会把本题、参考解法、所选图片和补充说明交给 OpenAI，按 API 用量计费。单份反馈保存在本机的本题批改记录。'+(proofs.some(p=>p.type==='s')?'已包含草稿。':'不含草稿。');
 refreshSend()
}
function refreshSend(){
 const invalid=!hasAnswer||proofs.length>6;
 $('grade').disabled=invalid||!endpoint||busy||serverBusy;
 $('linkAI').disabled=busy||serverBusy||!!endpoint;
 $('withScratch').disabled=busy;$('markupNotes').disabled=busy;
 let hint=busy?'AI 正在识别并逐步检查。可以返回书写，结果会存入提交日的记录。':!hasAnswer?'答题纸还没有笔迹。请先在答题纸写下步骤。':proofs.length>6?'本次超过 6 页。请取消附加草稿或把内容整理至 6 页以内。':endpoint?'连接成功。待上传 '+proofs.length+' 页，请核对上方图片。':'待交 '+proofs.length+' 页。当前尚未上传。';
 if(serverBusy)hint='仅检查批改服务，尚未传送答卷…';
 val('aiNotice',hint,!busy&&invalid)
}
function edit(){$('review').hidden=true;resetLink();clearProofs();$('preview').focus()}
$('editInk').onclick=$('continueEdit').onclick=edit;
function showReview(historyOnly){
 end();resetLink();$('review').hidden=false;$('handoff').hidden=historyOnly;
 $('seeHistory').hidden=historyOnly;$('review').scrollTop=0;$('withScratch').checked=false;
 if(!historyOnly)buildProofs();showMarks();$('editInk').focus()
}
$('history').onclick=()=>showReview(true);$('preview').onclick=()=>showReview(false);
$('withScratch').onchange=()=>{resetLink();buildProofs()};
$('seeHistory').onclick=()=>$('records').scrollIntoView({block:'center'});
$('shareInk').onclick=async()=>{
 try{
  const files=proofs.map(p=>{const raw=atob(p.uri.split(',')[1]);return new File([Uint8Array.from(raw,ch=>ch.charCodeAt(0))],p.name,{type:'image/png'})});
  if(!navigator.canShare({files}))throw Error();
  await navigator.share({files,text:'请先誊写手算过程，再指出第一处错误并给提示。不确定的字迹请向我核实。题目为 '+D[idx-1][4]})
 }catch(e){if(e.name!=='AbortError')val('aiNotice','此浏览器不支持直接分享，请逐页保存 PNG。',true)}
};
function showMarks(){
 const list=$('gradeList');list.replaceChildren();
 if(!doc.marks.length){list.textContent='还没有批改记录。';return}
 for(const item of doc.marks){
  const article=document.createElement('article'),heading=document.createElement('b');heading.textContent=item.time+'　'+item.pages+' 页'+(doc.revision!==item.rev?'　·　此前提交的版本':'');article.append(heading);
  if(item.error){const t=document.createElement('p');t.textContent=item.error;article.append(t)}
  else for(const [k,title] of Object.entries({transcript:'识别出的过程',uncertain:'需核对的符号',steps:'逐步检查',first_error:'首处错误或关键遗漏',hint:'下一步提示',practice:'同类巩固题'})){
   const h=document.createElement('h4'),p=document.createElement('p');h.textContent=title;p.textContent=item.result[k];if(k==='first_error')p.className='first';article.append(h,p)
  }
  if(item.result)article.append(tutor({day:idx,result:item.result,id:item.jobId||item.chatId||[item.rev,item.time].join('/'),
    pages:item.snapshot,getPages:item.jobId?async()=> (await jobs()).find(x=>x.id===item.jobId)?.payload.pages:null}))
  list.append(article)
 }
}
let linkSeq=0;
$('linkAI').onclick=async()=>{
 const id=++linkSeq;serverBusy=true;refreshSend();
 try{
  const r=await studyCloud.call('status');
  if(id!==linkSeq||$('review').hidden||root.hidden)return;
  if(r.ready!==true)throw Error('批改服务尚未配置密钥。');
  endpoint=true;put('linkAI','✓ 已连接');serverBusy=false;refreshSend()
 }catch(e){if(id===linkSeq){serverBusy=false;refreshSend();val('aiNotice',e.message,true)}}
 finally{if(id===linkSeq){serverBusy=false;$('linkAI').disabled=!!endpoint||busy}}
};
$('grade').onclick=async()=>{
 if(!endpoint||busy||$('grade').disabled)return;
 const sent=idx,original=doc,rev=doc.revision,receipt={rev,time:new Date().toLocaleString('zh-CN'),pages:proofs.length};
 const payload={day:idx,notes:$('markupNotes').value,pages:proofs.map(({type,page,uri})=>({type,page,uri}))};
 busy=true;refreshSend();
 try{const data=await studyCloud.call('grade',payload);if(!data.result?.transcript)throw Error('未收到可读批改结果。');receipt.result=data.result;receipt.chatId=crypto.randomUUID();receipt.snapshot=payload.pages.filter(p=>p.type==='a')}
 catch(e){receipt.error='本次批改未完成。'+e.message}
 finally{
  busy=false;original.marks.unshift(receipt);original.marks.length=Math.min(original.marks.length,5);
  if(doc===original)persist();else await saveOther(sent,original);
  if(!root.hidden){
   resetLink();refreshSend();showMarks();
   if(idx===sent){
    const msg=receipt.error||'本次批改完成，请先核对识别结果。';val('aiNotice',msg,!!receipt.error);val('inkStatus',msg,!!receipt.error);
    if(!$('review').hidden&&!receipt.error)$('records').scrollIntoView({block:'start'})
   }else val('inkStatus',labelOf(sent)+'已有反馈，请查看该日批改记录。')
  }
 }
};
async function saveOther(i,data){
 data.updated=Date.now();
 try{await dbop(await db,i,data)}catch(e){try{localStorage.setItem(noteKey(i),JSON.stringify(data))}catch(err){val('inkSave','本次记录仅在当前页面保留',true)}}
}

// Only the submit button creates a sealed copy. Normal writing never contacts a server.
let boxRows=[],boxEndpoint=null,queueBusy=false,stopBatch=false,submitting=false,boxFromCourse=false,outRev=0;
let syncing=false;
const boxName='studyink-outbox-v1';
const boxDb=new Promise(resolve=>{
 try{const r=indexedDB.open(boxName,1);r.onupgradeneeded=()=>r.result.createObjectStore('jobs',{keyPath:'id'});
 r.onsuccess=()=>resolve(r.result);r.onblocked=r.onerror=()=>resolve(null)}catch(e){resolve(null)}
});
async function jobs(item){
 const base=await boxDb;
 if(!base){
  const list=JSON.parse(localStorage.getItem(boxName)||'[]');
  if(item){localStorage.setItem(boxName,JSON.stringify([item,...list.filter(x=>x.id!==item.id)]));return}
  return list
 }
 return new Promise((ok,bad)=>{
  const tx=base.transaction('jobs',item?'readwrite':'readonly'),s=tx.objectStore('jobs'),r=item?s.put(item):s.getAll();
  tx.oncomplete=()=>ok(r.result);tx.onerror=tx.onabort=()=>bad(tx.error)
 })
}
function toast(msg,success=false){
 put('sentText',msg);$('sentToast').hidden=false;$('sentNext').hidden=!success||idx===30||idx===66||idx===D.length;put('sentNext',idx>30?'下一课 →':'下一天 →');$('sentBox').hidden=!success;
}
$('sentClose').onclick=()=>$('sentToast').hidden=true;
$('sentNext').onclick=async()=>{if(idx===30||idx===66||idx>=D.length)return;$('sentToast').hidden=true;edit();closeInk();if(idx>66){showCS(idx-65);return}if(idx>30){showCalc(idx-29);return}choose(idx+1);await openInk()};
async function submitLocal(previewed){
 if(submitting||busy||queueBusy)return;
 end();submitting=true;$('submitNow').disabled=$('savePreview').disabled=true;
 try{
  if(!previewed){$('withScratch').checked=false;buildProofs()}
  if(!hasAnswer){toast('请先在答题纸上写下运算步骤。');return}
  if(proofs.length>6){toast('一次最多交 6 页，请整理后再交。');return}
  const pages=proofs.map(({type,page,uri})=>({type,page,uri})),notes=previewed?$('markupNotes').value:'';
  const sent=idx,rev=doc.revision,when=Date.now(),payload={day:sent,pages,notes},stamp=when.toString(36)+'-'+Math.random().toString(36).slice(2,10);
  const previous=(await jobs()).filter(x=>x.payload.day===sent&&x.rev===rev).find(x=>JSON.stringify(payload)===JSON.stringify(x.payload));
  if(previous){toast('同一份答卷已提交，没有重复交卷。',true);return}
  const item={id:stamp,when,rev,payload};
  await jobs(item);
  let msg=labelOf(sent)+'答卷已存入本机待批改箱，未调用 AI。';
  if(!root.hidden&&sent===idx){if(previewed)edit();toast(msg,true)}
 }catch(e){toast('交卷未成功，浏览器可能没有可用空间。请预览并保存 PNG。')}
 finally{submitting=false;$('submitNow').disabled=$('savePreview').disabled=false;if(!previewed&&$('review').hidden)clearProofs()}
}
$('submitNow').onclick=()=>submitLocal(false);$('savePreview').onclick=()=>submitLocal(true);
function resetBatch(){
 boxEndpoint=null;outRev++;$('batchConnect').disabled=queueBusy;put('batchConnect','1　连接 AI');$('batchGrade').disabled=true
}
function checkedJobs(){return boxRows.filter(r=>r.pick?.checked&&!r.result&&!r.self)}
function updateBatch(){
 const n=checkedJobs().length;put('batchCount','已选 '+n+' 份');put('batchGrade','2　统一批改 '+n+' 份');
 $('batchGrade').disabled=queueBusy||!boxEndpoint||!n||busy;$('batchConnect').disabled=!n||!!boxEndpoint||queueBusy||busy;
 $('syncAll').disabled=$('account').disabled=syncing||queueBusy||busy;
  $('markRead').disabled=!n||queueBusy;$('allNew').disabled=$('clearSelect').disabled=queueBusy;
 for(const row of boxRows)if(!row.result&&!row.self)row.pick.disabled=queueBusy
}
function drawBox(){
 const list=$('outList');list.replaceChildren();
 const seen=new Set();let pending=0;
 for(const row of boxRows){
  const r=row.payload,d=r.day,done=!!(row.result||row.self),latest=!seen.has(d);seen.add(d);if(!done)pending++;
  const el=document.createElement('article'),l=document.createElement('label'),pick=document.createElement('input'),st=document.createElement('div');
  el.className='review-box'+(done?' finished':'');l.className='pick';pick.type='checkbox';pick.disabled=done;pick.checked=latest&&!done;
  pick.onchange=()=>{resetBatch();updateBatch();put('batchStatus','')};row.pick=pick;row.latest=latest;
  l.append(pick,labelOf(d)+'　'+D[d-1][0]+'　·　'+(row.result?'已批改':row.self?'已核对':latest?'待批改':'历史版'));
  st.className='statusline';st.textContent=new Date(row.when).toLocaleString('zh-CN')+'　'+r.pages.length+' 页　'+(row.synced?(row.result&&!row.syncedReview?'反馈待同步':'已同步'):'仅在此浏览器')+(r.pages.some(p=>p.type==='s')?'　含草稿':'');
  el.append(l,st);
  const details=document.createElement('details'),sum=document.createElement('summary'),q=document.createElement('p');sum.textContent='查看提交快照与题目';q.textContent=D[d-1][4];details.append(sum,q);
  if(r.notes){const t=document.createElement('p');t.textContent='补充　'+r.notes;details.append(t)}
  for(const pp of r.pages){
    const pic=document.createElement('img'),a=document.createElement('a');pic.loading='lazy';pic.alt=names[pp.type]+' '+pp.page;pic.src=pp.uri;
    a.textContent='保存 '+pic.alt;a.href=pp.uri;a.download=(d>66?'CS'+pad(d-66):d>30?'Calc'+pad(d-30):'Day'+pad(d))+'-'+pp.type+pp.page+'-'+row.id+'.png';details.append(a,pic)
  }
  el.append(details);
  if(row.result){
   const fb=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('div');s.textContent='查看批改与原式 · 继续问 AI';fb.append(s,p);p.className='feedback';
   p.textContent=['识别原式','需要核对','逐步检查','首处错误或遗漏','提示','巩固练习'].map((t,i)=>t+'\n'+row.result[['transcript','uncertain','steps','first_error','hint','practice'][i]]).join('\n\n');fb.append(tutor({day:d,id:row.id,result:row.result,pages:r.pages}));el.append(fb)
  }
  if(row.err){const p=document.createElement('p');p.style.color='#933519';p.textContent=row.err;el.append(p)}
  if(row.self){const undo=document.createElement('button');undo.textContent='恢复待批';undo.onclick=async()=>{if(queueBusy)return;await jobs({...withoutUI(row),self:false});await readBox()};el.append(undo)}
  list.append(el)
 }
 if(!boxRows.length)list.textContent='还没有提交。写好步骤后点击「提交答卷」，这里会保留每次交卷的版本。';
 $('batchControls').hidden=!pending;resetBatch();updateBatch()
}
function withoutUI(row){const {pick,latest,...data}=row;return data}
async function readBox(){
 boxRows=(await jobs()).sort((a,b)=>b.when-a.when);drawBox()
}
async function showBox(fromCourse=false){
 if(queueBusy||submitting)return;
 boxFromCourse=fromCourse;
 if(fromCourse){await openInk();if(root.hidden)return}
 end();$('sentToast').hidden=true;$('outbox').hidden=false;$('outbox').scrollTop=0;put('batchStatus','');
 put('boxTip','交卷默认只存在此浏览器。点击「同步全部答卷」可跨设备查看。下方只批改勾选的待批答卷。');
 try{await readBox()}catch(e){put('outList','无法读取本机答卷，请检查浏览器存储权限。')}
 $('outBack').focus()
}
$('csBox').onclick=$('calcBox').onclick=$('openBox').onclick=()=>showBox(true);$('sentBox').onclick=$('boxFromPad').onclick=()=>showBox(false);
$('outBack').onclick=()=>{if(queueBusy)return;resetBatch();$('outbox').hidden=true;boxRows=[];$('outList').replaceChildren();if(boxFromCourse)closeInk()};
$('allNew').onclick=()=>{for(const row of boxRows)row.pick.checked=!row.pick.disabled&&row.latest;resetBatch();updateBatch()};
$('clearSelect').onclick=()=>{for(const row of boxRows)row.pick.checked=false;resetBatch();updateBatch()};
$('markRead').onclick=async()=>{
 if(queueBusy)return;
 for(const r of checkedJobs())await jobs({...withoutUI(r),self:true});
 await readBox()
};
$('batchConnect').onclick=async()=>{
 if(busy||queueBusy)return;
 const v=++outRev;$('batchConnect').disabled=true;val('batchStatus','正在检查登录，未上传答卷…');
 try{
  const data=await studyCloud.call('status');
  if(v!==outRev)return;if(!data.ready)throw Error('批改服务尚未配置密钥。');
  boxEndpoint=true;put('batchConnect','✓ 已连接');val('batchStatus','已连接，等待确认。只上传勾选的答卷。')
 }catch(e){if(v===outRev)val('batchStatus',e.message,true)}
 finally{if(v===outRev)updateBatch()}
};
$('batchStop').onclick=()=>{stopBatch=true;put('batchStatus','本份批改结束后停止，未处理的答卷会保留。')};
$('batchGrade').onclick=async()=>{
 if(!boxEndpoint||busy||queueBusy)return;
 const selectedRows=checkedJobs();let count=0,failed=0;
 if(!selectedRows.length)return;
 queueBusy=true;stopBatch=false;$('outBack').disabled=true;$('batchStop').hidden=false;updateBatch();
 try{
  for(const row of selectedRows){
   if(stopBatch)break;
   const d=row.payload.day;
   val('batchStatus','正在批改'+labelOf(d)+'，已完成 '+count+' / '+selectedRows.length+' 份。');
   try{
    const r=await studyCloud.call('grade',row.payload);
    if(!r.result?.transcript)throw Error('未能识别，请核对原稿。');
    row.result=r.result;delete row.err;await jobs(withoutUI(row));count++;
    const book=await loadPage(d);book.marks.unshift({jobId:row.id,time:new Date().toLocaleString('zh-CN'),pages:row.payload.pages.length,rev:row.rev,result:r.result});
    book.marks.length=Math.min(5,book.marks.length);await saveOther(d,book)
   }catch(e){failed++;row.err=e.message;await jobs(withoutUI(row));break}
  }
 }catch(e){failed++}
 finally{
  queueBusy=false;$('outBack').disabled=false;$('batchStop').hidden=true;drawBox();showMarks();
  val('batchStatus','已批改 '+count+' 份。'+(failed?'本次遇到错误，未完成的答卷已保留。':stopBatch?'已停止。':'请展开绿色记录核对。'),!!failed);
  $('batchControls').hidden=false;$('outbox').scrollTop=0;
  if(count)put('boxTip','已完成 '+count+' 份。展开对应记录查看识别原式和逐步反馈。')
 }
};
async function useCloud(sync){
  if(syncing||queueBusy||busy)return;
  syncing=true;resetBatch();
  $('outBack').disabled=true;
  $('outList').inert=$('batchControls').inert=true;
  for(const id of ['syncAll','account','allNew','clearSelect','markRead'])$(id).disabled=true;
  const notify=msg=>val('cloudNote',msg);
  try{
    if(sync){notify('正在核对云端答卷…');await studyCloud.sync(jobs,notify)}
    else{notify('');await studyCloud.account()}
  }catch(e){val('cloudNote',e.message,true)}
  finally{
    syncing=false;
    $('outBack').disabled=false;
    $('outList').inert=$('batchControls').inert=false;
    if(sync){try{await readBox()}catch{val('cloudNote','无法刷新本机答卷。',true)}}
    updateBatch()
  }
}
$('syncAll').onclick=()=>useCloud(true);
$('account').onclick=()=>useCloud(false);
})();
