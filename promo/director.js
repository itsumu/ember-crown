
// Mounted only in the ephemeral recording tab by render.mjs.
let shot,track,low,topTick,srcTime,position
const originalFrame=world.frame
const clamp01=x=>Math.min(1,Math.max(0,x))
const smooth=x=>{x=clamp01(x);return x*x*(3-2*x)}
const mix=(a,b,t)=>a+(b-a)*t
const hotUntil=[-1,-1,-1,-1,-1]
world.frame=(...args)=>{
  originalFrame(...args)
  if(!shot.cam)return
  const c=world.camera
  const [a,b]=shot.cam
  const u=clamp01(position)
  const v=.65*u+.35*smooth(u)
  const [x,y,z,tx,ty,tz]=a.map((n,i)=>mix(n,b[i],v))
  const impact=args[4]*.29
  c.position.set(x+impact*Math.sin(141*srcTime),y+impact*Math.cos(164*srcTime),z)
  c.lookAt(tx,ty,tz)
  c.updateMatrixWorld()
}
const originalRender=world.render
let preroll=false
world.render=()=>{if(!preroll)originalRender()}

function smoothState(step){
  const i=Math.floor(step)
  const a=track[i-low].g,b=track[i-low+1]?.g,f=step-i
  if(!b||f<1e-7||a.phase!==b.phase)return a
  function pose(p,q){
    if(!q||p.id!==q.id||p.fell!==q.fell||!!p.hp!==!!q.hp)return p
    const v={...p,x:mix(p.x,q.x,f),z:mix(p.z,q.z,f)}
    let d=q.yaw-p.yaw
    v.yaw=p.yaw+Math.atan2(Math.sin(d),Math.cos(d))*f
    if(p.airborne!=null)v.airborne=mix(p.airborne,q.airborne,f)
    if(p.knock&&q.knock)v.knock=mix(p.knock,q.knock,f)
    if(p.cast&&q.cast&&p.cast.key===q.cast.key)v.cast={...p.cast,remaining:mix(p.cast.remaining,q.cast.remaining,f)}
    return v
  }
  const times=(p,q)=>q?.id===p.id?{...p,remaining:mix(p.remaining,q.remaining,f)}:p
  return {...a,boss:pose(a.boss,b.boss),players:a.players.map((p,j)=>pose(p,b.players[j])),
    adds:a.adds.map((p,j)=>pose(p,b.adds[j])),zones:a.zones.map((p,j)=>times(p,b.zones[j])),
    bombs:a.bombs.map((p,j)=>times(p,b.bombs[j]))}
}
function stepAt(t,progress){
  position=progress
  srcTime=t
  const idx=t*30+.000001
  const info={room:'',invite:'',online:false,slot:shot.slot,host:shot.slot}
  for(;topTick<=Math.floor(idx);topTick++){
    const {g:state,keys}=track[topTick-low]
    for(const k of keys)if((state.players[shot.slot].cd[k]||0)>(track[topTick-1-low]?.g.players[shot.slot].cd[k]||0)||shot.id==='dodge')hotUntil[k]=t+.22
    pressed.clear()
    hotUntil.forEach((until,i)=>{if(until>t)pressed.add(i)})
    onState(state,info)
  }
  g=smoothState(idx)
  me=g.players[shot.slot]
  loop((t+3)*1000)
  for(const el of document.querySelectorAll('.float')){
    const life=1000*(t-Number(el.dataset.born))
    if(life>860){el.remove();floatingLabels.delete(el);continue}
    const anim=el.getAnimations()[0]
    if(anim){anim.pause();anim.currentTime=Math.max(0,life)}
  }
}
window.loadShot=async data=>{
  shot=data.shot
  low=topTick=data.low
  track=data.track
  document.body.dataset.mode=shot.hud
  document.body.dataset.id=shot.id
  preroll=true
  mountGraphics()
  await document.fonts.ready
  await Promise.all(Array.from(document.images,i=>i.decode().catch(()=>{})))
  for(let t=low;t<shot.from*30-.001;t++)stepAt(t/30,0)
  preroll=false
}
let drawn=-1
window.drawFrame=(f,probe=false)=>{
  // Sparse review frames still step particles, camera, poses and world
  // through the exact elapsed time, suppressing only intermediate draws.
  const advance=i=>stepAt(shot.from+(shot.to-shot.from)*i/shot.n,i/shot.n)
  if(probe&&f>drawn+1){
    preroll=true
    for(let i=drawn+1;i<f;i++)advance(i)
    preroll=false
  }
  advance(f)
  drawGraphics(f/60,(shot.n-f)/60)
  drawn=f
}
