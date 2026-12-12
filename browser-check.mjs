// Browser integration check. Run after npm run build, with Chrome or CHROME set.
import { chromium } from 'playwright-core'
import { once } from 'node:events'
import assert from 'node:assert/strict'
import { createRaidServer } from './server.mjs'
const executablePath=process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const browser=await chromium.launch({executablePath,headless:true,args:['--enable-unsafe-swiftshader']})
const server=createRaidServer().listen(0,'0.0.0.0')
await once(server,'listening')
const url='http://localhost:'+server.address().port
const errors=[]
async function open(link,phone=false){
  const page=await browser.newPage({viewport:phone?{width:390,height:844}:{width:1280,height:720},hasTouch:phone})
  page.setDefaultTimeout(16000)
  page.on('pageerror',e=>errors.push(e.stack))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  page.on('websocket',ws=>ws.on('framereceived',frame=>{
    const msg=JSON.parse(frame.payload)
    if(msg.type==='state')page.snapshot=msg
  }))
  await page.goto(link)
  await page.waitForSelector('#loading',{state:'hidden'})
  if(!new URL(link).searchParams.has('room')){
    await page.locator('#modes').waitFor()
    assert.equal(page.snapshot,undefined)
    if(new URL(link).protocol==='file:')await page.tap('#offline')
    else{
      await page.click('#friends')
      await page.click('#create-room')
    }
  }
  await page.locator('#skills .skill').first().waitFor()
  assert.equal(await page.locator('#skills .skill').count(),5)
  return page
}
async function phase(page,name){
  await page.locator('#game[data-phase="'+name+'"]').waitFor()
}
try{
  const a=await open(url)
  await a.click('#invite')
  const invite=await a.inputValue('#url')
  assert.ok(invite.endsWith('?room='+a.snapshot.room))
  console.log('Room and invite ready',invite)
  await a.click('#close')
  await a.click('#change')
  await a.fill('#nickname','清宵')
  await a.click('[data-slot="3"]')
  await a.click('#profile .primary')
  await a.locator('.self').filter({hasText:'清宵'}).waitFor()
  assert.equal(a.snapshot.slot,3)
  const b=await open(invite)
  await a.getByText('2 / 4',{exact:true}).waitFor()
  assert.equal(b.snapshot.room,a.snapshot.room)
  assert.equal(b.snapshot.game.players[3].name,'清宵')
  assert.equal(b.snapshot.slot,0)
  assert.ok(await b.locator('#start').isDisabled())
  await a.click('#start')
  await Promise.all([phase(a,'fight'),phase(b,'fight')])
  await b.keyboard.down('d')
  await b.keyboard.press('1')
  await b.waitForTimeout(360)
  await b.keyboard.up('d')
  await a.waitForTimeout(210)
  const other=a.snapshot.game.players[0]
  assert.ok(other.x>0.1&&other.cd[0]>0)
  console.log('Shared movement and attack',other.x,other.damage)
  await b.close()
  await a.getByText('1 / 4',{exact:true}).waitFor()
  assert.equal(a.snapshot.game.players[0].human,false)
  await a.click('.skill:nth-child(3)')
  await a.waitForTimeout(260)
  assert.ok(a.snapshot.game.players.every(p=>p.shield>0))
  await a.waitForSelector('#cast:not([hidden])')
  await a.screenshot({path:'/private/tmp/crown-play.png'})
  await a.click('#abandon')
  await a.click('#reset')
  await phase(a,'lobby')
  console.log('AI handover, party shield, boss cast and lobby return OK')
  await a.close()
  const f=await open(new URL('./dist/ember-crown.html',import.meta.url).href,true)
  await f.locator('#room').filter({hasText:'离线游玩'}).waitFor()
  await f.tap('#start')
  await phase(f,'fight')
  await f.locator('#joystick').waitFor()
  await f.tap('.skill:last-child')
  await f.waitForFunction(()=>!!document.querySelector('.skill:last-child i').textContent)
  await f.screenshot({path:'/private/tmp/crown-phone.png'})
  await f.tap('#abandon');await f.tap('#reset')
  await phase(f,'lobby')
  console.log('Standalone, touch, dodge cooldown and reset OK')
  assert.deepEqual(errors,[])
}finally{
  if(errors.length)console.log(errors)
  await browser.close()
  server.close()
}
