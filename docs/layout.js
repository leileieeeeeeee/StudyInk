// Four rectangular zones and a full-width circulation strip. All units are metres.
function generateLayouts(w,h,min,target,priority){
  if(![w,h,min,target].every(Number.isFinite)||w<10||w>36||h<9||h>26||min<4||min>150||target<5||target>400)return []
  const list=[]
  for(const r of [.4,.5,.6])for(const a of [.3,.4,.5,.6,.7])for(const b of [.3,.4,.5,.6,.7]){
    const d=(h-2)*r,e=h-2-d
    const rooms=[['工作',0,0,w*a,d],['讨论',w*a,0,w*(1-a),d],['展示',0,d+2,w*b,e],['接待',w*b,d+2,w*(1-b),e]]
      .map(([name,x,y,width,height])=>({name,x,y,width,height,area:width*height}))
    if(rooms.some(t=>t.area+1e-8<min||Math.min(t.width,t.height)<2.4-1e-8))continue
    const areas=rooms.map(x=>x.area)
    const balance=Math.min(...areas)/Math.max(...areas)
    const match=Math.max(0,1-Math.abs(areas[0]-target)/target)
    const weight=priority==='even'?.3:.85
    const score=weight*match+(1-weight)*balance
    rooms.push({name:'通道',x:0,y:d,width:w,height:2,area:w*2})
    list.push({w,h,rooms,score,balance,match,weight,target,min})
  }
  list.sort((x,y)=>y.score-x.score)
  const unique=[]
  for(const p of list){
    if(unique.every(u=>Math.abs(u.rooms[0].area-p.rooms[0].area)>.01))unique.push(p)
    if(unique.length===3)break
  }
  if(unique.length<3)for(const p of list)if(unique.length<3&&!unique.includes(p))unique.push(p)
  return unique
}
const swatches=[['B4DCD1','B3D0E6','F5D7A1','E8B6A6','F4F1E7'],['EBC5BB','F2DAAC','D5C4AD','D7D2E5','FAF6EF'],['B8CFDD','DCE8F1','C3DFDA','D4D0E7','F5F6F8']]
function diagram(plan,colors){
  const {w,h,rooms}=plan
  const scale=Math.min(720/w,490/h)
  const width=scale*w,height=scale*h
  const zones=rooms.map((q,i)=>{
    const x=q.x*scale,y=q.y*scale,dx=q.width*scale,dy=q.height*scale
    return '<g><rect x="'+x+'" y="'+y+'" width="'+dx+'" height="'+dy+'" fill="#'+colors[i]+'" stroke="#173b43" stroke-width="1.6"/><text x="'+(x+dx/2)+'" y="'+(y+dy/2-1)+'" font-size="'+Math.min(18,dy*.35)+'">'+q.name+'</text><text x="'+(x+dx/2)+'" y="'+(y+dy/2+Math.min(17,dy*.35))+'" font-size="'+Math.min(14,dy*.28)+'">'+q.area.toFixed(1)+' m²</text></g>'
  }).join('')
  return '<svg class="sketch" role="img" aria-label="工作室功能分区示意" xmlns="http://www.w3.org/2000/svg" viewBox="-32 -35 '+(width+64)+' '+(height+65)+'" fill="#173b43" text-anchor="middle" font-family="Microsoft YaHei, sans-serif"><text x="'+width/2+'" y="-12">'+w+' m</text><text transform="translate(-12 '+height/2+') rotate(-90)">'+h+' m</text>'+zones+'<text x="'+width/2+'" y="'+(height+21)+'" font-size="13">概念分区 · 不含墙体与门窗</text></svg>'
}
function makeArchive(files){
  // A store-only ZIP for editable Open XML shapes. The template contains just one blank slide.
  const enc=new TextEncoder(), parts=[], directory=[]
  const num=(n,k=2)=>Uint8Array.from({length:k},(_,i)=>(n>>>(i*8))&255)
  const word=x=>num(x,4)
  let pos=0,total=0
  for(const [path,src] of Object.entries(files)){
    const name=enc.encode(path),data=enc.encode(src)
    let crc=-1
    for(const b of data){
      crc^=b
      for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)
    }
    const meta=[num(20),num(0),num(0),num(0),num(33),word(~crc),word(data.length),word(data.length),num(name.length),num(0)]
    parts.push(word(0x04034b50),...meta,name,data)
    directory.push(word(0x02014b50),num(20),...meta,num(0),num(0),num(0),word(0),word(pos),name)
    pos+=30+name.length+data.length
    total+=46+name.length
  }
  const count=Object.keys(files).length
  return new Blob([...parts,...directory,word(0x06054b50),num(0),num(0),num(count),num(count),word(total),word(pos),num(0)],
    {type:'application/vnd.openxmlformats-officedocument.presentationml.presentation'})
}
function editableReport(template,p,colors,variant){
  let id=1
  function rect(x,y,w,h,text,size=16,bg='FFFFFF',fg='163544',bold=false){
    const u=n=>Math.round(n*9525)
    return '<p:sp><p:nvSpPr><p:cNvPr id="'+(++id)+'" name="StudyInk '+id+'"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="'+u(x)+'" y="'+u(y)+'"/><a:ext cx="'+u(w)+'" cy="'+u(h)+'"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val="'+bg+'"/></a:solidFill><a:ln><a:noFill/></a:ln></p:spPr><p:txBody><a:bodyPr lIns="0" rIns="0" tIns="0" bIns="0" anchor="ctr"><a:normAutofit/></a:bodyPr><a:lstStyle/><a:p><a:pPr algn="ctr"/><a:r><a:rPr lang="zh-CN" sz="'+Math.floor(size*100)+'" b="'+(bold?1:0)+'"><a:solidFill><a:srgbClr val="'+fg+'"/></a:solidFill><a:latin typeface="Aptos"/><a:ea typeface="Microsoft YaHei"/></a:rPr><a:t>'+text+'</a:t></a:r><a:endParaRPr/></a:p></p:txBody></p:sp>'
  }
  const scale=Math.min(750/p.w,470/p.h), x0=420-p.w*scale/2, y0=380-p.h*scale/2
  let shapes=rect(0,0,1280,98,'工作室平面研究    /    方案 '+variant+'     ·     '+p.w+' × '+p.h+' m',23,'123847','FFFFFF',true)
  p.rooms.forEach((r,i)=>{
    shapes+=rect(x0+r.x*scale+1,y0+r.y*scale+1,r.width*scale-2,r.height*scale-2,r.name+'  '+r.area.toFixed(1)+' m²',Math.min(15,r.width*scale/9,r.height*scale/3),colors[i],'123847',true)
  })
  shapes+=rect(825,149,408,66,'分区面积   /   '+(p.w*p.h).toFixed(1)+' m²',18,'0E685C','FFFFFF',true)
  p.rooms.forEach((r,i)=>shapes+=rect(825,220+52*i,408,48,r.name+'     '+r.area.toFixed(1)+' m²      '+(100*r.area/(p.w*p.h)).toFixed(1)+'%',14,colors[i]))
  shapes+=rect(825,493,408,46,'目标工作区 '+p.target+' m²   ·   各室至少 '+p.min+' m²',13,'EDF4F3')
  shapes+=rect(825,545,408,58,'匹配 '+Math.round(p.match*100)+'%    均衡 '+Math.round(p.balance*100)+'%    综合 '+(p.score*100).toFixed(1),14,'EDF4F3')
  shapes+=rect(0,655,1280,65,'STUDYINK    /    概念分区推演    ·    未计墙体、门窗、结构与规范条件，仅作教学',12,'F1F5F3')
  const key='ppt/slides/slide1.xml'
  return makeArchive({...template,[key]:template[key].replace('</p:spTree>',shapes+'</p:spTree>')})
}
function initStudio(){
  $('studio').innerHTML='<article class="card"><div class="k">01　/　工作室分区</div><h2>从一张需求表开始排方案</h2><p class="sub">规则演示 · 在矩形场地中安排四个功能区和一条 2 m 的通道。调整需求，程序会重新计算、筛选并排序。只演示概念排布，未校核实际工程规范。</p><div class="parameters"><label>宽度 m<input type="number" id="widthM" min="10" max="36" value="20"></label><label>进深 m<input type="number" id="depthM" min="9" max="26" value="14"></label><label>每室最小 m²<input type="number" id="minimum" min="4" max="150" value="25"></label><label>工作区目标 m²<input type="number" id="targetM" min="5" max="400" value="84"></label><label>设计偏好<select id="priority"><option value="fit">工作区优先</option><option value="even">分区均衡</option></select></label><label>配色<select id="paint"><option value="0">松绿与砂岩</option><option value="1">暖陶与云紫</option><option value="2">雾蓝与青灰</option></select></label></div><p role="status" id="planInfo"></p><div id="planBar"></div><div id="studioGrid"><div id="planCanvas"></div><div id="planFacts"></div></div><div class="actions"><button id="outSvg">导出 SVG</button><button class="primary" id="outSlide">导出可编辑 PPTX</button><button id="outData">导出坐标 JSON</button></div><details><summary>拆开看这套工具如何工作</summary><p>在 3 种进深比例、上下各 5 种分隔位置中枚举 75 种布局。剔除单边小于 2.4 m 或面积不足的房间。计算目标匹配度与分区均衡度，按权重排序，优先展示工作面积不同的三个候选。角点坐标以场地左上角为原点，向右、向下为正。</p><p>接入 Agent 时可把生成、检查和导出作为不同的工具。要求模型只调整允许的参数，最多重试 3 次，无解时返回冲突条件，由人决定是否放宽。当前工坊按规则运算，不调用大模型。</p></details></article>'
  let current=[],index=0
  const ids=['widthM','depthM','minimum','targetM','priority','paint']
  const palette=()=>swatches[+$('paint').value]
  function draw(){
    const p=current[index],box=$('planBar')
    box.replaceChildren()
    $('studioGrid').hidden=!p
    for(const id of ['outSvg','outSlide','outData'])$(id).disabled=!p
    if(!p)return
    current.forEach((x,i)=>{
      const b=cNew('button','方案 '+'ABC'[i]+' · '+(100*x.score).toFixed(1)+' 分')
      b.setAttribute('aria-pressed',i===index);b.onclick=()=>{index=i;draw()};box.append(b)
    })
    $('planCanvas').innerHTML=diagram(p,palette())
    const list=$('planFacts')
    list.replaceChildren(cNew('h3','面积明细 · '+(p.w*p.h).toFixed(1)+' m²'))
    for(const r of p.rooms){
      const row=cNew('div','','row')
      row.append(cNew('span',r.name+'　'+r.width.toFixed(1)+' × '+r.height.toFixed(1)),cNew('b',r.area.toFixed(1)+' m²'));list.append(row)
    }
    list.append(cNew('p','匹配度 '+Math.round(p.match*100)+'% × '+Math.round(100*p.weight)+'% ＋ 均衡度 '+Math.round(p.balance*100)+'% × '+Math.round(100*(1-p.weight))+'%。','sub'),
      cNew('p','匹配度取 1 减工作面积相对误差，最低为 0。均衡度取四室最小与最大面积之比。','sub'))
  }
  function update(){
    const [w,h,m,t]=ids.slice(0,4).map(k=>+$(k).value)
    current=generateLayouts(w,h,m,t,$('priority').value);index=0;draw()
    put('planInfo',current.length?'已筛选出 '+current.length+' 个候选，可切换对比。':
    '没有可展示的组合。宽度应为 10–36 m，进深 9–26 m，各室最小面积 4–150 m²，目标 5–400 m²。请核对尺寸，或降低最小面积后再试。')
  }
  ids.forEach(k=>$(k).oninput=k==='paint'?draw:update)
  function download(file,ext){
    const url=URL.createObjectURL(file),a=document.createElement('a')
    a.href=url;a.download='StudyInk-'+'ABC'[index]+'.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)
  }
  $('outSvg').onclick=()=>download(new Blob([diagram(current[index],palette())],{type:'image/svg+xml'}),'svg')
  $('outData').onclick=()=>download(new Blob([JSON.stringify(current[index],null,2)],{type:'application/json'}),'json')
  $('outSlide').onclick=async()=>{
    try{
      const template=await (await fetch('runtime/slide-base.json')).json()
      download(editableReport(template,current[index],palette(),'ABC'[index]),'pptx')
    }catch{put('planInfo','请在正式网站联网获取演示模板后再试。')}
  }
  update()
}
