import test from 'node:test'
import assert from 'node:assert/strict'
import {createHero,createBoss,createWarden} from './characters.mjs'

function bounds(rig){
  rig.root.updateMatrixWorld(true)
  let minY=Infinity, maxY=-Infinity
  rig.root.traverse(mesh=>{
    if(!mesh.isMesh)return
    const m=mesh.matrixWorld.elements,v=mesh.geometry.attributes.position.array
    for(let i=0;i<v.length;i+=3){
      const y=m[1]*v[i]+m[5]*v[i+1]+m[9]*v[i+2]+m[13]
      minY=Math.min(minY,y)
      maxY=Math.max(maxY,y)
    }
  })
  assert.ok(Number.isFinite(minY)&&Number.isFinite(maxY))
  return minY
}

for(const role of ['tank','healer','blade','mage']){
  test(role+' maintains ground contact during diagonal rolls and collapse',()=>{
    const rig=createHero(role)
    rig.root.position.set(2,0,-3)
    rig.root.rotation.y=1.3
    for(let i=0;i<480;i++){
      const dodge=1-(i%30)/30
      rig.update(i/60,1/60,{dodge,dodgeYaw:Math.floor(i/30)*Math.PI/8})
      const low=bounds(rig)
      assert.ok(low>=-.004,role+' roll frame '+i+' minY '+low)
    }
    for(let i=0;i<61;i++){
      rig.update(8+i/60,1/60,{dead:true})
      assert.ok(bounds(rig)>=-.004)
    }
  })
}
test('boss windups are articulated and the rig settles after each impact',()=>{
  const rig=createBoss()
  const signatures=new Set()
  for(const castKey of ['rush','pulse','cross','leap','chain','cleave','wave','stars','burst','vents','recoil','twins','bombs','siege']){
    for(let i=0;i<=60;i++){
      const progress=i/60
      rig.update(i/60,1/60,{castKey,casting:true,progress,airborne:castKey==='leap'?Math.sin(progress*Math.PI):0})
      bounds(rig)
      if(i===42){
        const values=[]
        rig.root.traverse(mesh=>{if(mesh.isMesh)values.push(mesh.matrixWorld.elements[13].toFixed(1))})
        signatures.add(values.join())
      }
    }
    for(let i=0;i<=45;i++){
      rig.update(1+i/60,1/60,{impactKey:castKey,attack:1-i/45})
      bounds(rig)
    }
  }
  assert.equal(signatures.size,14)
})

for(const role of ['tank','healer','blade','mage']){
  test(role+' follows through the finisher and braces for a shove with a stable grip',()=>{
    const hero=createHero(role),hand=hero.hands[0]
    let span=0
    for(let i=0;i<130;i++){
      hero.update(i/60,1/60,{attack:Math.max(0,1-i/51),skill:3,brace:i>60&&i<94,
        knock:i>=95&&i<118?(118-i)/23:0})
      const low=bounds(hero)
      if(i<=51)assert.ok(low>=-.004,role+' skill frame '+i+' min '+low)
      const d=Math.hypot(...[12,13,14].map(k=>hand.grip.matrixWorld.elements[k]-hand.tip.matrixWorld.elements[k]))
      if(!i)span=d
      assert.ok(Math.abs(d-span)<.00001)
    }
  })
}

test('wardens can walk, wind up and return to their footing',()=>{
  for(const sign of [-1,1]){
    const a=createWarden(sign)
    for(let i=0;i<=180;i++){
      a.update(i/60,1/60,{age:1+i/60,moving:i<60,progress:i>=60&&i<140?(i-60)/80:0,impact:i>=140?(180-i)/40:0})
      assert.ok(bounds(a)>=-.004)
    }
  }
})
