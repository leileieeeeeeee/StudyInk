const PLAN = [
 {
  "name": "读懂输入",
  "goal": "给一个小型工作室列出总宽、进深和功能清单。在工坊改一次宽度，观察每个房间的面积变化。",
  "math": [
   1,
   2,
   3
  ],
  "ai": [
   1
  ],
  "cs": []
 },
 {
  "name": "从尺寸到面积",
  "goal": "手算一次总面积与通道面积。把所有分区面积加在一起，检查是否漏算或重叠。",
  "math": [
   4,
   5,
   6
  ],
  "ai": [],
  "cs": []
 },
 {
  "name": "让颜色有含义",
  "goal": "切换两组配色，保持功能和颜色一一对应。导出一张 SVG，检查文字与底色能否分辨。",
  "math": [
   7,
   8,
   9
  ],
  "ai": [],
  "cs": []
 },
 {
  "name": "分清约束与偏好",
  "goal": "写出一项必须满足的约束和一项可以权衡的偏好。把最低面积调大，观察可行方案如何减少。",
  "math": [
   10,
   11,
   12
  ],
  "ai": [
   3
  ],
  "cs": []
 },
 {
  "name": "先算再画",
  "goal": "在纸上写出通道和房间的矩形坐标。任选一个分区，用相邻坐标相减来核对面积。",
  "math": [
   13,
   14,
   15
  ],
  "ai": [
   4
  ],
  "cs": [
   1
  ]
 },
 {
  "name": "第一次方案汇报",
  "goal": "在工坊选择一种布置并导出可编辑汇报页。用自己的话写一句选择理由。",
  "math": [
   16,
   17,
   18
  ],
  "ai": [],
  "cs": [
   2
  ]
 },
 {
  "name": "定义方案得分",
  "goal": "给面积利用与分区均衡分配权重。对比两个候选，用点积手算谁的分数更高。",
  "math": [
   19
  ],
  "ai": [
   2
  ],
  "cs": [
   3
  ]
 },
 {
  "name": "把方案排成矩阵",
  "goal": "每行一个候选，每列一个指标。写出三行两列的矩阵，算一次矩阵乘权重向量。",
  "math": [
   20
  ],
  "ai": [],
  "cs": [
   4
  ]
 },
 {
  "name": "检查重复条件",
  "goal": "找一条能由其他条件推导出来的要求。说明删掉它是否影响可行解集合。",
  "math": [
   21
  ],
  "ai": [],
  "cs": [
   5
  ]
 },
 {
  "name": "找相似参考",
  "goal": "给两个方案各选两个特征。比较余弦相似度与绝对面积差各适合回答什么问题。",
  "math": [
   22
  ],
  "ai": [],
  "cs": [
   6
  ]
 },
 {
  "name": "压缩方案信息",
  "goal": "选三张方案草图，各用三个数字概括。列出压缩后无法还原的设计信息。",
  "math": [
   23,
   24
  ],
  "ai": [],
  "cs": [
   7
  ]
 },
 {
  "name": "估算返工概率",
  "goal": "假设 20 个候选里 5 个被打回，其中 3 个面积不足。写清比例的分母和要估计的条件概率。",
  "math": [
   25,
   26
  ],
  "ai": [
   5
  ],
  "cs": [
   8
  ]
 },
 {
  "name": "审核误报",
  "goal": "列出一个规则误判的反例，计算误报带来的复核时间。判断最应优先修哪条规则。",
  "math": [
   27
  ],
  "ai": [],
  "cs": [
   9
  ]
 },
 {
  "name": "做小样本测试",
  "goal": "改变 5 组输入，记录可行候选数。算平均值，并指出这批样本的局限。",
  "math": [
   28,
   29
  ],
  "ai": [
   6
  ],
  "cs": [
   10
  ]
 },
 {
  "name": "写布尔约束",
  "goal": "列出“够大且相邻”的判断条件。用一个仅满足其一的反例验证你的筛选器。",
  "math": [
   30
  ],
  "ai": [],
  "cs": [
   11
  ]
 },
 {
  "name": "估计搜索量",
  "goal": "4 个功能区交换位置有多少排列？设计一条能提前排除部分排列的规则。",
  "math": [
   31
  ],
  "ai": [],
  "cs": [
   12
  ]
 },
 {
  "name": "把平面变成图",
  "goal": "房间是节点，能直接通行才连边。画出入口到各区的路径，注明还缺哪些门洞条件。",
  "math": [
   32
  ],
  "ai": [
   7
  ],
  "cs": [
   13
  ]
 },
 {
  "name": "让目标可以优化",
  "goal": "写出面积偏差平方和。移动一条分隔线，比较移动前后的目标值和约束。",
  "math": [
   33,
   34
  ],
  "ai": [],
  "cs": [
   14
  ]
 },
 {
  "name": "评估不确定性",
  "goal": "对同一个候选给出两个不同置信度，手算一次交叉熵。区分预测分数与规则验证。",
  "math": [
   35,
   36
  ],
  "ai": [],
  "cs": [
   15
  ]
 },
 {
  "name": "建立基线",
  "goal": "固定 6 组需求。比较平均分区和按目标分配的通过率，保存失败原因。",
  "math": [],
  "ai": [
   8,
   9
  ],
  "cs": [
   16
  ]
 },
 {
  "name": "阈值怎么选",
  "goal": "打开阈值实验，分别提高和降低阈值，记录需要人工复核的数量与错误风险。",
  "math": [],
  "ai": [
   10,
   11,
   12
  ],
  "cs": [
   17
  ]
 },
 {
  "name": "拆开生成与审核",
  "goal": "写出生成器、规则检查器、排序器三个函数的输入输出。让检查器拒绝一个故意设计的错误候选。",
  "math": [],
  "ai": [
   13,
   14
  ],
  "cs": [
   18
  ]
 },
 {
  "name": "从图像到区域",
  "goal": "用二维列表表示网格上的不同功能。写一个区域填色函数，并验证它不会越过边界。",
  "math": [],
  "ai": [
   15,
   16,
   17
  ],
  "cs": [
   19
  ]
 },
 {
  "name": "把需求变成字段",
  "goal": "给一句自然语言需求，提取数值、单位和优先级。漏掉的输入要主动询问，不能自行编造。",
  "math": [],
  "ai": [
   18,
   19,
   20
  ],
  "cs": [
   20
  ]
 },
 {
  "name": "搭建检索素材",
  "goal": "写两段带来源的项目说明，给每段设标签。设计一个问题检验能否只找出相关说明。",
  "math": [],
  "ai": [
   21,
   22
  ],
  "cs": []
 },
 {
  "name": "设计 Agent 闭环",
  "goal": "画出读取需求 → 选工具 → 生成 → 检查 → 再修改的流程。区分程序能自动决定和要你签字的部分。",
  "math": [],
  "ai": [
   23
  ],
  "cs": []
 },
 {
  "name": "让工具可控",
  "goal": "为排布、填色、导出各写一张工具说明。规定失败重试次数、校验条件和停止条件。",
  "math": [],
  "ai": [
   24,
   25
  ],
  "cs": []
 },
 {
  "name": "测试不可行任务",
  "goal": "把面积要求调到超过可用值。记录工坊如何解释失败，给出一条需要用户确认的放宽建议。",
  "math": [],
  "ai": [
   26,
   27
  ],
  "cs": []
 },
 {
  "name": "准备演示",
  "goal": "使用同一输入做两个偏好不同的版本，导出汇报页。比较量化指标，并列出无法自动判断的品质。",
  "math": [],
  "ai": [
   28,
   29
  ],
  "cs": []
 },
 {
  "name": "完成一次正向设计演示",
  "goal": "从空白需求开始，生成候选、对比、修改并导出。用三分钟讲清规则、一次失败、人工决策及下一步如何接模型。",
  "math": [],
  "ai": [
   30
  ],
  "cs": []
 }
];
const localMemory=new Map()
function studySet(k,v){
  localMemory.set(k,v)
  try{localStorage.setItem('studyink-academy.'+k,JSON.stringify(v))}
  catch{put('routeNow','空间不足，仅本页保存')}
}
function studyGet(k,fallback){
  if(localMemory.has(k))return localMemory.get(k)
  try{return JSON.parse(localStorage.getItem('studyink-academy.'+k))??fallback}catch{return fallback}
}
let planDay=studyGet('planDay',1),currentBlock=null
const jumpTo={calc:showCalc,study:choose,cs:showCS,code:showDrill}
const blockName=(type,n)=>({calc:'数学',study:'AI',cs:'408',code:'编程'}[type])+'　'+
  ({calc:MATH[n-1]?.[0],study:D[n-1]?.[0],cs:CS[n-1]?.[0],code:DRILLS[n-1]?.[3]}[type]||'')
const finished=(type,n)=>type==='calc'?cDone.has(n):type==='study'?complete.has(n):studyGet(type+'Done'+n,false)
const pathSteps=n=>{
  const p=PLAN[n-1]
  return [...p.math.map(x=>['calc',x]),...p.ai.map(x=>['study',x]),['code',n],...p.cs.map(x=>['cs',x])]
}
const dayDone=n=>pathSteps(n).every(([t,i])=>finished(t,i))&&studyGet('mission'+n,false)
function markForReview(type,n,yes){
  const set=new Set(studyGet('shelf',[]))
  if(yes)set.add(type+'-'+n);else set.delete(type+'-'+n)
  studySet('shelf',[...set]);refreshShelf()
}
function refreshShelf(){
  const data=studyGet('shelf',[])
  put('goReview','我的复习清单 · '+data.length)
  if(currentBlock)put('saveReview',data.includes(currentBlock.join('-'))?'✓ 已加入复习':'＋ 加入复习')
  const list=$('reviewShelf')
  list.replaceChildren()
  if(!data.length)list.append(cNew('p','在课程中点「加入复习」即可收藏。未通过测试的编程小题会自动加入。','sub'))
  for(const item of data){
    const [t,n]=item.split('-')
    if(!jumpTo[t])continue
    const row=cNew('div','','row'),go=cNew('button',blockName(t,+n)),ok=cNew('button','已复习')
    go.onclick=()=>jumpTo[t](+n);ok.onclick=()=>markForReview(t,+n,false)
    row.append(go,ok);list.append(row)
  }
}
$('saveReview').onclick=()=>{if(currentBlock)markForReview(...currentBlock,!studyGet('shelf',[]).includes(currentBlock.join('-')))}
$('goReview').onclick=()=>{$('reviewShelf').hidden=!$('reviewShelf').hidden;refreshShelf()}
const titles={
 path:['AI PREP','AI 预科自习室','数学手算、程序设计与 408 解答　·　从需求出发做一个设计工具'],
 cs:['COMPUTER SCIENCE','408 解答训练','先拆小问，写出依据和过程，再对照参考答案检查'],
 code:['ALGORITHMS','Python 与 LeetCode','先手推，再编程。做完站内练习，去力扣检验同一思路。'],
 studio:['DESIGN LAB','正向设计工坊','输入空间需求，生成候选、检查条件、填色并导出汇报页']
}
const oldView=view
view=function(id){
  oldView(id)
  document.body.classList.toggle('newPage',!!titles[id])
  if(titles[id]){
    const [k,h,p]=titles[id]
    put('headK','STUDYINK　/　'+k);put('headTitle',h);put('headSub',p)
    document.title=h+' · StudyInk'
  }
  currentBlock=jumpTo[id]?[id,{calc:cIndex,study:day,cs:csIndex,code:drillIndex}[id]]:null
  $('returnStrip').hidden=!currentBlock&&id!=='studio'
  $('saveReview').hidden=!currentBlock
  put('routeNow','第 '+planDay+' 天 · '+PLAN[planDay-1].name)
  refreshShelf()
  const nav=document.querySelector('nav'),active=nav.querySelector('[aria-pressed=true]')
  if(active)nav.scrollLeft=Math.max(0,active.offsetLeft-nav.offsetLeft-70)
  studySet('view',id)
}
function drawPath(n){
  if(!Number.isInteger(n)||n<1||n>30)n=1
  planDay=n;studySet('planDay',n)
  const lesson=PLAN[n-1]
  const phase=n<7?'高数与编程起步':n<12?'线性代数':n<15?'概率统计':n<20?'离散数学与优化':n<26?'机器学习与深度学习':'Agent 实践与演示'
  put('phase','DAY '+pad(n)+'　/　'+phase)
  put('dayTitle',lesson.name)
  put('dayPurpose',n===1?'从函数代入和列表累加开始。数学卡住时，展开解法就能直接问 AI。':'完成下列学习任务，再把今天的知识用到设计工坊。')
  $('dayPick').value=n
  $('backDay').disabled=n===1;$('fwdDay').disabled=n===30
  put('nextPlan',n===30?'回到未完成的任务':'下一天 →')
  const box=$('agenda');box.replaceChildren()
  for(const [t,i] of pathSteps(n)){
    const line=cNew('button','','stepLink')
    const [label,title]=blockName(t,i).split('　')
    const desc=cNew('span')
    const subtitle=t==='calc'?'例题与手算 · '+cBands.find(x=>x[0]<=i&&x[1]>=i)[2]:
       t==='cs'?csGroup(i)+' · 分步解答':t==='study'?D[i-1][1]:'力扣 '+DRILLS[i-1][0]+' · '+DRILLS[i-1][1]
    desc.append(cNew('strong',title),cNew('small',subtitle))
    line.append(cNew('span',label,'tag'),desc,cNew('span',finished(t,i)?'✓':'→','stepArrow'))
    line.classList.toggle('done',finished(t,i))
    line.onclick=()=>jumpTo[t](i);box.append(line)
  }
  put('missionName',lesson.name);put('mission',lesson.goal)
  $('missionDone').checked=studyGet('mission'+n,false)
  $('missionDone').onchange=()=>{studySet('mission'+n,$('missionDone').checked);pathProgress()}
  pathProgress();view('path')
}
function pathProgress(){
  let done=0
  all('#dayGrid button').forEach((b,i)=>{
    const ok=dayDone(i+1)
    if(ok)done++
    b.classList.toggle('done',ok)
    b.setAttribute('aria-current',i+1===planDay?'step':'false')
  })
  put('pathCount',done+' / 30');$('pathMeter').value=done
  const info=$('pathStats');info.replaceChildren()
  for(const [t,num,score] of [['数学',36,cDone.size],['AI 专题',30,complete.size],['408 解答',20,CS.filter((_,i)=>finished('cs',i+1)).length],['编程热身',30,DRILLS.filter((_,i)=>finished('code',i+1)).length],['力扣原题 · 自记',30,DRILLS.filter((_,i)=>finished('lc',i+1)).length]]){
    const row=cNew('div','','row');row.append(cNew('span',t),cNew('b',score+' / '+num));info.append(row)
  }
}
initCode();initCS();initStudio()
for(let n=1;n<=30;n++){
  const b=cNew('button',pad(n));b.title=PLAN[n-1].name;b.onclick=()=>drawPath(n)
  const o=cNew('option','第 '+n+' 天');o.value=n
  $('dayGrid').append(b);$('dayPick').append(o)
}
$('dayPick').onchange=e=>drawPath(+e.target.value)
$('resumeDay').onclick=()=>drawPath(Math.min(30,(PLAN.findIndex((_,i)=>!dayDone(i+1))+1)||1))
$('routeBack').onclick=()=>drawPath(planDay)
$('backDay').onclick=()=>drawPath(planDay-1)
$('nextPlan').onclick=$('fwdDay').onclick=()=>planDay===30?$('resumeDay').click():drawPath(planDay+1)
$('goStudio').onclick=()=>view('studio')
all('nav [data-view]').forEach(b=>{
  const v=b.dataset.view
  b.onclick=()=>v==='path'?drawPath(planDay):v==='calc'?showCalc(cIndex):v==='cs'?showCS(studyGet('csIndex',1)):v==='code'?showDrill(studyGet('drillIndex',1)):view(v)
})
const previousSection=studyGet('view','path')
const destination=document.querySelector('nav [data-view="'+(['calc','cs','code','study','path','studio'].includes(previousSection)?previousSection:'path')+'"]')
function openUnit(){
  const [area,raw,sub]=location.hash.slice(1).split('/')
  const n=Number(raw)
  if(area==='studio'){view('studio');return}
  const limits={cs:20,code:30,math:36,ai:30,plan:30}
  if(!Object.hasOwn(limits,area)||!Number.isInteger(n)||n<1||n>limits[area]){destination.click();return}
  ;({cs:showCS,code:showDrill,math:showCalc,ai:choose,plan:drawPath})[area](n)
  if(area==='math'&&['1','2','3'].includes(sub)){
    const answer=all('#calcTasks>li>details')[Number(sub)-1]
    answer.open=true;answer.scrollIntoView({block:'center'})
  }
}
openUnit()
window.addEventListener('hashchange',()=>{if($('ink').hidden)openUnit()})
