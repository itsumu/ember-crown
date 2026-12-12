import test from 'node:test'
import assert from 'node:assert/strict'
import {createGame, startGame, step, resetGame, inZone, nextKnock, targetFor, selectFocus, DRILLS} from './sim.mjs'
import {Party} from './net.mjs'
import {battle} from './balance.mjs'

const dt=1/30
function run(g,frames,inputs=[]){
  for(let i=0;i<frames;i++)step(g,inputs,dt)
}
function begin(drill){
  const g=createGame()
  for(const p of g.players)p.human=true
  startGame(g,drill);run(g,90)
  return g
}
function until(g,condition,limit=800){
  let frames=0
  while(!condition()&&g.phase==='fight'&&frames++<limit)step(g,[],dt)
  assert.ok(condition(),g.phase+' at '+g.time+' '+g.reason)
}

test('a survivor can fall to the second impulse even though their original tile survived',()=>{
  const g=begin()
  g.boss.hp=Math.ceil(g.boss.maxHp*.76)
  until(g,()=>g.boss.cast?.key==='leap')
  const [near,far,rim,inside]=g.players
  Object.assign(near,{x:0,z:6.65})
  Object.assign(far,{x:9,z:0,invuln:9,shield:9})
  Object.assign(rim,{x:0,z:11.5,invuln:9,shield:9})
  Object.assign(inside,{x:-6.65,z:0})
  until(g,()=>g.boss.cast?.remaining<=.05)
  run(g,2)
  assert.equal(g.radius,10.5)
  assert.equal(g.boss.cast.key,'recoil')
  assert.equal(rim.fell,true)
  assert.equal(far.fell,false)
  assert.equal(nextKnock(g,far).fall,true)
  const projected=nextKnock(g,near)
  assert.equal(projected.distance,3)
  until(g,()=>far.fell)
  assert.equal(far.launches,1)
  assert.equal(rim.launches,0)
  run(g,8)
  assert.ok(Math.abs(near.z-projected.z)<1e-6)
  assert.equal(near.hp>0,true)
  assert.equal(g.revives,0)
})

test('bomb rows fall in order, coexist with a boss lane and clear independently',()=>{
  const g=begin('rain')
  until(g,()=>g.bombs.length===9)
  const waves=[...new Set(g.bombs.map(b=>b.wave))]
  assert.deepEqual(waves,[1,2,3])
  for(const p of g.players)p.invuln=12
  run(g,22)
  assert.deepEqual(g.bombs.filter(b=>b.landed).map(b=>b.wave),[1,1,1])
  until(g,()=>g.boss.cast?.key==='rush')
  assert.equal(g.bombs.length,9)
  const copy=structuredClone(g)
  until(g,()=>g.bombs.length===6)
  assert.ok(g.zones.length&&g.bombs.every(b=>b.wave!==1))
  until(g,()=>g.bombs.length===3)
  assert.equal(g.bombs[0].wave,3)
  until(g,()=>!g.bombs.length)
  until(copy,()=>!copy.bombs.length)
  assert.deepEqual(g,copy)
})

test('an exploding boulder knocks away from its own center even if the boss is between casts',()=>{
  const g=begin('rain')
  until(g,()=>g.bombs.length===9)
  const x=g.bombs[0].x
  Object.assign(g.players[0],{x:x-.7,z:0})
  const k=nextKnock(g,g.players[0])
  assert.ok(k.dx<-.999)
  until(g,()=>g.players[0].knock)
  assert.ok(g.players[0].dx<0)
  assert.ok(g.events.some(e=>e.type==='blast'))
})

test('the siege covers the full floor until a fuse is broken, and retargets on break',()=>{
  const g=begin('siege')
  until(g,()=>g.bombs.length===7)
  assert.equal(targetFor(g,g.players[0]).locked,true)
  for(let z=-89;z<=89;z+=2)for(let x=-89;x<=89;x+=2){
    const p={x:x/10,z:z/10}
    if(Math.hypot(p.x,p.z)>=g.radius)continue
    assert.ok(g.bombs.some(b=>inZone(p,b)),JSON.stringify(p))
  }
  const wipe=structuredClone(g)
  run(wipe,300)
  assert.equal(wipe.phase,'lost')
  assert.ok(wipe.players.every(p=>!p.hp))
  const fuse=g.bombs.find(b=>b.weak)
  for(const p of g.players)Object.assign(p,{x:fuse.x,z:fuse.z})
  const before=g.boss.hp
  run(g,169,g.players.map(()=>({keys:[0,1,2]})))
  assert.equal(g.boss.hp,before)
  assert.equal(g.bombs.length,6)
  assert.ok(g.gap)
  assert.ok(!g.bombs.some(b=>inZone(g.gap,b)))
  assert.equal(targetFor(g,g.players[0]).to,'boss')
  run(g,120)
  assert.equal(g.phase,'won')
  assert.equal(g.gap,null)
})

test('wardens follow the living tank, cast separately, allow focus switching and leave damaging slag',()=>{
  const g=begin('twins')
  until(g,()=>g.adds.length===2)
  const [a,b]=g.adds, [tank,,,mage]=g.players
  const x=a.x
  assert.equal(targetFor(g,tank).at,a)
  selectFocus(g,mage,b.id)
  assert.equal(targetFor(g,mage).at,b)
  selectFocus(g,mage,998)
  assert.equal(targetFor(g,mage).at,b)
  run(g,54)
  assert.notEqual(x,a.x)
  assert.equal(a.aim,0)
  until(g,()=>a.cast)
  assert.equal(b.cast,null)
  const aimed=a.cast.yaw
  run(g,4,[{x:1}]);assert.equal(a.cast.yaw,aimed)
  a.hp=1
  Object.assign(tank,{x:a.x,z:a.z})
  step(g,[{keys:[0]}],dt)
  assert.equal(g.adds.length,1)
  assert.equal(g.pools.length,1)
  assert.equal(targetFor(g,tank).at,b)
  assert.ok(tank.slow>0)
  assert.ok(tank.hp<tank.maxHp)
  const startX=tank.x
  run(g,3,[{x:1}])
  assert.ok(tank.x-startX<.4)
  Object.assign(tank,{x:-6.1,z:-4})
  run(g,17)
  assert.equal(tank.slow,0)
  resetGame(g)
  assert.equal(g.pools.length+g.bombs.length+g.adds.length,0)
  assert.ok(!g.players.some(p=>p.focus))
})

test('only host starts drills, a fresh guest inherits the visible shared encounter, reset restores raid',()=>{
  const party=new Party(),a={},b={},guest={}
  party.join(a,0);party.join(b,2)
  assert.match(party.action(b,{type:'start',drill:'twins'}),/房主/)
  assert.ok(party.action(a,{type:'start',drill:'missing'}))
  assert.equal(party.game.phase,'lobby')
  party.action(a,{type:'start',drill:'twins'})
  for(let i=0;i<173;i++)party.tick()
  const snapshot=structuredClone(party.game.adds)
  assert.equal(snapshot.length,2)
  party.join(guest,3)
  assert.deepEqual(party.game.adds,snapshot)
  party.action(guest,{type:'focus',id:snapshot[1].id})
  assert.equal(party.game.players[3].focus,snapshot[1].id)
  party.leave(guest)
  assert.equal(party.game.players[3].focus,0)
  party.action(a,{type:'reset'})
  assert.equal(party.game.drill,'')
  assert.equal(party.game.radius,12)
  party.action(a,{type:'start'})
  assert.equal(party.game.boss.stage,1)
  assert.equal(party.game.revives,2)
})

for(const key of Object.keys(DRILLS)){
  test('practice with AI can clear '+key,()=>{
    const result=battle(1,key)
    assert.equal(result.phase,'won',result.reason)
    if(key==='twins')assert.equal(result.events.shatter,2)
    if(key==='siege')assert.equal(result.events.disarm,1)
    if(key==='rain')assert.equal(result.events.blast,9)
  })
}
test('a normal clear exercises the extra mechanics and both collapses',()=>{
  const result=battle(1)
  assert.equal(result.phase,'won')
  assert.equal(result.events.shatter,2)
  assert.ok(result.events.smash>=1)
  assert.ok(result.events.disarm>=1)
  assert.ok(result.events.land>=25)
  for(const key of ['leap','recoil'])assert.equal(result.casts.filter(c=>c===key).length,2)
  assert.ok(result.events.blast>=24)
})
