// Visual check for practice entry points on an isolated loopback-only server.
// Only normal UI actions are sent to the client. The server's public frames
// tell us when a particular telegraph should be visible.
import {chromium} from 'playwright-core'
import {setTimeout as delay} from 'node:timers/promises'
import {once} from 'node:events'
import {mkdir} from 'node:fs/promises'
import {DRILLS,safePoint} from './sim.mjs'
import {createRaidServer} from './server.mjs'
import assert from 'node:assert/strict'
const executablePath=process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const browser=await chromium.launch({executablePath,headless:true,args:['--enable-unsafe-swiftshader']})
const server=createRaidServer().listen(0,'127.0.0.1')
await once(server,'listening')
const errors=[],folder='/private/tmp/crown-drills'
await mkdir(folder,{recursive:true})
const url='http://127.0.0.1:'+server.address().port
const phone=process.env.VIEW==='phone'||process.argv.includes('--mobile')
const args=process.argv.slice(2).filter(v=>v!=='--mobile')
const ids=args.length?args:['rim','rain','twins','siege','core']
try {
  const page=await browser.newPage({viewport:phone?{width:390,height:844}:{width:1280,height:720},hasTouch:phone})
  page.setDefaultTimeout(10000)
  page.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
  page.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.log(m.text().slice(0,800))}})
  let g
  page.on('websocket',ws=>ws.on('framereceived',frame=>{
    const msg=JSON.parse(frame.payload)
    if(msg.type==='state')g=msg.game
  }))
  const shot=id=>page.screenshot({path:folder+'/'+(phone?'phone-':'')+id+'.png'})
  await page.goto(url)
  await page.waitForSelector('#loading',{state:'hidden'})
  await page.click('#friends')
  await page.click('#create-room')
  await page.locator('#drills').waitFor()
  await shot('lobby')
  const held=new Set()
  for (const id of ids){
    assert.ok(DRILLS[id])
    await page.click('#drills')
    if(id===ids[0])await shot('menu')
    await page.click('[data-drill="'+id+'"]')
    await page.waitForSelector('[data-phase="fight"]')
    assert.equal(g.drill,id)
    let goal,planned=-1,cap,switched=false
    const shots=new Set()
    const capture=label=>{
      if(!label||shots.has(label)||cap)return
      shots.add(label)
      cap=shot(label).catch(e=>errors.push(e.message)).finally(()=>{cap=null})
    }
    const start=Date.now()
    while(g.phase==='fight'&&Date.now()-start<(DRILLS[id].limit+6)*1000){
      const p=g.players[0],c=g.boss.cast
      const keys=new Set(['1','2','4'])
      if(!goal||g.time-planned>.15&&(!c||c.duration-c.remaining>.34)){
        goal=safePoint(g,p)
        planned=g.time
      }
      if(p.hp&&!p.knock){
        const dx=goal.x-p.x,dz=goal.z-p.z
        if(Math.abs(dx)>.23)keys.add(dx>0?'d':'a')
        if(Math.abs(dz)>.23)keys.add(dz>0?'s':'w')
      }
      for(const k of held)if(!keys.has(k)){await page.keyboard.up(k);held.delete(k)}
      for(const k of keys)if(!held.has(k)){await page.keyboard.down(k);held.add(k)}
      if(id==='twins'&&!switched&&g.adds.length===2&&g.adds[0].age>.8){
        await page.keyboard.press('Tab')
        switched=true
      }
      if(c?.key==='leap'&&c.remaining<2.45)capture('leap')
      if(c?.key==='recoil'&&c.remaining<1.4)capture('recoil')
      if(p.knock)capture(id+'-knock')
      if(g.adds.length===2&&g.adds[0].age>.9)capture('twins')
      if(g.adds.some(a=>a.cast))capture('smash')
      if(g.pools.length)capture('pool')
      if(g.bombs.some(z=>z.weak&&z.landed))capture('siege')
      if(g.gap)capture('gap')
      if(g.bombs.length&&!g.bombs[0].siege&&g.bombs[0].remaining<1.28)capture(id+'-bombs')
      if(g.prison)capture(id+'-crystal')
      if(g.boss.core?.hp&&!c)capture(id+'-heart')
      await delay(47)
    }
    await cap
    for(const key of held)await page.keyboard.up(key)
    held.clear()
    await page.waitForSelector('dialog[open] #return')
    if(id==='twins')assert.ok(switched,'second warden available for selection')
    console.log(id,g.phase,g.time.toFixed(1),g.reason,[...shots])
    await shot('result-'+id)
    assert.equal(g.phase,'won',id+' '+g.reason)
    await page.click('#return')
    await page.waitForSelector('[data-phase="lobby"]')
    assert.equal(g.bombs.length+g.adds.length+g.pools.length,0)
  }
  assert.deepEqual(errors,[])
}finally{await browser.close();server.close()}
