import * as T from 'three'
import { ROLES, nextKnock, predictKnock } from './sim.mjs'
import { painted } from './world.mjs'
import { createBoss, createHero } from './characters.mjs'
import {createHazards} from './assets/hazards.mjs'

const tau=Math.PI*2
const clamp=(x,min=0,max=1)=>Math.max(min,Math.min(max,x))
const palette=Object.values(ROLES)
const ease=x=>1-Math.pow(1-x,3)
const castProgress=c=>c?clamp(1-c.remaining/c.duration):0
const angleDiff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b))

// The same world-space distances as sim.inZone, with an animated leading edge.
// For a radial shove the projected landing, not distance to the caster, sets
// the red/cyan boundary. It matters when the giant is off centre.
const telegraphVertex=`
varying vec2 p;
void main(){
  vec4 w=modelMatrix*vec4(position,1.);
  p=w.xz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`
const telegraphFragment=`
varying vec2 p;
uniform vec2 center,dir;
uniform vec4 dims;
uniform float progress,hit,arena,angle,force,mode,t,delay;
void main(){
  vec2 v=p-center;
  float along=dot(v,dir);
  float side=abs(v.x*dir.y-v.y*dir.x);
  float dist=length(v);
  float edge=min(dims.x-dist,dims.y>0.?dist-dims.y:50.);
  bool line=dims.z>0.;
  if(line) edge=min(dims.z*.5-side,min(along,dims.w-along));
  if(angle>0.) edge=min(dims.x-dist,along*sin(angle)-side*cos(angle));
  edge=min(edge,arena-length(p));
  if(edge<0.) discard;
  float sig=line?along-side*.52:dist;
  float f=fract(sig*.82-t*1.38);
  float stroke=1.-smoothstep(.045,.097,edge);
  float light=1.-smoothstep(.0,.5,edge);
  float hot=smoothstep(.65,1.,progress);
  float stripes=smoothstep(.85,.95,f);
  vec3 amber=vec3(1.,.84,.43);
  vec3 c=mix(vec3(.99,.125,.046),vec3(1.,.54,.08),.23*stripes+.48*hot+.3*light);
  float alpha=.37+.15*hot+.16*stripes+.22*light+.5*stroke;
  if(mode==1.) {
    // Torn rim, to fall away when the boss lands.
    float hazard=step(.5,fract(atan(v.y,v.x)*16.+dist*.43));
    c=mix(vec3(.8,.015,.036),vec3(1.,.36,.085),hazard);
    alpha=.65+.19*hot+.1*hazard;
    float seam=abs(sin(8.*atan(v.y,v.x)+.16*sin(13.*dist)+.11*sin(6.*dist)));
    c+=vec3(.7,.53,.21)*(1.-smoothstep(.04,.12,seam))*progress;
  }else if(mode==2.) {
    float projected=length(p+force*v/max(.001,dist));
    float safe=arena-projected;
    float mark=1.-smoothstep(.048,.12,abs(safe));
    c=mix(vec3(1.,.23,.08),vec3(.1,.89,.88),step(0.,safe));
    alpha=.26+stripes*.23+.13*hot+mark*.6;
    c=mix(c,vec3(.98,1.,.81),mark);
  }else if(mode==3.) {
    // Indirect blasts retain a faint outline until their wave is next.
    c=mix(c,vec3(1.,.64,.21),delay);
    alpha=mix(alpha,.12+.16*stripes+.66*stroke,delay);
  }else if(mode==4.) {
    alpha=.15+.09*hot+.18*stripes+.3*stroke;
  }else if(mode==5.) {
    // Jump proximity and the follow-up shove share a timing cue. Keep the
    // low-damage band far enough inside the *new* rim to survive that shove.
    float near=1.-smoothstep(.0,dims.x,dist);
    float target=dims.x-3.15;
    float safe=1.-smoothstep(.76,.86,abs(dist-(target-.85)));
    alpha=.2+near*.29+.16*stripes+safe*.24;
    c=mix(vec3(1.,.22,.058),vec3(.05,.97,.87),safe);
    c+=vec3(.79,.91,.84)*(1.-smoothstep(.0,.074,abs(dist-target)));
  }else if(mode==6.) {
    float glow=1.-delay;
    c=mix(vec3(.97,.48,.12),vec3(1.,.09,.05),glow);
    alpha=.052+glow*glow*(.32+.17*stripes)+stroke*(.46+.51*glow)+.16*light;
  }else if(mode==7.) {
    c=mix(vec3(.86,.08,.41),vec3(1.,.74,.86),stroke);
    alpha=.38+.19*hot+.14*stripes+.31*stroke;
  }
  c=mix(c,amber,stroke);
  if(hit>0.){
    alpha=hit*(.64+.24*stripes);
    c=mix(vec3(1.,.32,.02),vec3(1.,.96,.67),hit*hit+stroke);
  }
  gl_FragColor=vec4(c,alpha);
}`
function danger(){
  const uniforms={center:{value:new T.Vector2()},dir:{value:new T.Vector2()},dims:{value:new T.Vector4()}}
  for(const key of ['progress','hit','arena','angle','force','mode','t','delay'])uniforms[key]={value:0}
  const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms,
    vertexShader:telegraphVertex,fragmentShader:telegraphFragment})
  const m=new T.Mesh(new T.PlaneGeometry(24,24),mat)
  m.rotation.x=-Math.PI/2;m.position.y=.026
  m.updateZone=(z,key,g,me,t,hit=0)=>{
    const u=mat.uniforms
    u.center.value.set(z.x,z.z)
    u.dir.value.set(Math.sin(z.yaw||0),Math.cos(z.yaw||0))
    const r=key==='leap'&&z.type==='circle'?(g.boss.cast?.nextRadius||g.radius):z.r
    u.dims.value.set(r||0,z.inner||0,z.width||0,z.length||0)
    u.arena.value=g.radius;u.angle.value=z.half||0
    u.progress.value=castProgress(z);u.hit.value=hit;u.t.value=t
    const wave=key==='wave'||key==='recoil'
    u.delay.value=key==='bomb'?clamp((z.remaining-.42)/2.15):clamp((z.remaining-1.5)/1.8)
    u.mode.value=key==='bomb'?6:key==='smash'?7:key==='leap'?(z.type==='ring'?1:5):wave?2:
      key==='vents'?3:['pulse','burst','doom'].includes(key)?4:0
    u.force.value=wave&&!hit?predictKnock(g,me,z).distance:0
    // Restrict fragments to a local quad for simultaneous bombs and vents.
    const small=key==='bomb'||key==='vents'||key==='stars'
    m.position.set(small?z.x:0,.045,small?z.z:0)
    m.scale.setScalar(small?(r+.01)/12:1)
    m.renderOrder=key==='bomb'?1:2
  }
  return m
}

function circle(parent,r,color,opacity,width=.045,a=0,l=tau){
  const m=new T.Mesh(new T.RingGeometry(r-width,r,96,1,a,l),new T.MeshBasicMaterial({color,opacity,transparent:true,depthWrite:false,fog:false,side:T.DoubleSide}))
  m.rotation.x=-Math.PI/2
  m.position.y=.045
  m.renderOrder=2
  parent.add(m)
  return m
}

// Persistent projection arrow for the local player only. The X sits just
// inside the edge instead of following an unreachable endpoint off camera.
function trajectory(scene,world){
  const root=new T.Group()
  scene.add(root)
  const color=new T.MeshBasicMaterial({color:0xffde87,depthWrite:false,depthTest:false,transparent:true,fog:false})
  const shadow=new T.MeshBasicMaterial({color:0x2c0e1a,depthWrite:false,depthTest:false,transparent:true,opacity:.86,fog:false})
  const unit=new T.BoxGeometry(1,.01,1)
  function bar(parent,x,z,w,length,a=0){
    const group=new T.Group()
    for(const mat of [shadow,color]){
      const mesh=new T.Mesh(unit,mat)
      const extra=mat===shadow?.095:0
      mesh.scale.set(w+extra,1,length+extra)
      mesh.renderOrder=mat===shadow?8:9
      group.add(mesh)
    }
    group.position.set(x,0,z);group.rotation.y=a
    parent.add(group)
    return group
  }
  const stem=bar(root,0,0,.115,1)
  const chevrons=[]
  for(let i=0;i<4;i++){
    const unit=new T.Group()
    for(const sign of [-1,1])bar(unit,.2*sign,0,.13,.57,-sign*.87)
    root.add(unit);chevrons.push(unit)
  }
  const cross=new T.Group()
  for(const sign of [-1,1])bar(cross,0,0,.18,1.08,sign*.785)
  root.add(cross)
  const dot=circle(root,.48,0xb1fff4,1,.13)
  dot.renderOrder=9;dot.material.depthTest=false
  return (g,me,t)=>{
    root.visible=false
    if(!me.hp||me.knock||g.prison?.target===me.id||g.phase!=='fight')return
    const k=nextKnock(g,me)
    if(!k||k.distance<.01||g.boss.cast?.key==='siege')return
    const projection=me.x*k.dx+me.z*k.dz
    const edge=Math.sqrt(Math.max(0,projection*projection+g.radius*g.radius-me.x**2-me.z**2))-projection
    let len=k.fall?Math.max(.42,edge-.25):k.distance
    // A fall has no landing on the platform. Keep its warning X visible
    // above the hotbar even when the impact would carry us towards it.
    if(k.fall&&k.dz>0){
      const [x,y]=world.project(me.x+k.dx*len,.1,me.z+k.dz*len)
      const hotbar=document.getElementById('hotbar').getBoundingClientRect()
      const buff=document.getElementById('buff').getBoundingClientRect()
      const hud=buff.width&&x>=buff.left-24&&x<=buff.right+24?buff:hotbar
      const margin=clamp(innerHeight*.036,16,43)
      if(x>=hud.left-margin&&x<=hud.right+margin&&y>hud.top-margin){
        const rim=world.ground(x,hud.top-margin)
        len=Math.max(.6,Math.min(len,(rim.z-me.z)/k.dz))
      }
    }
    root.visible=true
    root.position.set(me.x,.1,me.z)
    root.rotation.y=Math.atan2(k.dx,k.dz)
    color.color.setHex(k.fall?0xffdf80:0x9effef)
    stem.visible=len>1.35
    stem.position.z=(len+.6)*.5;stem.scale.z=Math.max(0,len-1.26)
    cross.position.z=dot.position.z=len
    cross.visible=k.fall;dot.visible=!k.fall
    for(const [i,mesh] of chevrons.entries()){
      const z=1.35+i*2.4+((t*2.9)%2.4)
      mesh.visible=z<len-.5;mesh.position.z=z
    }
    return k
  }
}

function objectiveMeshes(scene){
  const crystal=new T.OctahedronGeometry(1)
  const core=new T.Group(),prison=new T.Group(),mark=new T.Group()
  scene.add(core,prison,mark)
  const gem=(parent,color,scale,opacity=1)=>{
    const material=new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.58,
      flatShading:true,roughness:.3,metalness:.18,transparent:opacity!==1,opacity,depthWrite:opacity===1})
    const m=new T.Mesh(crystal,material);m.scale.set(...scale);parent.add(m);return m
  }
  const sun=gem(core,0xffaa29,[.7,.95,.7])
  const inner=gem(core,0xfff3a2,[.56,.76,.56])
  inner.position.z=.34
  const crown=[]
  for(let i=0;i<6;i++){
    const a=tau*i/6
    const m=gem(core,0xffd052,[.12,.33,.12])
    m.position.set(Math.sin(a)*1.12,Math.cos(a)*1.12,0);m.rotation.z=-a
    crown.push(m)
  }
  const cage=gem(prison,0x794eff,[1.5,2.42,1.5],.47)
  cage.position.y=1.02
  const outline=new T.LineSegments(new T.EdgesGeometry(crystal),new T.LineBasicMaterial({color:0xd0e8ff}))
  cage.add(outline)
  const bolts=[]
  for(let i=0;i<8;i++){
    const ang=tau*i/8
    const pin=gem(prison,i%2?0x5163c9:0xaea6ff,[.27,1.6,.3],.89)
    pin.position.set(Math.sin(ang)*1.02,.47,Math.cos(ang)*1.02)
    pin.rotation.order='YXZ';pin.rotation.y=ang;pin.rotation.x=-.24
    bolts.push(pin)
  }
  const links=circle(prison,1.34,0xffd99e,.9,.075)
  circle(prison,1.5,0xa386ff,.82,.065)
  for(let i=0;i<4;i++)circle(mark,1.5,0xffd3ff,1,.14,i*tau/4,1.25)
  return (g,boss,t)=>{
    const b=g.boss,cast=b.cast
    core.visible=!!b.core&&b.core.hp>0
    if(core.visible){
      core.position.set(b.x+2*Math.sin(b.yaw),3.28+.11*Math.sin(4*t),b.z+2*Math.cos(b.yaw))
      core.rotation.set(-.18,boss.root.rotation.y,.45*t,'YXZ')
      sun.rotation.y=inner.rotation.y=t*2
      const flash=1+.14*Math.sin(t*8)
      for(const m of crown)m.scale.y=.29*flash
      sun.material.emissiveIntensity=flash*.88
    }
    mark.visible=cast?.key==='chain'&&Number.isInteger(cast.target)
    if(mark.visible){
      const p=g.players[cast.target]
      mark.position.set(p.x,.055,p.z)
      mark.rotation.y=t*2.2;mark.scale.setScalar(1.1-.38*castProgress(cast))
    }
    prison.visible=!!g.prison
    if(g.prison){
      prison.position.set(g.prison.x,0,g.prison.z)
      cage.rotation.y=t*.42
      links.position.y=.28+1.88*(.5+.5*Math.sin(t*3))
      bolts.forEach((m,i)=>{m.scale.y=1.5+.24*Math.sin(4*t+i)})
    }
  }
}

function vents(scene) {
  const labels=[1,2,3].map(i=>painted(128,c=>{
    c.beginPath();c.arc(64,64,54,0,tau)
    c.fillStyle='#2a1220';c.fill();c.strokeStyle='#ffe8a3';c.lineWidth=7;c.stroke()
    c.font='bold 84px Georgia';c.textAlign='center';c.fillStyle='#fff0bc';c.fillText(String(i),64,92)
  }))
  const pool=[]
  const rock=new T.DodecahedronGeometry(.45,0)
  function make(){
    const group=new T.Group()
    const mat=new T.MeshStandardMaterial({color:0x491b28,flatShading:true,emissive:0xff4100})
    const stone=new T.Mesh(rock,mat)
    const mark=new T.Sprite(new T.SpriteMaterial({depthWrite:false,fog:false}))
    mark.scale.setScalar(.88)
    group.add(stone,mark)
    scene.add(group)
    return {group,stone,mark}
  }
  return (g,t)=>{
    let n=0
    if(g.boss.cast?.key==='vents'){
      for(const z of g.zones) {
        if(!z.wave)continue
        const {group,stone,mark}=pool[n]??(pool[n]=make())
        n++
        group.visible=true
        group.position.set(z.x,0,z.z)
        const hot=1-clamp(z.remaining/1.5)
        stone.rotation.set(t*.93,t*.5,z.x)
        stone.position.y=.32+.07*Math.sin(t*5+z.id)+hot*.44
        stone.material.emissiveIntensity=.05+hot*1.55
        mark.position.y=stone.position.y+.84
        mark.material.map=labels[z.wave-1]
        mark.material.opacity=.8+.2*hot
      }
    }
    while(n<pool.length)pool[n++].group.visible=false
  }
}

// Sample actual hand sockets, not a screen-space arc. The ribbon length is
// measured in seconds so the same cut has the same trail at 30 and 144 Hz.
function motionTrail(scene,hand,tint) {
  const geometry=new T.BufferGeometry(),length=28,attr=new T.BufferAttribute(new Float32Array(length*6),3)
  const fade=new T.BufferAttribute(new Float32Array(length*2),1),indices=[]
  for(let i=0;i<length-1;i++)indices.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)
  geometry.setAttribute('position',attr);geometry.setAttribute('intensity',fade);geometry.setIndex(indices)
  const shader=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
    uniforms:{tint:{value:new T.Color(tint)}},
    vertexShader:`attribute float intensity; varying float v;
      void main(){v=intensity;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform vec3 tint;varying float v;
      void main(){gl_FragColor=vec4(mix(tint,vec3(1.),v*v*.85),v*.86);}`})
  const blade=new T.Mesh(geometry,shader)
  blade.frustumCulled=false;blade.visible=false;blade.renderOrder=4;scene.add(blade)
  const points=Array.from({length},()=>({a:new T.Vector3(),b:new T.Vector3(),stamp:0}))
  let n=0
  return (t,on,power)=>{
    const hold=power?.172:.109
    while(n&&t-points[n-1].stamp>hold)n--
    if(on){
      const v=points.pop()
      hand.grip.getWorldPosition(v.a)
      hand.tip.getWorldPosition(v.b)
      v.a.lerp(v.b,.19)
      v.stamp=t
      if(n&&v.a.distanceToSquared(points[0].a)>6.25)n=0
      points.unshift(v);n=Math.min(length,n+1)
    }
    blade.visible=n>1
    if(!blade.visible)return
    for(let i=0;i<n;i++){
      const {a,b,stamp}=points[i],k=1-(t-stamp)/hold
      attr.setXYZ(i*2,a.x,a.y,a.z);attr.setXYZ(i*2+1,b.x,b.y,b.z)
      fade.setX(i*2,k*.15);fade.setX(i*2+1,k)
    }
    attr.needsUpdate=fade.needsUpdate=true
    geometry.setDrawRange(0,6*(n-1))
  }
}

export function createFX(world,floating) {
  const scene=world.scene
  const boss=createBoss()
  const heroes=Object.keys(ROLES).map(createHero)
  const strikes=[],warnings=[],bursts=[],delayed=[]
  const actors=[...heroes,boss]
  const forecast=trajectory(scene,world)
  const updateObjectives=objectiveMeshes(scene)
  const updateVents=vents(scene)
  const groundTex=painted(128,ctx=>{
    const grad=ctx.createRadialGradient(64,64,3,64,64,64)
    grad.addColorStop(0,'#000000c9');grad.addColorStop(.52,'#00000088');grad.addColorStop(1,'#00000000')
    ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
  })
  const gems=new T.OctahedronGeometry(.085)
  const hazards=createHazards(scene,groundTex)
  const barrier=new T.SphereGeometry(1.27,20,12)
  for(const [i,a] of actors.entries()){
    scene.add(a.root)
    Object.assign(a,{attack:0,hit:0,stride:0,speed:0,moveYaw:0,skill:-1,span:.48,fall:null,impactKey:'',ko:0,trail:0})
    a.floor=new T.Group()
    scene.add(a.floor)
    const size=i===4?6.8:2.26
    const contact=new T.Mesh(new T.PlaneGeometry(size,size*.8),new T.MeshBasicMaterial({map:groundTex,transparent:true,depthWrite:false}))
    contact.rotation.x=-Math.PI/2;contact.position.y=.018
    a.floor.add(contact)
    const color=i===4?0xff713a:palette[i].color
    a.ring=circle(a.floor,i===4?2.69:.81,color,.89,i===4?.05:.065)
    if(i<4){
      a.trails=a.hands.slice(0,i===2?2:1).map(h=>motionTrail(scene,h,palette[i].color))
      a.roll=0;a.wasKnocked=false;a.lastFoot=0
      a.aura=new T.Mesh(barrier,new T.ShaderMaterial({uniforms:{t:{value:0},anchor:{value:0}},transparent:true,depthWrite:false,side:T.FrontSide,
        vertexShader:`varying vec3 n,eye;void main(){vec4 v=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;eye=-v.xyz;gl_Position=projectionMatrix*v;}`,
        fragmentShader:`varying vec3 n,eye;uniform float t,anchor;void main(){float f=pow(1.-max(0.,dot(normalize(n),normalize(eye))),2.); gl_FragColor=vec4(mix(vec3(.48,.91,1.),vec3(1.,.75,.32),anchor),.05+.83*f+.035*sin(t*7.));}`}))
      a.aura.position.y=1.02
      a.floor.add(a.aura)
    }
  }
  boss.root.scale.setScalar(1.12)
  const highlight=new T.Group()
  scene.add(highlight)
  for(let j=0;j<4;j++){
    const marker=circle(highlight,1.01,0xffe5a3,.94,.064,j*tau/4,1.17)
    marker.renderOrder=6
    marker.material.depthTest=false
  }
  const fallGuide=new T.Group()
  scene.add(fallGuide)
  const orbital=[]
  for(let j=0;j<6;j++){
    const stroke=circle(fallGuide,2.5,0xffeba0,.93,.105,j*tau/6,.77)
    stroke.renderOrder=4
    orbital.push(stroke)
  }
  const iris=circle(fallGuide,1.97,0xff932d,.61,1.97)
  iris.renderOrder=3
  const destination=new T.Group()
  circle(destination,.46,0xfff4c1,.9)
  circle(destination,.16,0xfff4c1,.9,.15)
  scene.add(destination)
  function temporary(mesh,duration,update,shared=false){
    scene.add(mesh)
    bursts.push({mesh,duration,life:0,update,shared})
  }
  function pulse(x,z,r,color,span=.45){
    const wave=circle(scene,1,color,1,.032)
    wave.position.set(x,.1,z)
    temporary(wave,span,k=>{wave.scale.setScalar(.35+r*ease(k));wave.material.opacity=1-k})
  }
  // A rolling curtain of stone dust follows the leading edge of a shock.
  // Its height decays before the next telegraph so the floor stays readable.
  function fracture(x,z,r,large){
    const count=large?54:30
    const inst=new T.InstancedMesh(basalt,new T.MeshStandardMaterial({
      flatShading:true,roughness:.86,emissive:0xff560c}),count)
    inst.frustumCulled=false
    const obj=new T.Object3D()
    const parts=Array.from({length:count},(_,i)=>{
      const angle=(i+.38*Math.random())*tau/count
      inst.setColorAt(i,new T.Color(i%3===1?0x514658:0x483032))
      return [Math.sin(angle),Math.cos(angle),.54+Math.random()*.71,Math.random()*.2]
    })
    temporary(inst,large?.85:.62,k=>{
      inst.material.emissiveIntensity=.68*(1-k)
      parts.forEach(([dx,dz,v,delay],i)=>{
        const u=clamp((k-delay)/(1-delay)),d=(r-1)*(1-(1-u)**2)+1
        const px=x+dx*d,pz=z+dz*d
        const h=Math.sin(Math.PI*u)*(large?1.46:.77)*v
        obj.position.set(px,h*.32,pz)
        obj.scale.set(h*.56,h*1.22,h*.62)
        if(Math.hypot(px,pz)>arenaRadius)obj.scale.setScalar(0)
        obj.rotation.set(dx*u*3,i+u,dz*u*3)
        obj.updateMatrix()
        inst.setMatrixAt(i,obj.matrix)
      })
      inst.instanceMatrix.needsUpdate=true
    },true)
  }
  const basalt=new T.DodecahedronGeometry(.34)
  function debris(x,z,power){
    const shards=new T.InstancedMesh(basalt,new T.MeshStandardMaterial({
      flatShading:true,roughness:.88,emissive:0xff440f}),18)
    const tmp=new T.Object3D()
    shards.frustumCulled=false
    const parts=Array.from({length:18},(_,i)=>{
      const yaw=tau*i/18+Math.random()*.25, v=power*(.8+Math.random()*2.9)
      shards.setColorAt(i,new T.Color(i%3===1?0x826057:0x352135))
      return [Math.sin(yaw)*v,Math.cos(yaw)*v,1.4+Math.random()*5.7,.36+Math.random()*.75]
    })
    temporary(shards,.94,k=>{
      shards.material.emissiveIntensity=Math.max(0,1.11-k*2.33)
      parts.forEach(([vx,vz,vy,s],i)=>{
        const height=.7+vy*k-10.5*k*k
        tmp.position.set(x+k*vx,height,z+k*vz)
        tmp.rotation.set(i+7*k,3*k,i-6*k)
        tmp.scale.setScalar(Math.min(.88,Math.max(0,height*1.35))*s)
        tmp.updateMatrix();shards.setMatrixAt(i,tmp.matrix)
      })
      shards.instanceMatrix.needsUpdate=true
    },true)
  }
  function flick(x,y,z,color,count=6,power=1){
    // All fragments in a single draw, even for a large blast.
    const inst=new T.InstancedMesh(gems,new T.MeshBasicMaterial({color,transparent:true,depthWrite:false}),count)
    const obj=new T.Object3D()
    const list=Array.from({length:count},()=>{
      const a=Math.random()*tau,v=(.5+1.2*Math.random())*power
      return [Math.sin(a)*v,Math.cos(a)*v,Math.random()*2.3+.52]
    })
    inst.frustumCulled=false
    inst.position.set(x,y,z)
    temporary(inst,.32+.14*power,k=>{
      list.forEach(([dx,dz,dy],i)=>{
        obj.position.set(dx*k,(dy*k-1.72*k*k)*power,dz*k)
        obj.scale.set(.73,2.1,.73).multiplyScalar(power*(1-k))
        obj.rotation.set(i+k*5,i*k,i*.7)
        obj.updateMatrix()
        inst.setMatrixAt(i,obj.matrix)
      })
      inst.instanceMatrix.needsUpdate=true
    },true)
  }
  function glowBolt(start,end,color,power){
    const endPoint=end.clone()
    const delta=endPoint.clone().sub(start),range=delta.length()
    const beam=new T.Mesh(new T.CylinderGeometry(.025,.095*power,1,6),new T.MeshBasicMaterial({color,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
    beam.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize())
    temporary(beam,.21,k=>{
      const a=Math.min(1,k*1.6),b=Math.max(0,(k-.4)/.6)
      beam.position.copy(start).lerp(endPoint,(a+b)*.5)
      beam.scale.y=Math.max(.0001,(a-b)*range)
      beam.material.opacity=.97-k*.45
    })
  }
  function slash(e,end,color,power,mirror){
    const heading=Math.atan2(end.x-e.x,end.z-e.z)
    const arc=new T.Mesh(new T.RingGeometry(1,1.16,36,1,-1.02,2.04),new T.MeshBasicMaterial({
      color,transparent:true,opacity:.95,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending
    }))
    const start=new T.Vector3(e.x,1.24,e.z)
    temporary(arc,.265,k=>{
      const s=ease(k)
      arc.position.lerpVectors(start,end,s*.89)
      arc.rotation.set(-Math.PI*.5+.22,heading-Math.PI*.5,(k-.5)*mirror*.71,'YXZ')
      arc.rotateX(mirror*.48)
      arc.scale.setScalar(power*(.5+.93*s))
      arc.material.opacity=.92*(1-k*k)
    })
  }
  function heroStrike(e,slot){
    const {x,z,player,skill}=e,role=palette[player]
    const small=['prison','add','bomb'].includes(e.to),core=e.to==='core'
    const target=new T.Vector3(e.tx,small?1.36:core?3.2:2.16,e.tz)
    if(!small){
      const angle=Math.atan2(x-e.tx,z-e.tz)
      target.x+=1.5*Math.sin(angle);target.z+=1.5*Math.cos(angle)
    }
    const strong=skill===3,scale=strong?1.6:skill>0?1.18:1
    if(player===0||player===2){
      slash(e,target,role.color,scale,player===0?1:-1)
      if(skill===1||strong)delayed.push({delay:player===2?.155:.055,run:()=>slash(e,target,0xffedba,scale*.85,player===0?-1:1)})
    }else{
      glowBolt(heroes[player].hands[0].tip.getWorldPosition(new T.Vector3()),target,role.color,scale)
      if(strong)glowBolt(target.clone().add(new T.Vector3(.5,5.2,-.35)),target,0xffda81,2.4)
    }
    if(!small)boss.hit=.7
    flick(target.x,target.y,target.z,strong?0xffe078:role.color,strong?15:5,scale)
    if(player===slot||strong)floating(target.x,target.y+(small?2.16:1.1),target.z,e.amount,strong?'#ffda66':'#fff4d5',strong,player===slot)
    if(strong){pulse(e.tx,e.tz,4.4,0xffdb6d);shake=Math.max(shake,.13)}
  }
  function release(b){
    scene.remove(b.mesh)
    if(!b.shared)b.mesh.geometry.dispose()
    if(b.mesh.isInstancedMesh)b.mesh.dispose()
    b.mesh.material.dispose()
  }
  function reset(){
    bursts.forEach(release)
    bursts.length=strikes.length=delayed.length=0
    for(const a of actors)Object.assign(a,{attack:0,hit:0,fall:null,ko:0,speed:0,impactKey:'',roll:0,wasKnocked:false})
    shake=red=0
  }
  let shake=0,red=0
  function event(e,slot){
    const {x,z,target,player,skill}=e
    hazards.event(e)
    if(['attack','heal','shield'].includes(e.type)){
      const actor=heroes[player]
      if(actor.attack<(actor.skill===3?.18:.52)||skill>=actor.skill){
        actor.skill=skill;actor.attack=1;actor.span=skill===3?.87:skill>0?.635:.48
      }
    }
    switch(e.type){
      case 'attack':
        delayed.push({delay:skill===3?.251:skill>0?.173:.119,run:()=>heroStrike(e,slot)})
        break
      case 'heal':
        pulse(x,z,1.6,0x83ffb8)
        flick(x,.35,z,0x9bffa9)
        floating(x,2.73,z,'+'+e.amount,'#7dffbf',false,slot===target||slot===player)
        break
      case 'shield':pulse(x,z,1.8,0x81eaff);break
      case 'dash':
        heroes[player].roll=1
        heroes[player].rollYaw=null
        pulse(x,z,1.25,0xe4f7ff,.26)
        break
      case 'hit':
        if(!boss.attack&&!boss.casting){boss.attack=1;boss.impactKey='jab';boss.span=.48}
        heroes[target].hit=1
        flick(x,1.2,z,0xff7843)
        floating(x,2.82,z,'−'+e.amount,'#ffa889',target===slot,target===slot)
        if(slot===target)red=1
        break
      case 'knock':
        heroes[target].knockYaw=Math.atan2(e.dx,e.dz)
        heroes[target].trail=0
        pulse(x,z,1.2,0xffdc88,.28)
        break
      case 'land':pulse(x,z,1.54,0xffbb5a,.36);flick(x,.22,z,0xffb052,8,1.22);break
      case 'summon':
        pulse(x,z,2.26,0xd97aff,.56);flick(x,.52,z,0xff8946,24,2.1)
        boss.attack=1;boss.span=.64;boss.impactKey='twins'
        break
      case 'blast':
        shake=Math.max(shake,e.zone.siege?.4:.23)
        pulse(x,z,e.zone.r,0xffb151,.39)
        strikes.push({zone:e.zone,key:'bomb',life:.32})
        debris(x,z,1.08)
        flick(x,.76,z,0xffba48,24,1.75)
        break
      case 'smash':
        shake=Math.max(shake,.18)
        strikes.push({zone:e.zone,key:'smash',life:.32})
        for(let j=1;j<=5;j++){
          const dx=x+Math.sin(e.zone.yaw)*j*1.62,dz=z+Math.cos(e.zone.yaw)*j*1.62
          if(Math.hypot(dx,dz)<arenaRadius)delayed.push({delay:j*.029,run:()=>flick(dx,.26,dz,0xff977c,8,.85)})
        }
        break
      case 'shatter':case 'disarm':
        debris(x,z,1.21)
        flick(x,.78,z,e.type==='disarm'?0x81ffea:0xff8431,21,1.43)
        pulse(x,z,2.68,e.type==='disarm'?0x63ffdb:0xf44f20,.53)
        break
      case 'impact':{
        const big=e.key==='leap'||e.key==='burst'
        boss.attack=1;boss.impactKey=e.key;boss.span=big?.76:e.key==='pulse'?.36:.48
        shake=Math.max(shake,big?.63:e.key==='pulse'?.19:.28)
        strikes.push({zone:e.zone,key:e.key,life:.32})
        if(e.zone.type==='line'){
          const a=e.zone.yaw
          for(let j=1;j<=5;j++){
            const dx=x+Math.sin(a)*j*2,dz=z+Math.cos(a)*j*2
            if(Math.hypot(dx,dz)<arenaRadius)delayed.push({delay:j*.026,run:()=>flick(dx,.15,dz,0xffb04d,7,.77)})
          }
        }else if(e.zone.type!=='ring'){
          if(big||e.key==='recoil'||e.key==='wave'){
            fracture(x,z,e.key==='leap'?e.zone.r/.68:arenaRadius,big)
          }
          pulse(x,z,Math.min(arenaRadius,e.zone.r),0xffce59,big?.64:.42)
          flick(x,.1,z,0xffbd59,big?42:12,big?2.6:1.45)
        }
        break
      }
      case 'stage':shake=.19;pulse(x,z,arenaRadius,0xff972d,.9);break
      case 'chain':flick(x,.32,z,0xbd91ff,20,1.5);break
      case 'break':pulse(x,z,3.2,0x8aebff,.63);flick(x,1.1,z,0xdfefff,30,1.6);break
      case 'core':if(e.broken){flick(x,3,z,0xffb74c,45,2);pulse(x,z,5,0xffec87)}break
      case 'revive':pulse(x,z,2.5,0xfff8c1);flick(x,.25,z,0xffefaf,17);break
      case 'down':
        if(e.fall)heroes[target].fall={time:0,x,z,yaw:Math.atan2(x,z)}
        break
    }
  }
  let placed=false,wasLobby=true,arenaRadius=12
  function frame(t,dt,g,slot,goal){
    const lobby=g.phase==='lobby'
    const me=g.players[slot],b=g.boss,c=b.cast,leap=c?.key==='leap'?castProgress(c):null
    arenaRadius=g.radius
    if(lobby&&!wasLobby){reset();placed=false}
    wasLobby=lobby
    world.frame(t,dt,!lobby,me,shake,b.stage,g.radius,leap)
    fallGuide.visible=leap!==null&&leap>.15
    if(fallGuide.visible){
      fallGuide.rotation.y=t*1.69
      fallGuide.scale.setScalar(1.72-.85*leap)
      iris.material.opacity=.1+.25*leap+.06*Math.sin(32*t)
      for(const m of orbital)m.material.opacity=.46+.44*leap
    }
    shake=Math.max(0,shake-dt*1.54)
    red=Math.max(0,red-dt*2.4)
    const smooth=placed?1-Math.exp(-dt*25):1
    for(const [i,a] of actors.entries()){
      const isBoss=i===4,p=isBoss?b:g.players[i]
      const pos=a.root.position,rot=a.root.rotation
      const revived=!!p.hp&&a.ko>0
      if(p.hp){a.fall=null;a.ko=0}else a.ko+=dt
      if(p.fell&&!a.fall)a.fall={x:p.x,z:p.z,time:1,yaw:0}
      const dx=p.x-pos.x,dz=p.z-pos.z
      const k=revived?1:smooth
      pos.x+=dx*k;pos.z+=dz*k
      const knock=p.knockDuration?p.knock/p.knockDuration:0
      const lift=knock?Math.sin(knock*Math.PI)*.83:0
      if(a.fall){
        const f=a.fall
        f.time+=dt
        const d=clamp(f.time/.82)
        pos.x=f.x+Math.sin(f.yaw)*ease(d)*2.1
        pos.z=f.z+Math.cos(f.yaw)*ease(d)*2.1
        pos.y=.52+1.65*d-15*d*d
      }else if(isBoss){
        pos.y+=((b.airborne||0)*10-pos.y)*k
        if(!b.airborne)pos.y=0
      }else pos.y=lift
      a.root.visible=!a.fall||a.fall.time<.8
      a.floor.position.set(pos.x,0,pos.z)
      a.floor.visible=!a.fall&&(!isBoss||!b.airborne)
      const turn=angleDiff(p.yaw,rot.y)
      rot.y+=turn*smooth*.82
      if(!placed||revived)rot.y=p.yaw
      a.ring.visible=!!p.hp
      a.attack=Math.max(0,a.attack-dt/a.span)
      a.hit=Math.max(0,a.hit-dt/.2)
      if(isBoss){
        a.casting=!!c
        const prog=c?.key==='pulse'?castProgress(g.zones[0]):castProgress(c)
        a.update(t,dt,{attack:a.attack,hit:a.hit,casting:!!c,stage:b.stage,dead:!b.hp,
          castKey:c?.key||'',impactKey:a.attack?a.impactKey:'',progress:prog,hitIndex:c?.resolved,
          airborne:b.airborne,exposed:!!b.core?.hp})
        continue
      }
      const travel=Math.hypot(dx,dz)*k
      if(a.wasKnocked&&!knock&&p.hp){
        pulse(pos.x,pos.z,.94,0xffce8e,.235);flick(pos.x,.17,pos.z,0xe1c390,5,.54)
      }
      a.wasKnocked=!!knock
      if(!p.hp||p.trapped||knock)a.roll=0
      if(a.roll&&a.rollYaw==null)a.rollYaw=Math.atan2(p.dx,p.dz)
      a.roll=Math.max(0,a.roll-dt/.29)
      const running=p.moving&&!knock&&!a.roll&&p.hp&&!p.trapped
      if(running&&travel>.001){
        const relative=angleDiff(Math.atan2(dx,dz),rot.y)
        a.moveYaw+=angleDiff(relative,a.moveYaw)*(a.speed<.12?1:1-Math.exp(-dt*15))
        a.stride+=Math.min(travel,dt*8)
        if(a.lastFoot!==Math.floor(a.stride/1.02)){
          a.lastFoot=Math.floor(a.stride/1.02)
          if(i===slot)flick(pos.x,.055,pos.z,0xffd197,2,.25)
        }
      }
      a.speed+=((running?1:0)-a.speed)*(1-Math.exp(-dt*18))
      if(knock||p.dash){
        a.trail-=dt
        if(a.trail<=0){
          flick(pos.x,.3+pos.y,pos.z,knock?0xffc586:palette[i].color,4,.67)
          a.trail=.062
        }
      }
      a.update(t+i*.32,dt,{attack:a.attack,hit:a.hit,dead:!p.hp,moving:!!running,
        dodge:a.roll,dodgeYaw:(a.rollYaw||0)-rot.y,turn:turn*3,
        brace:!!c&&['wave','recoil','leap','burst','pulse'].includes(c.key)&&(g.zones[0]?.remaining||c.remaining)<.62,
        knock,knockYaw:(a.knockYaw??Math.atan2(p.dx,p.dz))-rot.y,trapped:p.trapped,
        skill:a.skill,stride:a.stride,speed:a.speed,moveYaw:a.moveYaw})
      for(const [index,trail] of a.trails.entries()){
        const arc=a.skill===3||a.skill===1
        const sweep=a.attack<.83&&a.attack>(arc?.16:.31)
        const swing=i===2?(arc||index===0):i===0?a.skill!==1&&a.skill!==2:a.skill>=0
        trail(t,!!p.hp&&!a.roll&&!knock&&!p.trapped&&swing&&sweep,a.skill===3)
      }
      a.aura.material.uniforms.t.value=t
      a.aura.material.uniforms.anchor.value=p.anchor>0?1:0
      a.aura.visible=(p.shield>0||p.invuln>0||p.anchor>0)&&p.hp>0
      if(i===slot){highlight.position.copy(a.floor.position);highlight.visible=!!p.hp}
    }
    placed=true
    highlight.rotation.y=t*.85
    destination.visible=!!goal
    if(goal){destination.position.set(goal.x,0,goal.z);destination.scale.setScalar(.98+.12*Math.sin(t*8))}
    for(let i=delayed.length-1;i>=0;i--){
      const item=delayed[i];item.delay-=dt
      if(item.delay<=0){item.run();delayed.splice(i,1)}
    }
    for(let i=bursts.length-1;i>=0;i--){
      const b=bursts[i]
      b.life+=dt
      if(b.life>=b.duration){release(b);bursts.splice(i,1)}
      else b.update(b.life/b.duration)
    }
    let n=0
    const show=(z,key,hit)=>{
      if(!warnings[n]){warnings[n]=danger();scene.add(warnings[n])}
      warnings[n].visible=true
      warnings[n++].updateZone(z,key,g,me,t,hit)
    }
    for(const z of g.zones)show(z,c?.key,0)
    for(const z of g.bombs)if(z.delay<=0)show(z,'bomb',0)
    for(const a of g.adds)if(a.cast)show(a.cast,'smash',0)
    for(let i=strikes.length-1;i>=0;i--){
      const item=strikes[i]
      item.life-=dt
      if(item.life>0)show(item.zone,item.key,item.life/.32)
      else strikes.splice(i,1)
    }
    while(n<warnings.length)warnings[n++].visible=false
    updateObjectives(g,boss,t)
    hazards.frame(g,me,t,dt)
    updateVents(g,t)
    const projected=forecast(g,me,t)
    world.render()
    return {red,projected}
  }
  return {frame,event,heroes}
}
