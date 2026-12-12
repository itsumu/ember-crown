// Real-time smoke test. Follow received snapshots and send ordinary keyboard
// events to a live browser. No edits to health, simulation, or wall clock.
import {chromium} from 'playwright-core'
import {setTimeout as delay} from 'node:timers/promises'
import {once} from 'node:events'
import {mkdir} from 'node:fs/promises'
import {safePoint,ENRAGE} from './sim.mjs'
import {createRaidServer} from './server.mjs'
import assert from 'node:assert/strict'
const executablePath=process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const browser=await chromium.launch({executablePath,headless:true,args:['--enable-unsafe-swiftshader']})
const server=createRaidServer().listen(0,'127.0.0.1')
await once(server,'listening')
const errors=[]
const folder='/private/tmp/ember-run'
await mkdir(folder,{recursive:true})
try {
  const page=await browser.newPage({viewport:{width:1280,height:720}})
  page.on('pageerror',e=>{errors.push(e.message);console.error(e.stack)})
  page.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.error(m.text().slice(0,1000))}})
  let g,serial=0,rescues=0,core=false,pushes=0
  const stages=new Set(),radii=new Set(),shots=new Set()
  page.on('websocket',ws=>ws.on('framereceived',frame=>{
    const msg=JSON.parse(frame.payload)
    if(msg.type!=='state')return
    g=msg.game
    if(g.phase!=='fight')return
    stages.add(g.boss.stage);radii.add(g.radius)
    for(const e of g.events){
      if(e.id<=serial)continue
      if(e.type==='break')rescues++
      if(e.type==='core'&&e.broken)core=true
      if(e.type==='knock'&&e.target===0)pushes++
    }
    serial=g.serial
  }))
  await page.goto(process.env.GAME_URL||'http://127.0.0.1:'+server.address().port+'/')
  await page.waitForSelector('#loading',{state:'hidden',timeout:12000})
  if(!new URL(page.url()).searchParams.has('room')){
    await page.click('#friends')
    await page.click('#create-room')
  }
  await page.click('#start')
  await page.waitForSelector('[data-phase="fight"]')
  const held=new Set()
  const start=Date.now()
  let last=-1,goal,planned=-1,lastRadius=12,pendingShot
  async function capture(key){
    if(!key||shots.has(key)||pendingShot)return
    shots.add(key)
    pendingShot=page.screenshot({path:folder+'/'+key+'.png',timeout:9000}).catch(err=>errors.push(err.message)).finally(()=>pendingShot=null)
  }
  while(g.phase==='fight'&&Date.now()-start<(ENRAGE+30)*1000){
    const p=g.players[0],cast=g.boss.cast
    const keys=new Set(['1','2','4'])
    if(!goal||g.time-planned>.14&&(!cast||cast.duration-cast.remaining>.42)){
      goal=safePoint(g,p)
      planned=g.time
    }
    if(!p.knock&&p.hp){
      const dx=goal.x-p.x,dz=goal.z-p.z
      if(Math.abs(dx)>.24)keys.add(dx>0?'d':'a')
      if(Math.abs(dz)>.24)keys.add(dz>0?'s':'w')
    }
    if(cast&&['pulse','burst'].includes(cast.key)&&cast.remaining<3.05&&!p.shield)keys.add('3')
    for(const k of held)if(!keys.has(k)){await page.keyboard.up(k);held.delete(k)}
    for(const k of keys)if(!held.has(k)){await page.keyboard.down(k);held.add(k)}
    if(g.radius!==lastRadius){capture('collapse'+g.radius);lastRadius=g.radius}
    else if(g.prison)capture('crystal')
    else if(p.knock)capture('shove')
    else if(cast&&cast.duration-cast.remaining>.16&&cast.duration-cast.remaining<(cast.key==='rush'?.5:1.45))capture(cast.key)
    else if(g.boss.core?.hp)capture('core')
    if(Math.floor(g.time/15)>last){
      last=Math.floor(g.time/15)
      console.log('t='+Math.floor(g.time),'stage',g.boss.stage,'boss',g.boss.hp,'hp',p.hp,'revives',g.revives,'errors',errors.length)
    }
    await delay(48)
  }
  await pendingShot
  await page.waitForSelector('dialog[open] .scores')
  console.log(g.phase,g.time,await page.locator('dialog').innerText(),{stages,radii,rescues,core,pushes,shots})
  await page.screenshot({path:folder+'/result.png'})
  assert.deepEqual(errors,[])
  assert.equal(g.phase,'won')
  assert.deepEqual([...stages],[1,2,3,4])
  assert.deepEqual([...radii],[12,10.5,9])
  assert.ok(core&&rescues>0&&pushes>0)
  await page.click('#again')
  await page.waitForSelector('[data-phase="countdown"]')
  assert.equal(g.radius,12)
  assert.equal(g.boss.stage,1)
  assert.equal(g.prison,null)
  console.log('Restart OK')
}finally{await browser.close();server.close()}
