import * as T from 'three'

// All positions use the combat plane (x,z), with one world unit per simulation unit.
const tau = Math.PI * 2
const rng = seed => () => ((seed = Math.imul(1664525,seed) + 1013904223 >>> 0) / 4294967296)
export function painted(size, paint) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  paint(canvas.getContext('2d'),size)
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function dais(ctx,s) {
  const random = rng(947)
  ctx.translate(s/2,s/2)
  ctx.scale(s/2048,s/2048)
  function path(vertices,fill,stroke,line=2,close=true){
    ctx.beginPath()
    for(const [x,y] of vertices) ctx.lineTo(x,y)
    if(close) ctx.closePath()
    if(fill){ctx.fillStyle=fill;ctx.fill()}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=line;ctx.stroke()}
  }
  function ring(r,width,color,a=0,b=tau){
    ctx.beginPath()
    ctx.arc(0,0,r,a,b)
    ctx.lineWidth=width
    ctx.strokeStyle=color
    ctx.stroke()
  }
  function around(n,fn,start=0) {
    ctx.save()
    ctx.rotate(start)
    for(let i=0;i<n;i++){fn(i);ctx.rotate(tau/n)}
    ctx.restore()
  }
  function tile(inner,outer,start,end,band){
    const p = (r,a)=>[Math.cos(a)*r,Math.sin(a)*r]
    const n = Math.ceil((end-start)*outer/44)
    const a = start+1.9/outer, b = end-1.9/outer
    const edge = (r,jitter)=>Array.from({length:n+1},(_,i)=>p(r+random()*jitter,a+(b-a)*i/n))
    const o=edge(outer-3,2), v=edge(inner+2,1.5).reverse()
    const points=[...o,...v]
    ctx.save()
    const shade = Math.round((random()-.5)*18)
    const grad = ctx.createLinearGradient(...v[0],...o[n])
    const c = band? [64,69,83] : [99,108,124]
    for(let j=0;j<2;j++) grad.addColorStop(j,'rgb('+c.map(f=>f+shade+9-j*16).join(',')+')')
    path(points,grad,'#262838',2)
    ctx.clip()
    // Fractured slate, cut facets and chipped edges.
    for(let j=0;j<8;j++){
      const x=p(inner+(outer-inner)*random(),a+(b-a)*random())
      const poly=[x,[x[0]-66+random()*110,x[1]+random()*95],[x[0]+40+random()*88,x[1]-random()*112]]
      path(poly,j%2?'#d2d3d70d':'#0f11200d')
    }
    ctx.translate(0,3)
    path(points,null,'#dae5ff40',4)
    ctx.translate(0,-3)
    if(random()<.73){
      const xy=p(outer,a+(b-a)*random()), crack=[xy]
      for(let j=0;j<7;j++){
        const pr=crack[crack.length-1],rd=a+(random()-.5)*1.7,d=4+random()*20
        crack.push([pr[0]-d*Math.cos(rd),pr[1]-d*Math.sin(rd)])
      }
      ctx.translate(1,2);path(crack,null,'#faf7da36',2,false);ctx.translate(-1,-2)
      path(crack,null,'#161b2a7d',1+random()*3,false)
    }
    ctx.restore()
  }
  ctx.fillStyle='#292a35'
  ctx.fillRect(-1024,-1024,2048,2048)
  for(const [r0,r1,n,band] of [[0,140,6],[140,306,12],[306,375,24,1],[375,530,22],[530,703,28],[703,850,32],[850,884,48,1],[884,967,48,1],[967,1024,48,1]]){
    for(let i=0;i<n;i++)tile(r0,r1,(i+.5)*tau/n,(i+1.5)*tau/n,band)
  }
  const gold='#b39565', light='#e4c68a', shadow='#513e35', aged='#ab916d', dark='#2a2a39'
  function inlay(r,w=7,c=gold){
    ring(r,w+6,'#2a2330'); ring(r,w,shadow);ring(r+1,w*.65,c);ring(r+w*.32,1.6,light)
  }
  inlay(139,6,aged);inlay(307,7,aged);inlay(374,7,aged)
  inlay(850,9);inlay(880,6);inlay(967,8);inlay(1015,13)
  ring(992,14,'#2a1722');ring(992,8,'#dd6028');ring(992,4,'#ffc569')
  ring(340,2,'#938063')
  ring(862,1.5,light);ring(955,1.5,gold);ring(893,1.5,gold)
  // Engraved compass rose.
  around(16,i=>{
    const r=i%2?238:299
    path([[-35,-112],[0,-r],[35,-112],[0,-76]],dark,aged,4)
    path([[-23,-119],[0,-r+33],[0,-94]],aged)
    path([[0,-94],[0,-r+33],[23,-119]],'#665849')
    path([[-15,-87],[0,-162],[15,-87],[0,-75]],dark,aged,3)
  })
  inlay(84);ring(65,3,gold)
  path([[0,-54],[40,0],[0,54],[-40,0]],'#46414a',light,6)
  around(64,i=>{
    path([[-7,-328],[0,-350],[7,-328]],null,aged,3,false)
    if(i%2===0) path([[-4,-355],[0,-365],[4,-355]],light)
  })
  around(8,i=>{
    const len=i%2?720:606
    path([[-67,-850],[0,-len],[67,-850],[0,-929]],dark,gold,5)
    path([[-50,-847],[0,-len-42],[50,-847]],'#555263',aged)
    path([[-27,-827],[0,-len-80],[27,-827],[0,-811]],'#927651')
    path([[-42,-862],[0,-777],[42,-862],[0,-929]],shadow,light,5)
    path([[-26,-862],[0,-808],[26,-862],[0,-910]],dark,gold,4)
    path([[-15,-862],[0,-832],[15,-862],[0,-892]],'#f89942','#ffe293',3)
    for(const sign of [-1,1]){
      ctx.save();ctx.scale(sign,1)
      path([[24,-len-50],[84,-819],[150,-821],[77,-804]],null,aged,4,false)
      ctx.restore()
    }
    path([[0,-len+15],[13,-len+43],[0,-len+72],[-13,-len+43]],'#484356',aged,3)
  })
  // Individually cut runes set into the bronze outer ring.
  around(96,i=>{
    if(i%12===0)return
    ctx.translate(0,-924)
    const runes=[
      [[-13,14],[0,-18],[14,14],[0,4],[-13,14]],
      [[-12,12],[9,-10],[-6,-17],[0,17],[13,4]],
      [[-14,-10],[0,16],[14,-10],[0,-1],[0,-18]],
      [[0,-17],[12,0],[0,17],[-12,0],[0,-17]],
      [[-12,-15],[14,1],[-12,15],[-6,0],[-12,-15]],
      [[-13,11],[0,-18],[13,11],[0,4],[0,17]]
    ]
    const rune=runes[(i*17+Math.floor(i/3))%6]
    path(rune,null,'#261d2c',8,false)
    path(rune,null,i%3?'#d8aa69':'#fbd597',3.5,false)
    ctx.translate(0,924)
  })
  around(48,()=>{
    path([[-17,-1018],[0,-976],[17,-1018]],'#745438',light,3)
    path([[-10,-1017],[0,-996],[10,-1017]],'#ffe3a2')
  },tau/96)
  // Fine mineral grain holds up under the close lobby camera.
  const data=ctx.getImageData(0,0,s,s), px=data.data
  for(let i=0;i<px.length;i+=4){
    const v=(random()+random()-1)*11
    px[i]+=v;px[i+1]+=v;px[i+2]+=v
  }
  ctx.putImageData(data,0,0)
}

// The compass stays at its original world scale. Fit the outer engraved
// stones to each surviving rim, using the same UVs on the pieces that break off.
function platformSurface(radius,inner=0,angle=0,span=tau,segments=160) {
  const geo=inner || radius<12
    ? new T.RingGeometry(inner,radius,segments,inner?6:32,-Math.PI/2-span/2,span)
    : new T.CircleGeometry(12,160)
  geo.rotateX(-Math.PI/2)
  if(inner || radius<12){
    const {position,uv}=geo.attributes
    const s=Math.sin(angle),c=Math.cos(angle)
    for(let i=0;i<position.count;i++){
      const x=position.getX(i),z=position.getZ(i),r=Math.hypot(x,z)
      const k=r<4.4?1:(4.4+(r-4.4)*7.6/(radius-4.4))/r
      uv.setXY(i,.5+(x*c+z*s)*k/24,.5-(z*c-x*s)*k/24)
    }
    if(inner)geo.translate(0,0,-(inner+radius)/2)
  }
  return geo
}

// Closed, beveled stone section. One copy of the sides is instanced along
// the circumference. Only the decorated top of each segment has unique UVs.
function stoneSection(radius,span,steps) {
  const positions=[],colors=[]
  function point(a,inset,y){
    const r=radius-inset
    return [r*Math.sin(a),y,r*Math.cos(a)-radius+.75]
  }
  function quad(a,b,c,d,hex){
    const color=new T.Color(hex)
    for(const p of [a,b,c,c,d,a]){
      positions.push(...p)
      colors.push(color.r,color.g,color.b)
    }
  }
  const profile=[[0,0],[0,-.24],[.04,-.35],[.04,-.49],[.25,-1.32]]
  for(let i=0;i<steps;i++){
    const a=span*(i/steps-.5),b=a+span/steps
    for(let j=0;j<profile.length-1;j++){
      const [r,y]=profile[j],[rr,yy]=profile[j+1]
      quad(point(a,r,y),point(a,rr,yy),point(b,rr,yy),point(b,r,y),
        [0x73523d,0xffb142,0x463344,0x382c3d][j])
    }
    quad(point(b,1.5,0),point(b,1.36,-1.32),point(a,1.36,-1.32),point(a,1.5,0),0x493744)
    quad(point(a,.25,-1.32),point(a,1.36,-1.32),point(b,1.36,-1.32),point(b,.25,-1.32),0x2d2434)
  }
  for(const sign of [-1,1]){
    const a=sign*span/2
    const p=[point(a,1.5,0),point(a,1.36,-1.32),point(a,.25,-1.32),point(a,0,0)]
    if(sign===1)p.reverse()
    quad(...p,0x564153)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.computeVertexNormals()
  return geo
}

function breakaway(scene,radius,stone,rock,glow) {
  const random=rng(173*radius), count=16, span=tau/count
  const root=new T.Group()
  root.visible=false
  scene.add(root)
  const walls=new T.InstancedMesh(stoneSection(radius,span,10),
    new T.MeshStandardMaterial({vertexColors:true,roughness:.92}),count)
  walls.frustumCulled=false
  root.add(walls)
  const pieces=Array.from({length:count},(_,i)=>{
    const angle=span*i
    const mesh=new T.Mesh(platformSurface(radius,radius-1.5,angle,span,10),stone)
    root.add(mesh)
    return {mesh,angle,delay:random()*.15,lift:random()*2.3,out:2.6+random()*2.35,
      pitch:.48+random()*1.65,roll:(random()-.5)*1.9,spin:(random()-.5)*1.4}
  })
  const rubble=new T.InstancedMesh(rock,new T.MeshStandardMaterial({flatShading:true}),84)
  rubble.frustumCulled=false
  root.add(rubble)
  const tmp=new T.Object3D()
  const flakes=new T.BufferGeometry()
  const coords=new T.BufferAttribute(new Float32Array(320*3),3)
  flakes.setAttribute('position',coords)
  const fire=new T.Points(flakes,new T.PointsMaterial({
    color:0xffbf50,map:glow,blending:T.AdditiveBlending,transparent:true,
    size:.39,depthWrite:false,fog:false
  }))
  fire.frustumCulled=false
  root.add(fire)
  const debris=Array.from({length:rubble.count+coords.count},(_,i)=>{
    const solid=i<rubble.count,splash=i>=rubble.count+190
    const a=random()*tau,r=radius-(splash?-2.7:0)-random()*1.25
    const x=Math.sin(a),z=Math.cos(a),out=random()*4.8+(solid?1:0)
    if(solid)rubble.setColorAt(i,new T.Color([0x463645,0x80604c,0x382c3c,0xcb793d][i%4]))
    return {x:x*r,z:z*r,vx:x*out+random()*2-1,vz:z*out+random()*2-1,
      y:splash?-9.3:-.19,vy:1.4+random()*(solid?5:8),
      delay:(splash?1.13:0)+random()*.26,size:.08+random()*.23}
  })
  return age=>{
    root.visible=age>=0 && age<2.45
    if(!root.visible)return
    for(let i=0;i<count;i++){
      const p=pieces[i],u=Math.max(0,age-p.delay),r=radius-.75+u*p.out
      p.mesh.position.set(Math.sin(p.angle)*r,p.lift*u-8.4*u*u,Math.cos(p.angle)*r)
      p.mesh.rotation.set(u*p.pitch,p.angle+u*p.spin,u*p.roll,'YXZ')
      p.mesh.updateMatrix()
      walls.setMatrixAt(i,p.mesh.matrix)
    }
    walls.instanceMatrix.needsUpdate=true
    for(let i=0;i<debris.length;i++){
      const p=debris[i],u=age-p.delay
      const x=p.x+p.vx*u,y=u<0?-14:p.y+p.vy*u-10*u*u,z=p.z+p.vz*u
      if(i<rubble.count){
        tmp.position.set(x,y,z)
        tmp.rotation.set(i+u*6,u*4,i+u*2)
        tmp.scale.set(p.size,p.size*.61,p.size*1.35)
        tmp.updateMatrix()
        rubble.setMatrixAt(i,tmp.matrix)
      }else coords.setXYZ(i-rubble.count,x,y,z)
    }
    rubble.instanceMatrix.needsUpdate=coords.needsUpdate=true
    fire.material.opacity=Math.min(1,(2.45-age)*2)
  }
}

export function createWorld(view){
  const lite=new URLSearchParams(location.search).get('lite')==='1'
  const renderer = new T.WebGLRenderer({canvas:view,antialias:!lite,powerPreference:lite?'default':'high-performance',alpha:false})
  renderer.shadowMap.enabled=!lite
  renderer.shadowMap.type=T.PCFShadowMap
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(34,1,.3,140)
  scene.background=new T.Color(0xf8a264)
  scene.fog=new T.FogExp2(0xce7256,.013)
  const hemi=new T.HemisphereLight(0xfff2ed,0x8e80b7,1.62)
  const sun=new T.DirectionalLight(0xffe1bb,2.15)
  sun.position.set(-10,16,7)
  sun.castShadow=true
  sun.shadow.mapSize.set(2048,2048)
  Object.assign(sun.shadow.camera,{left:-16,right:16,bottom:-16,top:16,near:.5,far:46})
  sun.shadow.normalBias=.025
  sun.shadow.bias=-.0004
  const rim=new T.DirectionalLight(0x9ec7ff,2.1)
  rim.position.set(4,6,-10)
  scene.add(sun,hemi,rim)
  const random=rng(442)
  const mats = new Map()
  // Batch the basalt pillars, bronze ornaments and broken masonry by geometry.
  const batches=new Map()
  const shapes={
    rock:new T.DodecahedronGeometry(1,0),
    pillar:new T.CylinderGeometry(.91,1,1,6,1,false),
    slab:new T.BoxGeometry(1,1,1),
    jewel:new T.OctahedronGeometry(1),
    spike:new T.ConeGeometry(1,1,5)
  }
  const tmp=new T.Object3D()
  function add(key,col,x,y,z,w,h,d,rx=0,ry=0,rz=0,lit=true){
    const kind=key+(lit?'s':'g')
    if(!batches.has(kind))batches.set(kind,{geo:shapes[key],lit,items:[]})
    tmp.position.set(x,y,z)
    tmp.scale.set(w,h,d)
    tmp.rotation.set(rx,ry,rz)
    tmp.updateMatrix()
    batches.get(kind).items.push([tmp.matrix.clone(),new T.Color(col)])
  }
  function finish(parent=scene){
    for(const {geo,lit,items} of batches.values()){
      if(!mats.has(lit))mats.set(lit,lit?new T.MeshStandardMaterial({flatShading:true,roughness:.84}):new T.MeshBasicMaterial({fog:false}))
      const mesh=new T.InstancedMesh(geo,mats.get(lit),items.length)
      items.forEach(([matrix,col],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,col)})
      mesh.receiveShadow=lit
      parent.add(mesh)
    }
    batches.clear()
  }
  const stone=new T.MeshStandardMaterial({map:painted(lite?1024:2048,dais),roughness:.96,fog:false})
  const surfaces=[12,10.5,9].map(r=>platformSurface(r))
  const floor=new T.Mesh(surfaces[0],stone)
  floor.receiveShadow=true
  const supports=new T.Group(),beacons=new T.Group()
  scene.add(floor,supports,beacons)
  function cylinder(r,r2,y,h,col,glow=false){
    const c=new T.Mesh(new T.CylinderGeometry(r,r2,h,96,1,true),glow?new T.MeshBasicMaterial({color:col}):new T.MeshStandardMaterial({color:col,flatShading:true}))
    c.position.y=y
    supports.add(c)
    return c
  }
  cylinder(12,12.12,-.19,.36,0x463d47)
  const trim=cylinder(12.13,12.05,-.43,.14,0xfda33b,true)
  cylinder(12.05,11.2,-1.08,1.2,0x382f3e)
  cylinder(11.3,11.6,-1.74,.16,0x9d7348)
  const basalt=[0x282436,0x362b3b,0x342935,0x423646,0x302939,0x493646]
  const rock=()=>basalt[Math.floor(random()*basalt.length)]
  for(let i=0;i<56;i++){
    const a=tau*i/56, x=Math.sin(a),z=Math.cos(a)
    add('pillar',rock(),x*10,-8.4,z*10,1.3,14+random()*.6,1.4,0,a)
    add('slab',0x544557,x*11.7,-.92,z*11.7,1.2,.78,.54,0,a)
    if(i%2===0)add('jewel',0xc48d4b,x*12,-.85,z*12,.23,.56,.21,0,a)
  }
  finish(supports)
  const glowTex=painted(128,(c,s)=>{
    const g=c.createRadialGradient(64,64,0,64,64,64)
    g.addColorStop(0,'#ffffffff');g.addColorStop(.21,'#ffffff8c');g.addColorStop(.5,'#ffffff32');g.addColorStop(1,'#ffffff00')
    c.fillStyle=g;c.fillRect(0,0,s,s)
  })
  const glows=[]
  const collapse=[12,10.5].map(r=>breakaway(scene,r,stone,shapes.rock,glowTex))
  function glow(x,y,z,scale,col,opacity,parent=scene){
    const sprite=new T.Sprite(new T.SpriteMaterial({map:glowTex,blending:T.AdditiveBlending,depthWrite:false,color:col,opacity,fog:false}))
    sprite.scale.setScalar(scale)
    sprite.position.set(x,y,z)
    parent.add(sprite)
    glows.push([sprite,scale])
  }
  // Floating beacons guard the rim. Keep the camera-facing side unobstructed.
  function beacon(a,r,h){
    const x=Math.sin(a)*r,z=Math.cos(a)*r
    add('pillar',0x312a3b,x,h-8,z,1.08,13.4,1.1,0,a)
    for(const [y,rad,col] of [[-1.64,1.04,0xb17b3f],[-1.43,1.14,0x453643],[-1.21,.99,0x9f734e],[-1.06,.8,0x221e31]])add('pillar',col,x,h+y,z,rad,.22,rad,0,a)
    for(let j=0;j<4;j++){
      const ang=j*tau/4+a
      add('spike',0x996039,x+.69*Math.sin(ang),h-.43,z+.69*Math.cos(ang),.25,1.42,.25,0,ang)
    }
    add('jewel',0xff8a24,x,h+.16,z,.5,1.05,.5,0,a,0,false)
    add('jewel',0xffeb8b,x,h+.16,z,.57,.71,.57,0,a,0,false)
    glow(x,h+.12,z+.3,4.4,0xff650e,.85,beacons)
  }
  for(const a of [-2.69,-2.02,-1.33,-.78,.78,1.33,2.02,2.69])beacon(a,13.35,Math.cos(a)<0?1.5:.1)
  finish(beacons)
  for(let i=0;i<106;i++){
    const ang=tau*(i+.55*random())/106
    const r=18+random()*13,x=Math.sin(ang)*r,z=Math.cos(ang)*r
    const high= -4.5+random()*9+Math.sin(ang*10)*3
    if(z>4&&Math.abs(x)<15)continue
    const scale=.7+random()*2
    for(let j=0;j<4;j++){
      const height=high-j*1.6
      const xx=x+(random()-.5)*4,zz=z+(random()-.5)*4
      add('pillar',rock(),xx,(height-16)/2,zz,scale,16+height,scale,(random()-.5)*.16,ang,(random()-.5)*.15)
      add('rock',rock(),xx,height-.16,zz,scale*1.14,scale*random(),scale,0,ang)
      if(j===0&&i%4===0) {
        add('pillar',0x4f3943,xx,height+3,zz,1.04,6,1.04,0,ang)
        add('pillar',0x997244,xx,height+5,zz,1.12,.26,1.12,0,ang)
        add('spike',0x292337,xx,height+8,zz,1.2,4.2,1.2,0,ang)
      }
    }
  }
  for(let i=0;i<110;i++){
    const x=random()*130-65,z=-32-random()*30
    add('spike',rock(),x,random()*9,z,random()*8+2,random()*28+9,6,random()*.35,random(),random()*.4)
  }
  // Lit fissures and falls between the basalt columns.
  for(const [x,z,height] of [[-14,-13,5],[14,-15,7],[5,-20,5],[-8,-20,8],[17,-4,4],[-17,-1,5],[15,8,4],[-15,8,3]]){
    const angle=Math.atan2(x,z)
    for(let k=0;k<18;k++){
      const u=(random()-.5)*2.8
      const top=height-random()*2
      add('slab',[0xfd5110,0xff8d21,0xffbf39,0xe63413][k%4],x+u*Math.cos(angle),top*.5-7.5,z-u*Math.sin(angle),.08+random()*.33,top+15,.21,0,angle,0,false)
    }
    glow(x,height-3,z+1,11,0xff5211,.56)
    glow(x,-4,z+1,12,0xff6011,.8)
  }
  for(let i=0;i<170;i++){
    const a=random()*tau,r=13+random()*10,n=.1+random()**3*1.45
    add('rock',rock(),Math.sin(a)*r,-10+random()*4,Math.cos(a)*r,n,n*.85,n,random(),random())
  }
  finish()
  const lavaMat=new T.ShaderMaterial({
    uniforms:{time:{value:0},tint:{value:new T.Vector3(1,1,1)},violet:{value:0}},
    vertexShader:`varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform float time, violet;uniform vec3 tint;varying vec2 v;
    float rand(vec2 p){return fract(sin(dot(p,vec2(41.31,289.71)))*49612.762);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rand(i),rand(i+vec2(1,0)),f.x),mix(rand(i+vec2(0,1)),rand(i+1.),f.x),f.y);}
    void main(){
      vec2 p=v*.55;float t=.12*time;
      float n=noise(p+t)+.48*noise(p*2.2-t)+.24*noise(p*4.+t)+.12*noise(p*10.);
      float k=abs(n-.89);
      vec3 c=mix(vec3(1.,.85,.18),vec3(1.,.29,.035),smoothstep(0.,.105,k));
      c=mix(c,vec3(.74,.12,.04),smoothstep(.1,.31,k));
      c=mix(c,vec3(.22,.1,.16),smoothstep(.31,.43,k));
      c=mix(c,vec3(c.r*.97,c.g*.78,c.r*.36+c.b),violet);
      gl_FragColor=vec4(c*tint,1.);
    }`
  })
  const sea=new T.Mesh(new T.PlaneGeometry(150,150),lavaMat)
  sea.rotation.x=-Math.PI/2;sea.position.y=-9.3;scene.add(sea)
  const embers=new T.BufferGeometry(),loc=[],speeds=[]
  for(let i=0;i<620;i++){
    const a=random()*tau,r=11+random()*12
    loc.push(Math.sin(a)*r,random()*19-8,Math.cos(a)*r)
    speeds.push(random()*2.2+.6)
  }
  embers.setAttribute('position',new T.Float32BufferAttribute(loc,3))
  const sparks=new T.Points(embers,new T.PointsMaterial({color:0xffb455,size:.12,transparent:true,opacity:.95,blending:T.AdditiveBlending,depthWrite:false,map:glowTex,fog:false}))
  scene.add(sparks)
  const target=new T.Vector3(),scope=new T.Vector3()
  const palettes=[
    // Fog, backlight, lava tint, violet shift, heat.
    [[.62,.168,.093],[.34,.57,1],[1,1,1],0,0],
    [[.79,.092,.037],[1,.31,.14],[1.10,.82,.84],0,.46],
    [[.32,.096,.29],[.61,.35,1],[1,.91,1],1,.68],
    [[.86,.064,.023],[1,.53,.17],[1.35,.72,.56],0,1]
  ].map(([fog,light,tint,violet,heat])=>({
    fog:new T.Color(...fog),light:new T.Color(...light),tint:new T.Vector3(...tint),violet,heat
  }))
  const edge=new T.Color(0xfda33b),flare=new T.Color(0xfff3b0)
  let zoom=0,aspect=1,heat=0,tier=-1,lastTime,shattered=-Infinity
  let focusX=0,focusZ=0,framing=12
  function resize(){
    const w=Math.max(view.clientWidth,1),h=Math.max(view.clientHeight,1)
    renderer.setPixelRatio(Math.min(lite?1:1.8,window.devicePixelRatio,Math.sqrt((lite?1280000:3456000)/(w*h))))
    renderer.setSize(w,h,false)
    camera.aspect=aspect=w/h
    camera.updateProjectionMatrix()
  }
  resize()
  function frame(t,dt,active,player,shake=0,stage=1,radius=12,leapProgress=null){
    // Radius comes from the authority, never from a local cast timer. Late
    // joins and backgrounded tabs see the current rim without replaying hits.
    const elapsed=lastTime===undefined?0:Math.max(0,t-lastTime)
    const rewound=t<lastTime
    const snap=tier<0 || rewound || elapsed>.9 || dt>.9
    lastTime=t
    dt=Math.max(0,dt,elapsed)
    const next=!active || radius>11.25?0:radius>9.75?1:2
    radius=12-next*1.5
    if(next!==tier){
      shattered=!snap && next===tier+1?t:-Infinity
      tier=next
      floor.geometry=surfaces[tier]
      supports.scale.set(radius/12,1,radius/12)
    }
    if(!active || rewound)shattered=-Infinity
    const age=t-shattered
    collapse[0](tier===1?age:-1)
    collapse[1](tier===2?age:-1)
    const blend=speed=>snap?1:1-Math.exp(-speed*dt)
    zoom+=((active?1:0)-zoom)*blend(2.6)
    framing+=(radius-framing)*blend(2.05)
    const beaconScale=(framing+1.35)/13.35
    beacons.scale.set(beaconScale,1,beaconScale)
    const palette=palettes[active?stage-1:0] || palettes[0]
    const charge=leapProgress===null?0:T.MathUtils.smoothstep(leapProgress,0,1)
    const flash=Math.max(0,1-age*2.5)
    const shift=blend(2.5)
    heat+=(palette.heat-heat)*shift
    trim.material.color.copy(edge).lerp(flare,Math.max(charge,flash))
    rim.color.lerp(palette.light,shift)
    rim.intensity=2.1+charge*.85+flash*1.6
    scene.fog.color.lerp(palette.fog,shift)
    sparks.material.size=.12+heat*.12+charge*.06
    const lava=lavaMat.uniforms
    lava.tint.value.lerp(palette.tint,shift)
    lava.violet.value+=(palette.violet-lava.violet.value)*shift
    const tight=Math.max(0,Math.min(1,(1.48-aspect)/.75))
    const tilt=(33+12*zoom+5*tight)*Math.PI/180
    const lobbyDist=31*Math.max(1,Math.min(1.95,1.14/aspect))
    const battleDist=(39-1.85*(12-framing))*Math.max(1,(1.28-.08*tight)/aspect)
    const dist=lobbyDist+(battleDist-lobbyDist)*zoom
    // Preserve foreground contrast as narrow screens pull the camera back.
    scene.fog.density=.013*Math.min(1,32/dist)
    // Keep the whole party on screen even during a throw across the arena.
    // When the local hero falls, ease back to center instead of tracking below.
    const follow=blend(!player.hp || player.knock?3.3:5.4)
    const pan=active && player.hp!==0
    focusX+=((pan?T.MathUtils.clamp(player.x,-radius,radius):0)-focusX)*follow
    focusZ+=((pan?T.MathUtils.clamp(player.z,-radius,radius):0)-focusZ)*follow
    target.set(focusX*zoom*(.084-.054*tight),.3,.45+zoom*(1.32+.5*(1-tight)+focusZ*.075))
    camera.position.set(target.x+shake*(random()-.5),target.y+dist*Math.sin(tilt)+shake*(random()-.5),target.z+dist*Math.cos(tilt))
    // Keep the title and the four heroes on opposite sides of the menu.
    if(view.parentElement?.dataset.phase==='menu'){
      const sway=Math.sin(t*.21)
      if(aspect<.91){
        const pull=Math.max(1.15,.69/aspect)
        camera.position.set(-1.1+.6*sway,7.5*pull,23.5*pull)
        target.set(-.15,-1.65*pull,1)
      }else{
        const distance=Math.max(1,1.67/aspect)
        camera.position.set((-5.7+1.8*sway)*distance,5.15*distance,18.6*distance)
        target.set(-4.26*Math.max(1,aspect/1.75),2.5,0)
      }
    }
    camera.lookAt(target)
    camera.updateMatrixWorld()
    lavaMat.uniforms.time.value=t
    const attr=embers.attributes.position
    for(let i=0;i<speeds.length;i++){
      attr.setY(i,((loc[i*3+1]+8+speeds[i]*t)%19)-8)
      attr.setX(i,loc[i*3]+Math.sin(t*1.5+i)*.5)
    }
    attr.needsUpdate=true
    glows.forEach(([sp,k],i)=>sp.scale.setScalar(k*(1+.27*heat+.19*charge+.29*flash+.06*Math.sin(4*t+i))))
  }
  function project(x,y,z) {
    scope.set(x,y,z).project(camera)
    return [(scope.x+1)*.5*view.clientWidth,(1-scope.y)*.5*view.clientHeight]
  }
  function ground(x,y) {
    const v=new T.Vector3(2*x/view.clientWidth-1,1-2*y/view.clientHeight,.5).unproject(camera).sub(camera.position).normalize()
    return v.multiplyScalar(-camera.position.y/v.y).add(camera.position)
  }
  return {scene,camera,frame,project,ground,resize,render(){renderer.render(scene,camera)}}
}
