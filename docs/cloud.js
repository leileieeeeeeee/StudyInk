// Only the public project address lives here. Login credentials never enter browser storage.
const studyCloud = (() => {
  const base = 'https://jszwddbnryqumbyxopzh.supabase.co'
  const apikey = 'sb_publishable_UguHYWQ7TJh-TQrbd8UkNw_7JVSRPAg'
  const site = 'https://leileieeeeeeee.github.io'
  const el = id => document.getElementById(id)
  const dialog = el('loginSheet')
  let session = null
  let loginTask
  function update(user) {
    session = user
    el('account').textContent = user ? '退出登录' : '登录云端'
    el('accountState').textContent = user ? '已登录 · 仅本页有效' : '本机模式'
  }
  async function request(path, options = {}) {
    const {body, method = body?'POST':'GET', token = session?.access_token, timeout = 25000, headers = {}, accept = []} = options
    const ctrl = new AbortController()
    const timer = setTimeout(()=>ctrl.abort(), timeout)
    try {
      const response = await fetch(base+path, {
        headers:{apikey, ...(token ? {Authorization:'Bearer '+token} : {}), 'Content-Type':'application/json', ...headers},
        method, body:body===undefined?undefined:JSON.stringify(body),
        credentials:'omit', cache:'no-store', referrerPolicy:'no-referrer', redirect:'error', signal:ctrl.signal
      })
      const data = await response.json().catch(()=>null)
      if (!response.ok) {
        if (accept.includes(response.status)) return null
        if (path.startsWith('/auth/v1/token')) throw Error(response.status===429?'登录过于频繁，请稍后再试。':'登录未成功，请检查练习账号的邮箱和密码。')
        if (response.status === 401 && session?.access_token === token) update(null)
        if (path.startsWith('/functions/') && typeof data?.error==='string') throw Error(data.error)
        if (response.status === 401) throw Error('登录已过期，请重新登录。')
        if (response.status === 403) throw Error('只有获授权的学习账号可以使用云端。')
        throw Error('云端操作未完成（'+response.status+'）。本机记录已保留。')
      }
      return data
    } catch (e) {
      if(e.name==='AbortError') throw Error('请求超时，操作可能已经完成，请先检查记录再试。')
      if(e instanceof TypeError) throw Error('无法连接云端，请检查网络。可继续在本机练习。')
      throw e
    } finally {clearTimeout(timer)}
  }
  const func = '/functions/v1/studyink-grade'
  async function ensureLogin() {
    if (location.origin!==site) throw Error('本地版可直接练习。登录与批改请打开正式站点。')
    if (session && session.expires_at*1000 > Date.now()+60000) return
    if (session) {
      const t = await request('/auth/v1/token?grant_type=refresh_token',{
        body:{refresh_token:session.refresh_token},token:null
      }).catch(()=>null)
      update(t)
      if (session) return
    }
    if (!loginTask) loginTask = new Promise((resolve,reject)=>{
      const form = el('loginForm')
      const log = el('loginError')
      const go = el('loginSubmit')
      let closed = false
      log.textContent = ''
      go.disabled = false
      dialog.onclose = () => {
        closed = true
        form.reset()
        loginTask = null
        if(session) resolve()
        else reject(Error('已取消登录，答卷保存在本机。'))
      }
      el('loginCancel').onclick = () => dialog.close()
      form.onsubmit = async e => {
        e.preventDefault()
        if(go.disabled) return
        go.disabled = true
        log.textContent = '正在核对账号权限…'
        try {
          const data = await request('/auth/v1/token?grant_type=password',{
            body:{email:el('loginEmail').value.trim(),password:el('loginPassword').value},token:null
          })
          if(closed) return
          el('loginPassword').value = ''
          if(!data?.access_token) throw Error('没有收到有效会话。')
          const check = await request(func,{body:{action:'status'},token:data.access_token})
          if(closed) return
          if(!check?.owner) throw Error('该账号没有云端权限。')
          update(data)
          dialog.close()
        } catch(e) {
          if(!closed){log.textContent=e.message;go.disabled=false}
        }
      }
      dialog.showModal()
    })
    return loginTask
  }
  async function call(action, payload) {
    await ensureLogin()
    return request(func,{body:action==='status'?{action}:{...payload,action,requestId:crypto.randomUUID()},timeout:action==='status'?22000:122000})
  }
  const validId = v => typeof v==='string' && /^[a-z0-9]{6,16}-[a-z0-9]{5,16}$/.test(v)
  const validPayload = a => a && Number.isInteger(a.day) && a.day>=1 && a.day<=86 && typeof a.notes==='string'
    && a.notes.length<=600 && Array.isArray(a.pages) && a.pages.length>=1 && a.pages.length<=6
    && a.pages.some(p=>p.type==='a') && a.pages.every(p=>['a','s'].includes(p.type) &&
      Number.isInteger(p.page) && p.page>0 && p.page<=12 && typeof p.uri==='string' &&
      p.uri.startsWith('data:image/png;base64,iVBORw0KGgo') && !/[^A-Za-z0-9+/=]/.test(p.uri.slice(22)))
  const table = '/rest/v1/studyink_submissions'
  const object = (id,read) => '/storage/v1/object/'+(read?'authenticated/':'')+'studyink-pages/'+session.user.id+'/'+id+'.json'
  async function sync(jobs, notify) {
    await ensureLogin()
    const rows = await jobs()
    const local = new Map(rows.map(r=>[r.id,r]))
    const remote = new Map()
    let sent=0, received=0, feedback=0
    for(let offset=0;;) {
      const list = await request(table+'?select=item_id,lesson,sent_at,feedback&order=item_id&limit=100&offset='+offset)
      if(!Array.isArray(list)) throw Error('暂时无法读取云端目录。')
      for(const r of list) if(validId(r.item_id)) remote.set(r.item_id,r)
      if(list.length<100) break
      offset+=list.length
    }
    const ids = new Set([...remote.keys(),...local.keys()])
    let i=0
    for(const id of ids) {
      notify('正在核对第 '+(++i)+' / '+ids.size+' 份答卷…')
      if(!validId(id)) throw Error('答卷编号无效，已停止同步。')
      const meta = remote.get(id)
      let row = local.get(id)
      if(!row) {
        const snap = await request(object(id,true))
        if(!validPayload(snap?.payload) || snap.payload.day!==meta.lesson || snap.when!==meta.sent_at || snap.id!==id)
          throw Error('一份云端答卷的格式有误，未写入本机。')
        row = {id, payload:snap.payload, rev:snap.rev, when:snap.when}
        received++
      } else if(!meta) {
        if(!validPayload(row.payload)) throw Error('一份本机答卷格式有误，已停止同步。')
        const snap = {id, payload:row.payload, when:row.when, rev:row.rev}
        if(JSON.stringify(snap).length>9999999) throw Error('单份答卷超过 10 MB，建议减少页数。')
        const upload = await request(object(id,false),{body:snap,accept:[409,400]})
        if (!upload) {
          const check = await request(object(id,true))
          if(JSON.stringify(check)!==JSON.stringify(snap)) throw Error('同编号答卷已存在，未覆盖云端原件。')
        }
        await request(table,{body:{item_id:id,lesson:row.payload.day,sent_at:row.when,feedback:row.result||null}})
        sent++
      } else if(row.when!==meta.sent_at || row.payload.day!==meta.lesson) {
        throw Error('答卷信息不一致，未覆盖本机原件。')
      } else if(row.result && !meta.feedback) {
        const updated = await request(table+'?item_id=eq.'+id+'&feedback=is.null',{
          method:'PATCH', body:{feedback:row.result},headers:{Prefer:'return=representation'}
        })
        if(!updated?.length) throw Error('另一台设备已更新记录，请再同步一次。')
        feedback++
      }
      if(meta?.feedback && !row.result){row.result=meta.feedback;delete row.err;feedback++}
      row.synced=true
      row.syncedReview=!!row.result
      await jobs(row)
    }
    notify('同步完成 · 上传 '+sent+' 份 · 取回 '+received+' 份 · 更新反馈 '+feedback+' 份')
  }
  async function account() {
    if(!session) return ensureLogin()
    const token=session.access_token
    update(null)
    try {await request('/auth/v1/logout?scope=local',{method:'POST',token})}
    catch {throw Error('已退出本页，远端会话注销未确认。')}
  }
  update(null)
  return {call,sync,account}
})()
