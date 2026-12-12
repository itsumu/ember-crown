// Exercise the same mode chooser and transport as a player, on a fresh server.
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { chromium } from 'playwright-core'
import { createRaidServer } from './server.mjs'

const executablePath=process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const browser=await chromium.launch({executablePath,headless:true,args:['--enable-unsafe-swiftshader']})
const server=createRaidServer().listen(0,'127.0.0.1')
const errors=[]
const phase=(page,name)=>page.locator('#game[data-phase="'+name+'"]').waitFor()
async function menu(page){
  await phase(page,'menu')
  await page.locator('#choices').waitFor()
  for(const id of ['match','offline','friends'])assert.ok(await page.isVisible('#'+id),id)
  assert.ok(await page.isHidden('#loading'))
  assert.ok(await page.isHidden('#queue'))
}
async function open(){
  const page=await browser.newPage({viewport:{width:1280,height:720}})
  page.setDefaultTimeout(20000)
  page.on('pageerror',e=>errors.push(e.stack))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  page.connections=[]
  page.on('websocket',ws=>{
    const session={ws,seconds:new Set()}
    page.connections.push(session)
    ws.on('framereceived',({payload})=>{
      const msg=JSON.parse(payload)
      if(msg.type!=='state')return
      session.state=msg
      if(msg.matchRemaining!=null)session.seconds.add(msg.matchRemaining)
    })
  })
  await page.goto('http://127.0.0.1:'+server.address().port)
  await menu(page)
  assert.equal(page.connections.length,0,'The menu opened a socket before choosing a mode')
  return page
}
async function switchMode(page){
  await page.click('#room')
  await page.click('#switch-mode')
  await menu(page)
}
async function queue(page,n){
  await phase(page,'lobby')
  const count=new RegExp(n+'\\s*(?:/\\s*4|人|名|位)')
  await page.locator('#queue').filter({hasText:count}).waitFor()
  await page.locator('#team-count').filter({hasText:count}).waitFor()
  if(n===2)await page.locator('#queue').filter({hasText:/[1-8]\s*(?:秒|s)|00:0[1-8]/}).waitFor()
  assert.ok(await page.isVisible('#cancel-match'))
  assert.ok(await page.isHidden('#drills'))
  assert.ok(await page.isHidden('#invite'))
  const {state}=page.connections.at(-1)
  assert.equal(state.match,true)
  assert.equal(state.game.players.filter(p=>p.human).length,n)
  if(n===1)assert.equal(state.matchRemaining,null)
  else assert.ok(state.matchRemaining>0 && state.matchRemaining<=8)
  return state.room
}

try{
  await once(server,'listening')
  const a=await open()
  await a.click('#offline')
  await phase(a,'lobby')
  await a.locator('#drills').waitFor()
  assert.equal(await a.locator('.member:not(.self)').count(),3)
  assert.ok(await a.isHidden('#invite') && await a.isHidden('#queue'))
  await switchMode(a)
  assert.equal(a.connections.length,0,'Offline play must never dial the match server')
  console.log('Menu and offline lobby with AI opened without any WebSocket')

  await a.click('#friends')
  await a.click('#create-room')
  await a.locator('#invite').waitFor()
  const privateRoom=a.connections.at(-1)
  assert.equal(privateRoom.state.match,false)
  assert.ok(await a.isHidden('#queue'))
  const b=await open()
  await b.click('#match')
  const room=await queue(b,1)
  assert.notEqual(room,privateRoom.state.room)
  assert.equal(privateRoom.state.game.players.filter(p=>p.human).length,1)
  await switchMode(a)
  await a.click('#match')
  assert.deepEqual(await Promise.all([queue(a,2),queue(b,2)]),[room,room])
  const first=a.connections.at(-1)
  await Promise.all([first.ws.waitForEvent('close'),a.click('#cancel-match')])
  await menu(a)
  assert.equal(await queue(b,1),room)
  assert.ok(first.ws.isClosed())
  console.log('Private room stayed separate and cancellation stopped the match countdown')

  await a.click('#match')
  assert.deepEqual(await Promise.all([queue(a,2),queue(b,2)]),[room,room])
  const second=a.connections.at(-1)
  assert.notEqual(first,second)
  await Promise.all([phase(a,'countdown'),phase(b,'countdown')])
  assert.equal(Math.max(...second.seconds),8)
  assert.equal(Math.min(...second.seconds),1)
  await Promise.all([phase(a,'fight'),phase(b,'fight')])
  for(const page of [a,b]){
    const {state}=page.connections.at(-1)
    assert.equal(state.room,room)
    assert.equal(state.game.players.filter(p=>p.human).length,2)
    assert.ok(await page.isHidden('#queue'))
  }
  assert.notEqual(second.state.slot,b.connections.at(-1).state.slot)
  assert.deepEqual(errors,[])
  console.log('Requeue, eight-second wait and automatic fight with two players and two AI passed')
}finally{
  if(errors.length)console.error(errors)
  await browser.close()
  server.close()
}
