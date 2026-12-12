import * as T from 'three'
import { createWarden } from '../characters.mjs'
import { targetFor } from '../sim.mjs'
import { painted } from '../world.mjs'

const tau=Math.PI*2
const sat=x=>Math.max(0,Math.min(1,x))
const heading=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b))

// Per-face coordinates carve hot seams into a rough shelled polyhedron.
// The shell expands and the seams brighten with the actual fuse clock.
function boulder(){
  const geo=new T.DodecahedronGeometry(.89,0)
  const p=geo.attributes.position
  const bary=new Float32Array(p.count*3)
  for(let i=0;i<p.count;i++){
    const k=1+.165*Math.sin(18*p.getX(i)+8*p.getZ(i))*Math.cos(p.getY(i)*6)
    p.setXYZ(i,p.getX(i)*k,p.getY(i)*k,p.getZ(i)*k)
    bary[i*3+i%3]=1
  }
  geo.computeVertexNormals()
  geo.setAttribute('corner',new T.BufferAttribute(bary,3))
  return geo
}
function shell(){
  return new T.ShaderMaterial({
    uniforms:{hot:{value:0},gold:{value:0},time:{value:0}},
    vertexShader:`attribute vec3 corner;varying vec3 v,n,pos;
      void main(){v=corner;n=normal;pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 v,n,pos;uniform float hot,gold,time;
      void main(){
        vec3 crag=v+.029*sin(pos.zxy*23.+sin(pos.yzx*37.));
        float line=min(crag.x,min(crag.y,crag.z));
        float side=max(dot(n,normalize(vec3(-.4,.85,.47))),0.);
        float pulse=sin(time+pos.x*3.+pos.y*2.+pos.z);
        float cut=(.013+.046*hot+.015*pulse)*(1.+.3*n.y);
        vec3 core=mix(vec3(1.,.28,.015),vec3(1.,.96,.39),.58*gold+.42*hot);
        vec3 rock=mix(vec3(.124,.083,.139),vec3(.45,.39,.46),side);
        rock+=vec3(.37,.17,.012)*gold+vec3(.48,.076,.007)*hot*hot;
        vec3 c=mix(rock,core,1.-smoothstep(cut,cut+.015,line));
        c+=core*(1.-smoothstep(.0,.14,line))*.3+.06*side*side;
        gl_FragColor=vec4(c,1.);
      }`
  })
}
function groundRing(root,r,w,color){
  const mesh=new T.Mesh(new T.RingGeometry(r-w,r,64),new T.MeshBasicMaterial({color,
    transparent:true,opacity:.95,depthWrite:false,fog:false}))
  mesh.rotation.x=-Math.PI/2
  mesh.position.y=.079
  mesh.renderOrder=3
  root.add(mesh)
  return mesh
}
function nameplate(i){
  return painted(128,c=>{
    c.translate(64,64)
    c.rotate(Math.PI/4);c.fillStyle='#301520'
    c.beginPath();c.roundRect(-40,-40,80,80,9);c.fill()
    c.strokeStyle='#ffe4a8';c.lineWidth=6;c.stroke()
    c.rotate(-Math.PI/4);c.fillStyle='#fff5d3';c.textAlign='center'
    c.font='bold 69px Georgia';c.fillText(String(i),0,23)
  })
}
function lavaPool(){
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{time:{value:0},fade:{value:1}},
    vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 p;uniform float time,fade;
      void main(){
        float d=length(p),a=atan(p.x,p.y);
        float st=sin(12.*a+.5*time)*.02+sin(7.*a+time)*.04;
        float lines=abs(sin(p.x*16.+time*.45)+cos(p.y*11.-time*.7)+sin(25.*d+time));
        vec3 rock=mix(vec3(.19,.04,.095),vec3(.85,.15,.023),smoothstep(.3,1.7,lines));
        vec3 c=mix(rock,vec3(1.,.62,.05),1.-smoothstep(.008,.092,lines));
        c+=vec3(.96,.31,.05)*smoothstep(.76,.98,d);
        float alpha=1.-smoothstep(.9+st,1.+st,d);
        gl_FragColor=vec4(c,fade*alpha*.9);
      }`
  })
  const mesh=new T.Mesh(new T.PlaneGeometry(2.1,2.1),mat)
  mesh.rotation.x=-Math.PI/2;mesh.renderOrder=1
  return mesh
}

export function createHazards(scene,contactMap){
  const stone=boulder(),labels=[1,2,3,4,5].map(nameplate),boulders=[],pools=[]
  const gap=new T.Group()
  const hole=groundRing(gap,1.78,.12,0x98fff1)
  const well=groundRing(gap,1.77,1.77,0x26e5bb)
  const guide=groundRing(gap,1.74,.056,0xe2fffb)
  scene.add(gap)
  const glowMap=painted(64,c=>{
    const g=c.createRadialGradient(32,32,1,32,32,32)
    g.addColorStop(0,'#ffffffff');g.addColorStop(.42,'#ffffff4b');g.addColorStop(1,'#ffffff00')
    c.fillStyle=g;c.fillRect(0,0,64,64)
  })
  function shadow(parent,size){
    const m=new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshBasicMaterial({transparent:true,map:contactMap,depthWrite:false}))
    m.rotation.x=-Math.PI/2;m.position.y=.027;parent.add(m)
    return m
  }
  function makeBomb(){
    const root=new T.Group()
    scene.add(root)
    const body=new T.Mesh(stone,shell())
    body.castShadow=true
    const label=new T.Sprite(new T.SpriteMaterial({map:labels[0],transparent:true,depthWrite:false,fog:false}))
    const glow=new T.Sprite(new T.SpriteMaterial({map:glowMap,blending:T.AdditiveBlending,depthWrite:false,color:0xff630a}))
    const rune=groundRing(root,.99,.088,0xffb041)
    const fuse=groundRing(root,1.15,.082,0xfff7c6)
    const trail=new T.Mesh(new T.ConeGeometry(.7,1,8),new T.MeshBasicMaterial({color:0xffbb39,transparent:true,depthWrite:false,opacity:.75,blending:T.AdditiveBlending}))
    root.add(body,label,glow,trail)
    return {root,body,label,rune,fuse,glow,trail,shade:shadow(root,2.3)}
  }
  const wardens=[-1,1].map(sign=>{
    const rig=createWarden(sign),base=new T.Group()
    scene.add(rig.root,base)
    shadow(base,3.9)
    const rim=groundRing(base,1.28,.105,0xff6639)
    return {...rig,sign,base,rim,impact:0,hit:0}
  })
  function event(e){
    if(e.type==='smash'||(e.type==='attack'&&e.to==='add')){
      const actor=wardens.find(a=>a.id===(e.add??e.mark))
      if(actor)actor[e.type==='smash'?'impact':'hit']=1
    }
  }
  function frame(g,me,t,dt){
    const aim=targetFor(g,me)
    let n=0
    for(const z of g.bombs){
      if(z.delay>0)continue
      const a=boulders[n]??(boulders[n]=makeBomb());n++
      const {root,body,rune,fuse,trail,glow,label,shade}=a
      root.visible=true
      root.position.set(z.x,0,z.z)
      const lift=1-sat(z.flight/.59),height=11*(1-lift*lift)
      const urgency=sat(1-z.remaining/2.65)
      const tick=Math.sin(t*(5+11*urgency)+z.wave)
      const attackable=z.weak
      const size=(attackable?1.32:1)+urgency*(.12+.05*tick)
      body.scale.setScalar(size)
      body.position.y=.72*size+height
      body.rotation.set(z.x+lift*2,.67*z.z+lift*2.75,urgency*tick*.064)
      const u=body.material.uniforms
      u.hot.value=urgency;u.gold.value=Number(attackable);u.time.value=t*5
      glow.position.y=body.position.y+.33
      glow.scale.setScalar(size*(3.4+urgency))
      glow.material.color.setHex(attackable?0xffde52:0xff5605)
      glow.material.opacity=.12+urgency*.58+(attackable?.34:0)
      trail.visible=!z.landed
      trail.scale.y=height*.75+.5
      trail.position.y=body.position.y+trail.scale.y*.5
      shade.material.opacity=.42+.51*lift
      rune.scale.setScalar(size)
      rune.material.color.setHex(attackable?0xffdb39:0xff5314)
      fuse.scale.setScalar(size)
      fuse.geometry.setDrawRange(0,6*Math.ceil(64*z.remaining/z.duration))
      label.visible=z.landed&&!z.siege
      label.position.y=1.25*size+.68
      label.scale.setScalar(1.04+.19*urgency)
      label.material.map=labels[z.wave-1]
      label.material.color.setHex(urgency>.45?0xffaa66:0xffffff)
    }
    while(n<boulders.length)boulders[n++].root.visible=false
    gap.visible=!!g.gap
    if(g.gap){
      gap.position.set(g.gap.x,.024,g.gap.z)
      hole.material.opacity=.87+.13*Math.cos(t*10)
      well.material.opacity=.28+.07*Math.sin(t*7)
      guide.scale.setScalar(1-(t*.95%1)*.7)
    }
    for(const actor of wardens){
      const add=g.adds.find(a=>a.sign===actor.sign)
      actor.base.visible=actor.root.visible=!!add
      if(!add){actor.id=null;continue}
      const {root,base,rim}=actor
      const fresh=actor.id!==add.id
      if(fresh){actor.id=add.id;actor.hit=actor.impact=0}
      const k=fresh?1:1-Math.exp(-dt*22)
      base.position.set(add.x,0,add.z)
      root.position.lerp(base.position,k)
      root.rotation.y+=heading(add.yaw,root.rotation.y)*k
      rim.material.color.setHex(aim.at===add?0xffdd61:0xfa563d)
      rim.material.opacity=aim.at===add?1:.68
      actor.update(t,dt,{...add,progress:add.cast?1-add.cast.remaining/add.cast.duration:0,
        impact:actor.impact,hit:actor.hit})
      actor.impact=sat(actor.impact-dt/.56);actor.hit=sat(actor.hit-dt/.23)
    }
    g.pools.forEach((z,i)=>{
      let m=pools[i]
      if(!m){m=pools[i]=lavaPool();scene.add(m)}
      m.visible=true
      m.scale.setScalar(z.r)
      m.position.set(z.x,.031,z.z)
      m.material.uniforms.time.value=t
      m.material.uniforms.fade.value=sat(z.remaining)
    })
    for(let i=g.pools.length;i<pools.length;i++)pools[i].visible=false
  }
  return {event,frame}
}
