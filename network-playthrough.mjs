// Full real-time battle over the same link used by a remote visitor. Use a
// new room, send only ordinary controls, and observe server snapshots.
import assert from 'node:assert/strict'
import {WebSocket} from 'ws'
import {safePoint,ENRAGE} from './sim.mjs'
import {randomBytes} from 'node:crypto'
const address=process.env.GAME_URL||'http://127.0.0.1:4183/'
const wsUrl=new URL('/ws',address)
wsUrl.protocol=wsUrl.protocol==='http:'?'ws:':'wss:'
const socket=new WebSocket(wsUrl,{origin:new URL(address).origin})
const send=payload=>socket.send(JSON.stringify(payload))
const fail=setTimeout(()=>{throw new Error('Playthrough timed out')},(ENRAGE+25)*1000)
const stages=new Set(),radii=new Set(),casts=new Set()
const totals={summon:0,smash:0,shatter:0,land:0,blast:0,disarm:0}
let overlap=false,slag=false
let start=false,reset=false,frame=0,goal,serial=0,knocks=0,rescues=0,core=0
socket.on('open',()=>send({type:'join',id:randomBytes(16).toString('hex'),room:'',slot:0}))
socket.on('message',data=>{
  const msg=JSON.parse(data)
  assert.equal(msg.type,'state')
  const g=msg.game,b=g.boss,p=g.players[msg.slot]
  assert.equal(msg.slot,0)
  if(!start){
    assert.equal(g.phase,'lobby')
    assert.equal(g.players.filter(q=>q.human).length,1)
    send({type:'start'})
    start=true
    return
  }
  if(reset){
    if(g.phase!=='lobby')return
    assert.equal(g.radius,12)
    assert.equal(b.stage,1)
    assert.equal(b.hp,b.maxHp)
    assert.ok(!g.prison&&!b.core&&!g.zones.length)
    assert.ok(!g.bombs.length&&!g.pools.length&&!g.adds.length&&!g.gap&&!g.drill)
    console.log('Reset to lobby OK')
    socket.close()
    clearTimeout(fail)
    return
  }
  if(g.phase==='countdown')return
  if(!stages.has(b.stage)||frame%600===0){
    console.log('stage',b.stage,'time',g.time.toFixed(1),'HP',p.hp,'boss',b.hp,'revives',g.revives)
  }
  stages.add(b.stage);radii.add(g.radius)
  const c=b.cast
  if(g.pools.length)slag=true
  if(g.bombs.length&&['rush','cross'].includes(c?.key))overlap=true
  if(c)casts.add(c.key)
  for(const e of g.events){
    if(e.id<=serial)continue
    serial=e.id
    if(e.type==='knock'&&e.target===p.id)knocks++
    if(e.type==='break')rescues++
    if(e.type in totals)totals[e.type]++
    if(e.type==='attack'&&e.to==='core')core+=e.amount
  }
  if(g.phase!=='fight'){
    console.log({phase:g.phase,seconds:g.time,stages,radii,casts,knocks,rescues,core,reason:g.reason})
    console.log({totals,overlap,slag})
    assert.equal(g.phase,'won')
    assert.deepEqual([...stages],[1,2,3,4])
    assert.deepEqual([...radii],[12,10.5,9])
    assert.ok(knocks>0&&rescues>0&&core>0)
    assert.ok(overlap&&slag&&casts.has('recoil')&&casts.has('twins')&&casts.has('siege'))
    assert.ok(totals.summon===2&&totals.shatter===2&&totals.disarm>=1&&totals.blast>=18)
    reset=true
    send({type:'reset'})
    return
  }
  if(!goal||frame%5===0&&(!c||c.duration-c.remaining>.42))goal=safePoint(g,p)
  const axis=d=>Math.abs(d)>.2?Math.sign(d):0
  const keys=[0,1,3]
  if(c&&['pulse','burst'].includes(c.key)&&c.remaining<3.05&&!p.shield)keys.push(2)
  send({type:'input',x:axis(goal.x-p.x),z:axis(goal.z-p.z),keys})
  frame++
})
