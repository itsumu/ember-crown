import {createWorld} from './world.mjs'
import {createFX} from './fx.mjs'
import {connect,standalone} from './net.mjs'
import {createAudio} from './audio.mjs'
import {createGame,ROLES,SKILLS,ENRAGE,STAGES,DRILLS,targetFor} from './sim.mjs'
import {icon,crest,skillIcon} from './icons.mjs'

const $=s=>document.querySelector(s)
const game=$('#game'), canvas=$('#arena'), dialog=$('dialog')
const content=$('#dialog-content'), tip=$('#tooltip')
const sound=createAudio(),preview=createGame()
const startup=window.emberStartup
let firstFrame=true,queueStart=0,resultTimer,stopped=false
// Static hosts can enter solo immediately. Only a server can open a queue.
if(standalone){
  $('#offline').className='mode primary'
  $('#match').className='mode secondary'
  $('#match small').textContent='需联机服务'
  $('#choices').prepend($('#offline'))
}
let g,meta,me,net,world,fx,goal,latest=0,role='',lastRoster='',modal='',muted=false
const held=new Set(), pressed=new Set(),touches=new Map()
const stick={x:0,z:0,id:null}
const names=[],members=[],skills=[],foes=[]
const numerals=['','Ⅰ','Ⅱ','Ⅲ','Ⅳ']
const pad=n=>String(Math.floor(n)).padStart(2,'0')
const elapsed=t=>pad(t/60)+':'+pad(t%60)
const host=()=>meta.slot===meta.host
const ended=()=>g.phase==='won'||g.phase==='lost'
const medal=r=>'<span class="medal" style="--job:'+ROLES[r].color+'">'+crest(r)+'</span>'
const text=(node,value)=>{if(node.textContent!==String(value))node.textContent=value}
for(const el of document.querySelectorAll('[data-icon]'))el.innerHTML=icon(el.dataset.icon)
let toastTimer
function notify(message){
  const target=dialog.open?$('#dialog-status'):$('#toast')
  if(!target)return
  target.hidden=false
  text(target,message)
  clearTimeout(toastTimer)
  toastTimer=setTimeout(()=>{target.hidden=true},2750)
}
const compact=matchMedia('(max-aspect-ratio:4/5), (max-height:550px)')
const floatingLabels=new Map()
function floating(x,y,z,label,color,large=false,priority=true){
  if(compact.matches&&!priority)return
  let [left,top]=world.project(x,y,z)
  const now=performance.now(),line=compact.matches?21:27
  for(const [el,mark] of floatingLabels){
    if(now-mark.time>750){floatingLabels.delete(el);continue}
    const current=mark.y-line*(.3+(now-mark.time)*.00165)
    if(Math.abs(left-mark.x)<2.6*line&&Math.abs(top-current)<line)top=current-line*.92
  }
  const el=document.createElement('div')
  el.className='float'
  text(el,label)
  floatingLabels.set(el,{x:left,y:top,time:now})
  el.style.cssText='left:'+left+'px;top:'+top+'px;--c:'+color+(large?';font-size:'+(compact.matches?'1.3rem':'1.68rem'):'')
  $('#labels').appendChild(el)
  el.onanimationend=()=>{floatingLabels.delete(el);el.remove()}
}
function syncAudio(){
  sound.setEnabled(!muted)
  $('#audio').innerHTML=icon(muted?'mute':'sound')
  $('#audio').title=muted?'开启声音':'静音'
  $('#audio').setAttribute('aria-pressed',String(!muted))
}
try{muted=localStorage.getItem('ember-mute')==='1'}catch{}
syncAudio()
const volumeFields=[$('#bgm-vol'),$('#fx-vol')]
function mixAudio(save){
  const values=volumeFields.map(el=>Number(el.value))
  for (const el of volumeFields)text(el.nextElementSibling,el.value)
  sound.levels(values[0]/100,values[1]/100)
  if(save)try{
    if(muted){muted=false;syncAudio();localStorage.setItem('ember-mute','0')}
    localStorage.setItem('ember-mix',JSON.stringify(values))
  }catch{}
}
let levels=[70,85]
try{
  const saved=JSON.parse(localStorage.getItem('ember-mix'))
  if(Array.isArray(saved)&&saved.length===2&&saved.every(Number.isFinite))levels=saved
}catch{}
volumeFields.forEach((el,i)=>{
  el.value=String(levels[i]);el.oninput=()=>mixAudio(true)
  if(i===1)el.onchange=()=>sound.ui()
})
mixAudio(false)
function mixer(visible){
  $('#mix').hidden=!visible
  $('#mixer').setAttribute('aria-expanded',String(visible))
}
$('#mixer').onclick=()=>mixer($('#mix').hidden)
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#mix,.audio-set'))mixer(false)})
document.addEventListener('pointerdown',()=>sound.unlock(),true)
document.addEventListener('click',e=>{if(e.target.closest('button'))sound.ui()})
$('#audio').onclick=()=>{
  muted=!muted;syncAudio()
  try{localStorage.setItem('ember-mute',muted?'1':'0')}catch{}
}
$('#full').hidden=!document.fullscreenEnabled
$('#full').onclick=async()=>{
  try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}
  catch{notify('当前浏览器无法开启全屏')}
}
document.onfullscreenchange=()=>{
  $('#full').innerHTML=icon(document.fullscreenElement?'exit':'fullscreen')
  $('#full').title=document.fullscreenElement?'退出全屏':'全屏'
}

function show(title,html,kind){
  clearInput()
  modal=kind
  tip.hidden=true
  $('#toast').hidden=true
  text($('.dialog-head h2'),title)
  content.innerHTML=html+'<p id="dialog-status" role="status" hidden></p>'
  if(!dialog.open)dialog.showModal()
}
function close(){
  dialog.close();modal=''
}
$('#close').onclick=close
dialog.oncancel=()=>{modal=''}
dialog.onclick=e=>{if(e.target===dialog)close()}
function menu(message=''){
  if(dialog.open)close()
  clearTimeout(resultTimer)
  clearInput()
  net?.close()
  net=g=meta=me=goal=undefined
  lastRoster='';latest=0
  game.dataset.phase='menu'
  for(const el of floatingLabels.keys())el.remove()
  floatingLabels.clear()
  tip.hidden=$('#toast').hidden=$('#connecting').hidden=$('#queue').hidden=true
  $('#choices').hidden=false
  text($('#mode-error'),message)
  $('#mode-error').hidden=!message
  sound.sync(preview,0)
  if(!standalone){
    const url=new URL(location.href)
    if(url.searchParams.has('room')||url.searchParams.has('mode')){
      url.searchParams.delete('room');url.searchParams.delete('mode')
      history.replaceState(null,'',url)
    }
  }
}
function service(mode){
  const match=mode==='match'
  show(match?'在线匹配':'好友房间',`
    <p>联机需要所有玩家打开同一台主机提供的游戏地址。</p>
    <p>自己做主机时，请先<a href="https://github.com/itsumu/ember-crown/releases/latest/download/ember-crown-server.zip" target="_blank" rel="noopener noreferrer">下载联机包</a>，解压后运行「启动联机.command」或 <code>node server.mjs</code>。</p>
    <a class="dialog-btn download" href="http://localhost:4183/?mode=${mode}">打开本机联机服务</a>
    <button class="dialog-btn" id="play-local">离线游玩</button>`,'service')
  $('#play-local').onclick=()=>begin('offline')
}
function begin(mode,code=''){
  if(standalone&&mode!=='offline')return service(mode)
  menu()
  $('#choices').hidden=true
  $('#connecting').hidden=false
  text($('#connecting strong'),mode==='offline'?'正在进入离线模式…':'正在连接联机服务…')
  try{
    net=connect({mode,room:code,onMessage:notify,onFailure:menu,onState(state,info){
      if(stopped)return
      try{onState(state,info)}catch(error){fatal(error,'无法载入小队数据，请重新加载。')}
    }})
  }catch(error){
    console.error(error)
    menu('无法进入游戏，请重试。')
  }
}
function leaveOptions(){
  const active=g.phase==='fight'||g.phase==='countdown'
  return (active?'<p>'+(meta.online||meta.connecting?'离开后将由 AI 接手你的角色。':'离开后本次战斗将结束。')+'</p>':'')+
    '<button class="dialog-btn" id="switch-mode">'+(active?'离开战斗并切换模式':'切换游玩方式')+'</button>'
}
function friends(inRoom=false){
  const local=inRoom&&/^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.|localhost|127\.)/.test(new URL(meta.invite).hostname)
  show('好友房间',`
    ${inRoom?`<div class="row"><strong>当前房间</strong><span class="room-code">${meta.room}</span></div>
    <div class="field"><input id="url" aria-label="邀请链接" readonly><button class="dialog-btn" id="copy">${icon('copy')}复制链接</button></div>
    <p>${local?'同一局域网的朋友可以打开链接加入。':'将链接发给朋友，打开即可加入。'}最多 4 人，空位由 AI 接手。战斗中也能加入。</p>`:
    '<button class="primary" id="create-room">创建房间</button>'}
    <hr><form id="join"><strong>${inRoom?'加入其他房间':'加入房间'}</strong><div class="field"><input id="code" maxlength="6" required autocomplete="off" placeholder="输入六位房间码" aria-label="房间码"><button class="dialog-btn">加入</button></div></form>
    ${inRoom?'<button class="dialog-btn" id="new-room">离开并创建新房间</button>'+leaveOptions():''}`,'room')
  if(inRoom){
    $('#switch-mode').onclick=()=>menu()
    $('#new-room').onclick=()=>begin('friends')
    const url=$('#url')
    url.value=meta.invite
    url.onclick=()=>url.select()
    $('#copy').onclick=async()=>{
      let ok=false
      try{await navigator.clipboard.writeText(url.value);ok=true}catch{
        url.focus();url.select()
        try{ok=document.execCommand('copy')}catch{}
      }
      notify(ok?'邀请链接已复制':'已选中链接，请手动复制')
    }
  }else $('#create-room').onclick=()=>begin('friends')
  $('#join').onsubmit=e=>{
    e.preventDefault()
    const code=$('#code').value.trim().toUpperCase()
    if(!/^[A-Z0-9]{6}$/.test(code))return notify('请输入六位房间码')
    if(code===meta?.room)return notify('你已在这个房间')
    begin('friends',code)
  }
}
function invite(){
  if(meta.online&&!meta.match)return friends(true)
  const offline=!meta.online&&!meta.connecting
  show(offline?'离线游玩':meta.match?'在线匹配':'好友房间',`
    <p>${offline?'三名 AI 队友与你并肩作战。':meta.connecting?'正在重新连接…':'当前小队来自同一联机服务。'}</p>
    <button class="primary" id="solo">继续游戏</button>${leaveOptions()}`,'room')
  $('#solo').onclick=close
  $('#switch-mode').onclick=()=>menu()
}
$('#room').onclick=$('#invite').onclick=invite
$('#match').onclick=()=>begin('match')
$('#offline').onclick=()=>begin('offline')
$('#friends').onclick=()=>standalone?service('friends'):friends()
$('#cancel-match').onclick=$('#stop-connect').onclick=()=>menu()

function configure(preferred=meta.slot){
  if(g.phase!=='lobby')return
  const selected=g.players[preferred]
  if(selected.human&&preferred!==me.id)return notify('该职业已有玩家')
  show('角色整备',`
    <form id="profile"><strong>角色名</strong><input id="nickname" maxlength="8" required autocomplete="off" aria-label="角色名">
    <strong>选择职业</strong><div class="roles">
    ${g.players.map(p=>`<button type="button" data-slot="${p.id}" ${p.human&&p.id!==me.id?'disabled':''}>${medal(p.role)}${ROLES[p.role].name}<small>${['近战防护','远程治疗','近战输出','远程输出'][p.id]}</small></button>`).join('')}
    </div><p class="note" id="role-note"></p>
    <button class="primary">确认整备</button></form>`,'profile')
  const choose=slot=>{
    preferred=slot
    for(const button of document.querySelectorAll('[data-slot]'))button.classList.toggle('selected',Number(button.dataset.slot)===slot)
    text($('#role-note'),['吸引巨像的攻击。坚壁可保护全队，普通击退距离减半。','自动锁定负伤队员，适时使用群体治疗。','保持近身，穿插翻滚与连斩，汲火可恢复生命。','在远处施放星术。星幕可保护全队，普通击退距离减半。'][slot])
  }
  choose(preferred)
  for(const b of document.querySelectorAll('[data-slot]'))b.onclick=()=>choose(Number(b.dataset.slot))
  $('#nickname').value=me.name
  $('#profile').onsubmit=e=>{
    e.preventDefault()
    const value=$('#nickname').value.trim()
    if(!/^[\p{L}\p{M}\p{N} _·-]{1,8}$/u.test(value))return notify('名称须为 1 到 8 个汉字、字母或数字')
    if(value!==me.name)net.rename(value)
    if(preferred!==meta.slot)net.role(preferred)
    close()
  }
}
$('#change').onclick=$('#edit').onclick=()=>configure()
$('#drills').onclick=()=>{
  if(!host()||g.phase!=='lobby')return
  show('机制演练',`<div class="drill-menu">${Object.entries(DRILLS).map(([id,d],i)=>
    `<button data-drill="${id}"><b>0${i+1}</b><div><strong>${d.name}</strong><small>${d.limit} 秒</small><span>${d.desc}</span></div></button>`).join('')}</div>
    <p class="note">选择一项，全队直接开始演练。真人倒地即结束，可随时重来。</p>`,'drills')
  for(const el of document.querySelectorAll('[data-drill]'))el.onclick=()=>{net.start(el.dataset.drill);close()}
}
$('#guide').onclick=()=>{
  show('战斗指南',`
  <strong>在 ${elapsed(ENRAGE)} 内击败熔冠巨像</strong>
  <p class="line"><b>移动</b>WASD、方向键或点击地面。触屏可用左摇杆。</p>
  <p class="line"><b>攻击</b>进入射程会自动普攻。按住 1–4 或点击技能图标施放，4 为终极技能。</p>
  <p class="line"><b>翻滚</b>空格沿移动方向闪避，静止时侧滚。翻滚时短暂无敌。</p>
  <hr><p><strong>击退</strong>　地面箭头预演你的落点。青圈表示落在平台上，黄叉表示会坠落。护盾能让普通击退减半。撼岳震波会穿透护盾和翻滚，提前靠近巨像。</p>
  <p><strong>断环</strong>　站在青色环带。外环先塌陷，接着余波把人推开。不要贴边。</p>
  <p><strong>岩弹</strong>　按数字依次爆炸，先站在晚爆区，再移到爆炸过的位置。金标岩弹必须先打碎，全队躲进青色缺口。</p>
  <p><strong>岩侍</strong>　两只岩侍会追击守卫。躲开紫色冲击，击败它们后避开减速熔浆。按 Tab 或点击岩侍血条切换目标。</p>
  <p><strong>救人</strong>　有队员被封印时会自动转火晶牢。靠近并击碎晶牢，全队短暂免疫击退。</p>
  <p><strong>熔心</strong>　金色血条出现后，在倒计时结束前击碎熔心。即使在这期间也要先救人。</p>
  <p>被击落会倒地。全队共享两次自动复苏，所有真人倒地且无法复苏时挑战失败。</p>
  <button class="dialog-btn" id="understood">知道了</button>`,'guide')
  $('#understood').onclick=close
}
$('#abandon').onclick=()=>{
  show('重新集结','<p>结束本次战斗，全员返回备战场地。房间和已选职业会保留。</p><button class="dialog-btn" id="reset">返回备战</button>','reset')
  $('#reset').onclick=()=>{net.reset();close()}
}
function result(){
  const won=g.phase==='won',drill=DRILLS[g.drill]
  show(drill?(won?'演练通过':'演练结束'):won?'讨伐成功':'讨伐失败',`
  <div class="row"><strong>${won?drill?.name||'烬冠之巅':g.reason||'队伍已倒下'}</strong><span>${elapsed(g.time)}　${drill?'演练':('首领剩余 '+Math.ceil(100*g.boss.hp/g.boss.maxHp)+'%')}</span></div>
  ${drill?`<p class="note">${drill.desc}</p>`:''}
  <div class="scores"><strong>队员</strong><strong>伤害</strong><strong>治疗</strong>
  ${g.players.map(p=>`<span>${medal(p.role)}${p.name}</span><b>${p.damage}</b><b>${p.healing}</b>`).join('')}</div>
  ${host()?'<button class="primary" id="again">再战一次</button><button class="dialog-btn" id="return">返回备战</button>':'<p>等待房主开始下一战。</p>'}`,'result')
  if(host()){
    $('#again').onclick=()=>net.start(g.drill)
    $('#return').onclick=()=>net.reset()
  }
}
$('#start').onclick=()=>{
  if(ended())result()
  else if(host())net.start()
}
function roster(key){
  lastRoster=key
  $('#list').textContent=''
  for(const n of names)n.remove()
  names.length=members.length=0
  for(const p of g.players){
    const def=ROLES[p.role],self=p.id===meta.slot
    const row=document.createElement('button')
    row.className='member'+(self?' self':'')
    row.style.setProperty('--job',def.color)
    row.innerHTML=medal(p.role)+'<span class="detail"><span><b></b><em>'+def.name+'</em><small>'+(self?'你':p.human?(meta.host===p.id?'房主':'玩家'):'AI')+'</small></span><i><u></u></i></span>'
    text(row.querySelector('b'),p.name)
    if(g.phase==='lobby'){
      row.onclick=()=>configure(p.id)
      row.title=self?'修改名字与职业':'切换职业'
    }else{
      row.style.pointerEvents='none'
      row.tabIndex=-1
    }
    $('#list').append(row)
    members.push({row,bar:row.querySelector('u')})
    const tag=document.createElement('div')
    tag.className='name'+(self?' mine':'')
    tag.style.setProperty('--job',def.color)
    tag.innerHTML=crest(p.role)
    tag.append(document.createTextNode(self?'你':p.name))
    $('#labels').append(tag)
    names.push(tag)
  }
  const count=g.players.filter(p=>p.human).length
  text($('#team-count'),count+' / 4')
  $('#room').classList.toggle('offline',!meta.online)
  text($('#room span'),meta.online&&!meta.match?'房间':'')
  text($('#room strong'),meta.connecting?'重连中':meta.match?'在线匹配':meta.online?meta.room:'离线游玩')
  $('#room b').hidden=!meta.online||!!meta.match
  $('#room').setAttribute('aria-label',$('#room strong').textContent+'，切换游玩方式')
  const lobby=g.phase==='lobby'
  const waiting=lobby&&meta.match
  $('#queue').hidden=!waiting
  $('#actions').classList.toggle('waiting',!!waiting)
  $('#drills').hidden=!lobby||!host()||waiting
  $('#training').hidden=!g.drill
  $('#revives').hidden=!!g.drill
  text($('#training'),g.drill?'演练 · '+DRILLS[g.drill].name:'')
  $('#edit').hidden=$('#change').hidden=!lobby
  $('#invite').hidden=!meta.online||!lobby||waiting
  $('#actions').hidden=!lobby&&!ended()
  $('#combat').hidden=lobby||ended()
  $('#abandon').hidden=!host()
  $('#start').hidden=waiting&&(!host()||count>1)
  $('#start').disabled=!ended()&&(!host()||meta.connecting)
  text($('#start span'),ended()?'战斗结算':waiting?'AI 补齐开战':host()?'开始讨伐':'等待房主')
}
function showSkill(i){
  const skill=SKILLS[role][i]
  tip.innerHTML='<em>'+skill.cd+' 秒</em><strong>'+skill.name+'</strong><br>'+skill.desc
  tip.hidden=false
}
function hotbar(){
  role=me.role;skills.length=0
  $('#skills').textContent=''
  for(const [i,s] of SKILLS[role].entries()){
    const b=document.createElement('button')
    b.className='skill'
    b.innerHTML='<kbd>'+['1','2','3','4','Space'][i]+'</kbd><span class="tile">'+skillIcon(role,i)+'<i></i></span><span>'+s.name+'</span>'
    b.onpointerenter=e=>{if(e.pointerType==='mouse')showSkill(i)}
    b.onpointerleave=()=>{tip.hidden=true}
    b.onpointerdown=e=>{
      e.preventDefault()
      if(g.phase==='lobby')return showSkill(i)
      b.setPointerCapture(e.pointerId)
      touches.set(e.pointerId,i)
      pressSkill(i)
    }
    b.onlostpointercapture=b.onpointerup=b.onpointercancel=e=>{
      touches.delete(e.pointerId);pressed.delete(i);sendInput()
      if(e.pointerType!=='mouse'&&g.phase==='lobby')setTimeout(()=>{tip.hidden=true},2000)
    }
    $('#skills').append(b)
    skills.push({b,cd:b.querySelector('i'),s})
  }
}
function updateFoes(aim) {
  const enemies=[...g.adds,...g.bombs.filter(z=>z.weak)]
  while(foes.length>enemies.length)foes.pop().button.remove()
  for(const [i,foe] of enemies.entries()){
    if(!foes[i]){
      const button=document.createElement('button')
      button.className='foe'
      button.innerHTML='<span></span><i><u></u></i>'
      $('#foes').append(button)
      foes[i]={button,bar:button.querySelector('u'),title:button.querySelector('span')}
      button.onclick=()=>{if(foes[i]?.target?.sign)net.focus(foes[i].target.id)}
    }
    const f=foes[i]
    f.target=foe
    f.button.classList.toggle('aim',aim.at===foe)
    f.button.classList.toggle('fuse',!!foe.weak)
    f.button.hidden=foe.weak&&!foe.landed
    const name=foe.weak?'击破岩弹':foe.sign<0?'赤岩侍':'紫岩侍'
    text(f.title,name+(foe.cast?'　'+foe.cast.remaining.toFixed(1)+'s':''))
    f.bar.style.transform='scaleX('+foe.hp/foe.maxHp+')'
  }
}
function updateUI(){
  const key=JSON.stringify([meta.slot,meta.host,meta.room,meta.online,meta.connecting,meta.match,g.phase,g.players.map(p=>[p.human,p.name])])
  if(lastRoster!==key)roster(key)
  if(!$('#queue').hidden){
    const count=g.players.filter(p=>p.human).length
    text($('#queue-state'),(meta.connecting?'重连中':meta.matchRemaining==null?'匹配中':'已匹配')+' · '+count+' / 4')
    text($('#queue-detail'),meta.connecting?'等待恢复连接':meta.matchRemaining==null?'等待其他玩家加入':meta.matchRemaining+' 秒后 AI 补齐开战')
  }
  if(role!==me.role)hotbar()
  const {boss,prison}=g,core=boss.core?.hp>0?boss.core:null
  const active=g.phase==='fight'
  const ratio=core?core.hp/core.maxHp:boss.hp/boss.maxHp
  $('#boss').classList.toggle('exposed',!!core)
  $('#boss').classList.toggle('sealed',active&&!core&&!!boss.immune)
  text($('#boss-name'),core?'熔心':active?'赫铎':'熔冠巨像')
  text($('#stage'),core?'限时 '+core.remaining.toFixed(1)+'s':active?numerals[boss.stage]+' '+STAGES[boss.stage]:'赫铎')
  $('#boss-hp').style.transform='scaleX('+ratio+')'
  text($('#percent'),core?core.hp+' / '+core.maxHp:Math.ceil(ratio*100)+'%')
  $('#cast').hidden=!boss.cast
  if(boss.cast){
    const c=boss.cast
    const next=c.hits>1?g.zones[0]||c:c
    const index=c.hits>1?'　'+(c.resolved+1)+' / '+c.hits:''
    text($('#cast strong'),c.name+index);text($('#cast span'),next.remaining.toFixed(1)+'s')
    text($('#cast p'),c.key==='chain'&&c.target===me.id?'你被点名，靠近队友':c.hint)
    $('#cast i').style.transform='scaleX('+(1-next.remaining/next.duration)+')'
  }
  $('#rescue').hidden=!prison
  if(prison){
    text($('#rescue small'),(me.trapped?'等待救援':'击碎晶牢')+'  '+prison.remaining.toFixed(1)+'s')
    $('#rescue b').style.transform='scaleX('+prison.hp/prison.maxHp+')'
  }
  for(const [i,p] of g.players.entries()){
    members[i].row.classList.toggle('down',!p.hp)
    members[i].row.classList.toggle('bound',p.trapped)
    members[i].bar.classList.toggle('protected',p.shield>0||p.anchor>0)
    members[i].bar.style.transform='scaleX('+p.hp/p.maxHp+')'
    names[i].hidden=!p.hp||p.trapped
  }
  const aim=targetFor(g,me),target=aim.at
  updateFoes(aim)
  const bomb=g.bombs[0]
  $('#salvo').hidden=!bomb||!!bomb.siege
  if(bomb)text($('#salvo'),'岩弹 '+bomb.wave+' / '+g.bombs[g.bombs.length-1].wave+'　'+bomb.remaining.toFixed(1)+'s')
  const far=Math.hypot(me.x-target.x,me.z-target.z)>ROLES[role].range
  const immune=!!aim.locked
  for(const [i,{b,s,cd}] of skills.entries()){
    const time=me.cd[i]
    b.classList.toggle('out',!!(s.damage&&(immune||far&&i!==3))||!me.hp||me.trapped||me.knock>0)
    b.classList.toggle('pressed',pressed.has(i))
    text(cd,time?time<1?time.toFixed(1):Math.ceil(time):'')
    cd.style.background=time?'conic-gradient(#050812bd '+Math.ceil(360*time/s.cd)+'deg,#08071542 0)':''
  }
  $('.life i').style.transform='scaleX('+me.hp/me.maxHp+')'
  text($('.vitals b'),me.hp+' / '+me.maxHp)
  let status=''
  if(me.hp&&active){
    if(me.trapped)status='封印中'
    else if(me.knock)status='击飞'
    else if(me.slow)status='熔浆 · 减速'
    else if(g.gap)status=Math.hypot(me.x-g.gap.x,me.z-g.gap.z)<g.gap.r?'安全':'进入缺口'
    else if(aim.to==='bomb')status=aim.locked?'岩弹落地中':far?'靠近金标岩弹':'集火岩弹'
    else if(aim.to==='add')status=aim.locked?'岩侍苏醒中':far?'靠近岩侍':'集火岩侍'
    else if(prison)status=far?'靠近晶牢':'集火晶牢'
    else if(immune&&!g.drill)status='巨像无敌'
    else if(me.anchor)status='免疫击退 '+me.anchor.toFixed(1)+'s'
    else if(far&&!immune)status='超出射程'
    else if(me.shield)status='护盾 '+me.shield.toFixed(1)+'s'
  }
  text($('#buff'),status)
  text($('#timer'),elapsed(Math.max(0,Math.ceil((DRILLS[g.drill]?.limit||ENRAGE)-g.time))))
  text($('#charges'),'◆'.repeat(g.revives)+'◇'.repeat(2-g.revives))
  $('#count').hidden=g.phase!=='countdown'
  text($('#count'),Math.ceil(g.countdown))
  $('#dead').hidden=me.hp>0||ended()
  if(!me.hp)text($('#dead'),(me.fell?'坠落':'倒地')+' · '+(me.revive?Math.ceil(me.revive)+' 秒后复苏':'观战中'))
}
function onState(state,info){
  const prev=g?.phase,wasHost=meta&&host()
  g=state;meta=info;me=g.players[info.slot]
  sound.sync(g,meta.slot)
  if(g.phase!==prev){
    game.dataset.phase=g.phase
    $('#connecting').hidden=true
    if(g.phase==='lobby'&&info.match)queueStart=performance.now()
    clearTimeout(resultTimer)
    if(g.phase!=='fight')clearInput()
    if(dialog.open)close()
    tip.hidden=true
    if(ended()){
      const finish=g.phase,delay=g.drill?600:finish==='won'?1470:990
      resultTimer=setTimeout(()=>{if(g?.phase===finish&&!dialog.open)result()},delay)
    }
  }else if(ended()&&wasHost!==host())result()
  if(latest>g.serial)latest=0
  for(const e of g.events){
    if(e.id<=latest)continue
    sound.event(e,info.slot);fx.event(e,info.slot)
    if(e.type==='stage')notify(numerals[e.stage]+'　'+STAGES[e.stage])
    if(['down','chain','knock'].includes(e.type)&&e.target===info.slot)goal=null
  }
  if(goal&&Math.hypot(goal.x,goal.z)>=g.radius)goal=null
  latest=g.serial
  updateUI()
}

const skeys=['Digit1','Digit2','Digit3','Digit4','Space']
const walk=['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowLeft','ArrowDown','ArrowRight']
function sendInput(){
  if(!net||g?.phase!=='fight')return
  let x=stick.x+Number(held.has('KeyD')||held.has('ArrowRight'))-Number(held.has('KeyA')||held.has('ArrowLeft'))
  let z=stick.z+Number(held.has('KeyS')||held.has('ArrowDown'))-Number(held.has('KeyW')||held.has('ArrowUp'))
  if(x||z)goal=null
  if(goal){
    x=goal.x-me.x;z=goal.z-me.z
    const d=Math.hypot(x,z)
    if(d<.24){x=z=0;goal=null}else{
      x/=d;z/=d
      // Walk around the boss when a click is on the opposite side.
      const bx=g.boss.x-me.x,bz=g.boss.z-me.z
      const near=Math.hypot(bx,bz),along=x*bx+z*bz,side=x*bz-z*bx
      if(g.boss.cast?.key!=='leap'&&along>0&&along<d&&Math.abs(side)<2.5){
        const turn=Math.asin(Math.min(1,2.56/near))*(side<0?-1:1)
        x=(bx*Math.cos(turn)+bz*Math.sin(turn))/near
        z=(bz*Math.cos(turn)-bx*Math.sin(turn))/near
      }
    }
  }
  net.input({x,z,keys:[...pressed]})
}
function pressSkill(i){
  if(g.phase!=='fight')return
  tip.hidden=true
  const skill=SKILLS[role][i]
  if(!me.cd[i]&&skill.heal&&!skill.damage&&g.players.every(p=>!p.hp||p.hp===p.maxHp))notify('队友生命值已满')
  pressed.add(i);sendInput()
}
function clearInput(){
  held.clear();pressed.clear();touches.clear();goal=null
  stick.x=stick.z=0;stick.id=null
  $('#joystick div').style.transform=''
  sendInput()
}
window.addEventListener('blur',clearInput)
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInput()})
document.onkeydown=e=>{
  sound.unlock()
  if(e.code==='Escape'){
    if(!$('#mix').hidden){mixer(false);return}
    if(!dialog.open&&(!$('#connecting').hidden||!$('#queue').hidden)){menu();return}
  }
  if(!g||dialog.open||e.altKey||e.ctrlKey||e.metaKey||(!$('#mix').hidden&&e.target.matches?.('input')))return
  if(e.code==='Tab'&&g.phase==='fight'&&g.adds.length>1){
    e.preventDefault()
    if(!e.repeat)net.focus(g.adds.find(a=>a!==targetFor(g,me).at).id)
    return
  }
  if(e.code==='Enter'&&g.phase==='lobby'&&!meta.match&&host()&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();net.start();return}
  if(!walk.includes(e.code)&&!skeys.includes(e.code))return
  e.preventDefault()
  if(e.repeat)return
  if(walk.includes(e.code)){held.add(e.code);sendInput()}
  else if(g.phase==='lobby')showSkill(skeys.indexOf(e.code))
  else pressSkill(skeys.indexOf(e.code))
}
document.onkeyup=e=>{
  held.delete(e.code)
  if(skeys.includes(e.code)){pressed.delete(skeys.indexOf(e.code));tip.hidden=true}
  sendInput()
}
canvas.onpointerdown=e=>{
  tip.hidden=true
  if(g?.phase!=='fight'||!me.hp||me.trapped||e.button!==0)return
  const p=world.ground(e.clientX,e.clientY)
  const r=Math.hypot(p.x,p.z)
  if(r>g.radius+.8)return
  if(r>g.radius-.35)p.multiplyScalar((g.radius-.35)/r)
  const d=Math.hypot(p.x-g.boss.x,p.z-g.boss.z)
  if(d<2.6&&g.boss.cast?.key!=='leap'){
    const a=Math.atan2(me.x-g.boss.x,me.z-g.boss.z)
    p.x=g.boss.x+3.35*Math.sin(a);p.z=g.boss.z+3.35*Math.cos(a)
  }
  goal=p;sendInput()
}
const joy=$('#joystick')
joy.onpointerdown=e=>{joy.setPointerCapture(e.pointerId);stick.id=e.pointerId;joy.onpointermove(e)}
joy.onpointermove=e=>{
  if(stick.id!==e.pointerId)return
  const r=joy.getBoundingClientRect(),size=r.width*.32
  const x=e.clientX-r.left-r.width*.5,z=e.clientY-r.top-r.height*.5
  const mag=Math.max(size,Math.hypot(x,z))
  stick.x=x/mag;stick.z=z/mag
  $('#joystick div').style.transform='translate('+stick.x*size+'px,'+stick.z*size+'px)'
  sendInput()
}
joy.onpointerup=joy.onpointercancel=joy.onlostpointercapture=e=>{
  if(stick.id!==e.pointerId)return
  stick.id=null;stick.x=stick.z=0
  $('#joystick div').style.transform='';sendInput()
}

let previous=0
function loop(ms){
  if(stopped)return
  try{render(ms)}catch(error){fatal(error,'战场渲染失败，请尝试低画质启动。');return}
  requestAnimationFrame(loop)
}
function render(ms){
  const dt=Math.max(.001,Math.min(.085,(ms-previous)/1000));previous=ms
  if(g){
    if(!$('#queue').hidden)text($('#queue-clock'),elapsed(Math.max(0,(ms-queueStart)/1000)))
    if(!me.hp)goal=null
    sendInput()
    const {red,projected}=fx.frame(ms*.001,dt,g,meta.slot,goal)
    $('#hurt').style.opacity=red
    $('#cast p').classList.toggle('fall-risk',!!projected?.fall)
    if(g.prison){
      const [x,y]=world.project(g.prison.x,3.35,g.prison.z)
      $('#rescue').style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px) translate(-50%,-100%)'
    }
    // Keep the local player's marker while the party stacks in a small gap.
    // Nearby allies retain their job symbols; health remains in the roster.
    const occupied=[]
    for(const {target,button} of foes){
      if(button.hidden)continue
      const [x,y]=world.project(target.x,target.weak?2.4:2.9,target.z)
      button.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px) translate(-50%,-100%)'
      occupied.push({x,y:y-12,w:compact.matches?30:47})
    }
    for(let j=0;j<fx.heroes.length;j++){
      const i=(meta.slot+j)%fx.heroes.length,a=fx.heroes[i]
      if(names[i].hidden)continue
      const pos=a.root.position,[x,base]=world.project(pos.x,2.38,pos.z)
      let y=base
      const w=compact.matches?19:25
      const close=occupied.some(r=>Math.abs(x-r.x)<w+r.w&&Math.abs(y-r.y)<28)
      names[i].classList.toggle('compact',close&&j>0)
      const tiny=close&&j>0
      for(const mark of occupied){
        if(Math.abs(mark.x-x)<mark.w+(tiny?6:12)&&Math.abs(mark.y-y)<18)y=mark.y-19
      }
      names[i].style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px) translate(-50%,-100%)'
      occupied.push({x,y,w:tiny?6:w})
    }
  }else{
    fx.frame(ms*.001,dt,preview,0,null)
  }
  if(firstFrame){
    firstFrame=false
    startup.done()
    if(g)return
    $('#choices').hidden=false
    if(!standalone){
      const params=new URLSearchParams(location.search)
      const room=params.get('room'),mode=params.get('mode')
      if(room)begin('friends',room)
      else if(mode==='match')begin('match')
      else if(mode==='friends')friends()
    }
  }
}
function fatal(error,message){
  if(stopped)return
  stopped=true
  console.error(error)
  clearTimeout(resultTimer)
  net?.close()
  if(dialog.open)close()
  game.dataset.phase='menu'
  $('#choices').hidden=$('#connecting').hidden=$('#mode-error').hidden=$('#queue').hidden=true
  startup.fail(message)
}
canvas.addEventListener('webglcontextlost',()=>fatal(new Error('WebGL context lost'),'图形连接已中断，请重新加载或尝试低画质启动。'))
try{
  startup.watch('3D 战场')
  world=createWorld(canvas)
  fx=createFX(world,floating)
  window.addEventListener('resize',world.resize)
  startup.watch('首帧画面')
  requestAnimationFrame(loop)
}catch(error){
  fatal(error,/WebGL/i.test(error.message)?'无法启动 WebGL 2，请开启浏览器硬件加速并重试。':'3D 战场初始化失败，请尝试低画质启动。')
}
