// Authority for both the hosted and solo encounters. All distances are world
// units, all timers are seconds, and the complete state is safe to serialize.
export const ROLES = {
  tank:   {name:'守卫', color:'#62b7ff', bot:'铁岚', hp:1800, range:6, auto:36},
  healer: {name:'医师', color:'#5ae1a6', bot:'芙铃', hp:1100, range:20, auto:28},
  blade:  {name:'剑士', color:'#ff8866', bot:'朔夜', hp:1300, range:6, auto:48},
  mage:   {name:'星术师', color:'#bc91ff', bot:'星弦', hp:1050, range:20, auto:52}
};

const roll = {name:'翻滚', desc:'沿移动方向翻滚，短暂无敌。静止时侧滚', cd:5};
export const SKILLS = {
  tank: [
    {name:'破岩斩', desc:'近身斩击，造成 95 点伤害', cd:2, damage:95},
    {name:'震山盾击', desc:'近身重击，造成 240 点伤害', cd:7.5, damage:240},
    {name:'坚壁', desc:'全队 4 秒内减伤 65%，击退减半（震波除外）', cd:20, shield:4},
    {name:'曙光誓约', desc:'造成 720 点伤害，全队恢复 220 点生命', cd:48, damage:720, heal:220},
    roll
  ],
  healer: [
    {name:'灵光', desc:'远程攻击，造成 94 点伤害', cd:2, damage:94},
    {name:'回春', desc:'为生命比例最低的队员恢复 410 点生命', cd:6.5, heal:410, single:true},
    {name:'花雨', desc:'全队恢复 235 点生命', cd:16, heal:235},
    {name:'万象新生', desc:'造成 480 点伤害，全队恢复 660 点生命', cd:48, damage:480, heal:660},
    roll
  ],
  blade: [
    {name:'流火斩', desc:'近身斩击，造成 138 点伤害', cd:2.1, damage:138},
    {name:'逐影连斩', desc:'近身连击，造成 360 点伤害', cd:7, damage:360},
    {name:'汲火', desc:'近身造成 160 点伤害，恢复自身 310 点生命', cd:15, damage:160, heal:310, self:true},
    {name:'烬华终式', desc:'释放剑气，造成 1070 点伤害', cd:48, damage:1070},
    roll
  ],
  mage: [
    {name:'星矢', desc:'远程攻击，造成 159 点伤害', cd:2.55, damage:159},
    {name:'落星', desc:'召唤陨石，造成 406 点伤害', cd:8.5, damage:406},
    {name:'星幕', desc:'全队 3 秒内减伤 65%，击退减半（震波除外）', cd:24, shield:3},
    {name:'天穹崩落', desc:'引爆星核，造成 1350 点伤害', cd:48, damage:1350},
    roll
  ]
};
export const STAGES = {1:'初燃',2:'断环',3:'熔心',4:'灰烬风暴'};
export const ENRAGE = 210;
export const DRILLS = {
  rim:   {name:'天坠断环',desc:'在外圈坍塌后，接住向外推的第二道波。',stage:2,limit:9},
  rain:  {name:'陨岩阵',desc:'观察岩弹先后顺序，同时躲过直线击退。',stage:2,limit:11},
  core:  {name:'熔心与晶牢',desc:'解救队友，在 31 秒内打碎熔心。',stage:3,limit:35},
  twins: {name:'双岩侍',desc:'守卫把岩侍带到侧面，击杀后避开熔浆。',stage:4,limit:25},
  siege: {name:'破阵',desc:'集火有金色标记的岩弹，躲进炸开的缺口。',stage:4,limit:11}
};
const spawn = [[-0.4,1.65],[-3.7,4.45],[3.35,2.2],[1.25,5.8]];
const speed = 5.75;
const bossSize = 2.45;
const distance = (a,b) => Math.hypot(a.x-b.x, a.z-b.z);
const angle = (a,b) => Math.atan2(b.x-a.x, b.z-a.z);
const alive = p => p.hp > 0;
const tick = (t, dt) => t <= dt + 1e-8 ? 0 : t - dt;

export function createGame() {
  const boss = {
    x:0,z:-2.5,yaw:0,hp:51000,maxHp:51000,stage:1,cast:null,
    next:1.75,auto:1.25,sequence:0,airborne:0,immune:false,core:null,chains:0,followup:'',salvos:0
  };
  const players = Object.keys(ROLES).map((role,id) => {
    const [x,z] = spawn[id], {hp,bot} = ROLES[role];
    return {
      id, role, name:bot, human:false, x,z, yaw:angle({x,z},boss), hp, maxHp:hp,
      cd:[0,0,0,0,0], auto:0.3 + id*0.17, shield:0, invuln:0, revive:0,
      dash:0, knock:0, knockDuration:0, fell:false, trapped:false, anchor:0, dx:0, dz:0, moving:false, damage:0, healing:0, goal:null, think:0.2+id*0.13,
      slow:0, burn:0, focus:0, falls:0, launches:0
    };
  });
  return {phase:'lobby',time:0,countdown:0,radius:12,revives:2,prison:null,reason:'',boss,players,zones:[],events:[],serial:0,
    adds:[],pools:[],bombs:[],gap:null,drill:'',solved:false};
}

export function resetGame(g) {
  const fresh = createGame();
  fresh.serial = g.serial;
  for (const p of fresh.players) {
    const {human,name} = g.players[p.id];
    Object.assign(p,{human,name});
  }
  Object.assign(g,fresh);
}

export function startGame(g,drill='') {
  if (g.phase !== 'lobby') return;
  if (Object.prototype.hasOwnProperty.call(DRILLS,drill)) {
    g.drill=drill;
    const stage=DRILLS[drill].stage;
    g.radius=drill==='rim'?12:stage===4?9:10.5;
    Object.assign(g.boss,{stage,z:0,hp:Math.ceil(g.boss.maxHp*(stage===2?.76:.46)),next:.5});
    for (const p of g.players) Object.assign(p,formation(g,p));
  }
  g.phase = 'countdown';
  g.countdown = 3;
}

function emit(g,type,at,details) {
  g.events.push({id:++g.serial,t:g.time,type,x:at.x,z:at.z,...details});
}

// A line is a rectangle starting at its short side. The visual telegraph and
// AI planner use this same geometry as the server's damage check.
export function inZone(point,zone,margin=0) {
  if (zone.type === 'line') {
    const x = point.x-zone.x, z = point.z-zone.z;
    const s = Math.sin(zone.yaw), c = Math.cos(zone.yaw);
    const along = x*s+z*c;
    return along >= -margin && along <= zone.length+margin &&
      Math.abs(x*c-z*s) <= zone.width/2+margin;
  }
  const d = distance(point,zone);
  if (zone.type==='cone') {
    const a = angle(zone,point)-zone.yaw;
    return d<=zone.r+margin && Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<=zone.half+Math.atan2(margin,d);
  }
  return d <= zone.r+margin && (zone.type !== 'ring' || d >= zone.inner-margin);
}

const patterns = {
  1:['rush','pulse','stars','wave','ring','rush','stars','pulse'],
  2:['chain','vents','cross','bombs','rush','pulse','wave','ring'],
  3:['chain','bombs','cross','wave','rush','stars','pulse'],
  4:['cleave','cross','wave','siege','pulse','chain','rush','stars','bombs','cross','ring','wave']
};
const spells = {
  rush:  ['熔脊奔流','侧移躲开直线击退',2.65,570],
  stars: ['陨火烙印','离开火圈，防止击退',2.6,430],
  pulse: ['震天连踏','连续全场伤害，开启护盾',2.1,130],
  wave:  ['撼岳震波','贴近巨像，震波会将全队推开',3.0,100],
  ring:  ['焰冠合拢','靠近巨像，进入内圈',2.9,630],
  leap:  ['天坠断环','站进青色环带，落地后还有击退',3.8,810],
  recoil:['断环余波','向内走！即将被推向边缘',1.55,85],
  bombs: ['陨岩阵','先站晚爆区，炸完再换位',1.65,0],
  twins: ['双岩苏醒','守卫带往侧面，优先击败岩侍',2.05,0],
  siege: ['天炉封阵','击碎金标岩弹，躲进缺口',8.6,0],
  chain: ['琥珀封印','靠拢队友，合力击碎晶牢',1.8,0],
  cross: ['辐焰裂隙','躲入射线之间，避免被推出场外',2.85,540],
  vents: ['地脉连爆','按顺序避开三轮喷发',2.35,345],
  burst: ['熔心余烬','熔心已破，全队抵御余震',2.25,250],
  cleave:['炽冠横扫','远离正面，绕到巨像身侧',2.3,810],
  doom:  ['永夜降临','尽快击败巨像',5,9999]
};
const origin = {x:0,z:0};
const rangeOf = p => ROLES[p.role].range;
const floorHP = b => Math.ceil(b.maxHp*[0,.76,.46,.46,0][b.stage]);
const melee = p => rangeOf(p)===6;

function zone(g,type,center,size={}) {
  const {duration} = g.boss.cast;
  const z = {id:++g.serial,type,x:center.x,z:center.z,r:0,inner:0,
    width:0,length:0,yaw:0,push:0,duration,...size};
  z.remaining = z.duration;
  g.zones.push(z);
}

function cast(g,key) {
  const b = g.boss, party = g.players.filter(alive);
  const allies = party.filter(p=>p.id!==0);
  if (key==='chain' && (g.prison || !allies.length || party.length<2)) key = 'ring';
  const [name,hint,base,damage] = spells[key];
  const final = b.stage===4;
  const fast = final && ['rush','stars','wave','cross','ring'].includes(key);
  const hits = key==='pulse' ? [0,3,4,4,5][b.stage] : key==='vents' ? 3 : 1;
  const interval = key==='pulse' ? .62 : .96;
  const duration = key==='doom' ? Math.max(.1,ENRAGE-g.time) : base+(hits-1)*interval-(fast ? .22 : 0);
  let target = party.find(p=>!p.trapped) ?? g.players[0];
  if (key==='chain') target = allies[(2+b.chains++)%allies.length];
  if (key==='rush' && b.sequence!==1 && party.length) target = party[(b.sequence+b.stage)%party.length];
  const c = b.cast = {key,name,hint,duration,remaining:duration,damage,target:target.id,hits,resolved:0};
  b.yaw = angle(b,target);
  g.zones = [];
  if (key==='rush') {
    zone(g,'line',b,{width:4.8,length:16,yaw:b.yaw,push:11.8});
  } else if (key==='stars') {
    for (const p of party) if (!p.trapped) zone(g,'circle',p,{r:final?2.8:2.55,push:5.7,ox:p.x,oz:p.z});
  } else if (key==='cross') {
    const rays = final ? 6 : 4;
    for (let i=0;i<rays;i++) {
      zone(g,'line',b,{width:final?2.6:3.25,length:15,yaw:b.yaw+i*2*Math.PI/rays,push:9.6});
    }
  } else if (key==='ring') {
    zone(g,'ring',b,{r:15,inner:final?4.55:5.25});
  } else if (key==='wave'||key==='recoil') {
    // A seismic push is positional: even a roll or ordinary shield won't
    // negate it. The brief anchoring effect from breaking a prison will.
    zone(g,'circle',b,{r:15,push:key==='recoil'?3:final?5.25:6.15,ox:b.x,oz:b.z,pierce:true});
  } else if (key==='pulse') {
    zone(g,'circle',origin,{r:g.radius,duration:base,wave:1});
  } else if (key==='cleave') {
    zone(g,'cone',b,{r:7.75,yaw:b.yaw,half:1.04,push:5.25});
  } else if (key==='leap') {
    c.nextRadius = final ? 9 : 10.5;
    c.startZ = b.z;
    b.immune = true;
    zone(g,'ring',origin,{r:g.radius,inner:c.nextRadius});
    zone(g,'circle',origin,{r:c.nextRadius*.68});
  } else if (key==='vents') {
    // Three rotating constellations share the field. Older marks clear
    // individually so the party can use their empty space as cover.
    const perWave = final ? 4 : 3;
    for (let i=0;i<3;i++) {
      for (let j=0;j<perWave;j++) {
        const a = b.yaw + 2*Math.PI*(j+i/3)/perWave;
        const r = g.radius*[.47,.67,.36][i];
        const vent = {x:r*Math.sin(a),z:r*Math.cos(a)};
        zone(g,'circle',vent,{r:final?2.15:2.45,duration:base+i*interval,wave:i+1,
          ox:vent.x,oz:vent.z,push:4.75});
      }
    }
  } else if (key==='bombs'||key==='siege') {
    scatterBombs(g,key==='siege');
  } else if (key!=='chain'&&key!=='twins') {
    zone(g,'circle',origin,{r:g.radius});
  }
}

// Use the first pending wave at this position. In a tie, keep the server's
// hit order, including the intersections of radial lanes.
export function incomingZones(g) {
  if (!g.bombs.length&&!g.adds.length) return g.zones;
  return [...g.zones,...g.bombs.filter(z=>z.delay<=0),...g.adds.flatMap(a=>a.cast?[a.cast]:[])];
}

export function nextKnock(g,p) {
  let first = null;
  for (const z of incomingZones(g)) {
    if (z.push && (!first || z.remaining<first.remaining) && inZone(p,z)) first = z;
  }
  return first ? predictKnock(g,p,first) : null;
}

// Project the unclipped landing point for both HUD arrows and AI planning.
// This assumes point p is struck. A caller can use inZone() to check contact.
export function predictKnock(g,p,z) {
  const wait = z.remaining || 0;
  const blocked = p.anchor>wait || (!z.pierce && p.invuln>wait);
  const distance = blocked ? 0 : (z.push || 0) * (!z.pierce && p.shield>wait ? .5 : 1);
  const offsetX = p.x-(z.ox??z.x), offsetZ = p.z-(z.oz??z.z);
  const yaw = z.type==='line' ? z.yaw : offsetX || offsetZ ? Math.atan2(offsetX,offsetZ) : angle(g.boss,p);
  const dx = Math.sin(yaw), dz = Math.cos(yaw);
  const x = p.x+dx*distance, zEnd = p.z+dz*distance;
  return {x,z:zEnd,dx,dz,distance,fall:Math.hypot(x,zEnd)>g.radius};
}

function down(g,p,fall) {
  p.hp = p.shield = p.invuln = p.knock = p.dash = p.anchor = 0;
  p.goal = null;
  p.fell = fall;
  p.slow = p.burn = p.focus = 0;
  if (fall) p.falls++;
  p.moving = p.trapped = false;
  if (g.revives > 0) {
    g.revives--;
    p.revive = 5;
  }
  emit(g,'down',p,{target:p.id,fall});
}

function hit(g,p,amount,z) {
  if (!alive(p) || p.trapped || (p.invuln && !z?.pierce)) return;
  const taken = Math.min(p.hp, Math.round(amount * (p.role==='tank' ? .8 : 1) * (p.shield ? .35 : 1)));
  p.hp -= taken;
  emit(g,'hit',p,{target:p.id,amount:taken});
  if (!alive(p)) return down(g,p,false);
  if (!z?.push) return;
  const push = predictKnock(g,p,z);
  if (!push.distance) return;
  p.knockDuration = p.knock = .24+push.distance*.022;
  p.launches++;
  p.dx = push.dx*push.distance/p.knock;
  p.dz = push.dz*push.distance/p.knock;
  p.dash = 0;
  p.goal = null;
  emit(g,'knock',p,{target:p.id,dx:push.dx,dz:push.dz,distance:push.distance,fall:push.fall});
}

// A fuse lives independently of the boss animation. Several rows can be on
// the ground while the boss lines up a second cast. All clocks are authoritative.
function scatterBombs(g,siege) {
  const b=g.boss, angleStep=Math.PI/3;
  g.gap=null;
  const place=(x,z,wave,r,fuse,delay,weak=false)=>{
    const hp=weak?1930:0;
    g.bombs.push({id:++g.serial,type:'circle',x,z,r,ox:x,oz:z,push:siege?7.6:4.4,
      wave,delay,flight:.59,remaining:fuse,duration:fuse,siege,weak,hp,maxHp:hp,landed:false});
  };
  if (siege) {
    // Six interlocking blasts and a central one. Destroying a fuse leaves a
    // navigable pocket, calculated with the same circles as the damage test.
    const yaw=(b.salvos++%2?1:-1)*Math.PI/6;
    for (let i=0;i<6;i++) {
      const a=yaw+i*angleStep;
      place(6.85*Math.sin(a),6.85*Math.cos(a),1,5.05,b.cast.duration,.08*i,i===0);
    }
    place(0,0,1,5.05,b.cast.duration,.5);
    return;
  }
  const turn=b.salvos++%2;
  if (b.stage===2) {
    // Three parallel rows. Vacate the middle row first.
    [0,-1,1].forEach((row,i)=>{
      for (const col of [-1,0,1]) {
        const u=col*5.3,v=row*5.65;
        place(turn?v:u,turn?u:v,i+1,3.9,3.85+i*1.65,i*.66);
      }
    });
  } else {
    // Opposite pairs pinwheel around the arena. The middle detonates last.
    const stepAngle=Math.PI/4, offset=turn?stepAngle*.5:0;
    for (let pair=0;pair<4;pair++) {
      const a=offset+pair*stepAngle;
      for (const sign of [-1,1]) {
        const r=sign*g.radius*.64;
        place(r*Math.sin(a),r*Math.cos(a),pair+1,3.65,3.6+pair*1.07,.44*pair);
      }
    }
    place(0,0,5,4.5,7.88,1.76);
  }
}

function tickBombs(g,dt) {
  if(!g.bombs.length)return;
  const due=[];
  for (const z of g.bombs) {
    z.delay=tick(z.delay,dt);
    if(!z.delay)z.flight=tick(z.flight,dt);
    if(!z.flight&&!z.landed) {
      z.landed=true;
      emit(g,'land',z,{wave:z.wave});
    }
    z.remaining=tick(z.remaining,dt);
    if(!z.remaining)due.push(z);
  }
  if(!due.length)return;
  const siege=due[0].siege;
  for(const zone of due)emit(g,'blast',zone,{zone});
  for(const p of g.players) {
    const z=due.find(z=>inZone(p,z));
    if(!z||!alive(p)||p.trapped)continue;
    if(siege)down(g,p,false);
    else hit(g,p,480,z);
  }
  g.bombs=g.bombs.filter(z=>z.remaining>0);
  if(siege){
    if(g.drill==='siege')g.solved=!!g.gap;
    g.gap=null;
  }
}

function summon(g) {
  for (const sign of [-1,1]) {
    const add={id:++g.serial,x:sign*6.45,z:-1.55,yaw:-sign*1.15,sign,hp:2800,maxHp:2800,
      cast:null,next:sign<0?1.85:3.35,age:0,moving:false,speed:0,aim:0};
    g.adds.push(add);
    emit(g,'summon',add,{add:add.id,sign});
  }
}

function tickAdds(g,dt) {
  const tank=g.players.find(p=>alive(p)&&!p.trapped);
  for (const add of g.adds) {
    add.age+=dt;
    add.moving=false;
    if (add.cast) {
      const z=add.cast;
      z.remaining=tick(z.remaining,dt);
      if (!z.remaining) {
        emit(g,'smash',add,{add:add.id,zone:z});
        for(const p of g.players)if(inZone(p,z))hit(g,p,268,z);
        add.cast=null;
        add.next=3.5;
      }
      continue;
    }
    if (!tank||add.age<.66)continue;
    add.aim=tank.id;
    const aim=angle(add,tank), d=distance(tank,add);
    add.yaw=aim;
    add.next=tick(add.next,dt);
    if(!add.next) {
      const time=1.75;
      add.cast={id:++g.serial,type:'line',x:add.x,z:add.z,yaw:aim,width:2.56,length:9.25,
        push:3.55,remaining:time,duration:time};
      continue;
    }
    if(d>2.35){
      let yaw=aim;
      const near=distance(add,g.boss);
      const offset=angle(add,g.boss)-aim;
      if(near*Math.cos(offset)>0&&near*Math.cos(offset)<d&&Math.abs(near*Math.sin(offset))<3.4){
        yaw=angle(add,g.boss)-Math.sign(Math.sin(offset)||add.sign)*Math.asin(Math.min(1,3.4/near));
      }
      const step=Math.min(d-2.35,dt*2.85);
      add.x+=step*Math.sin(yaw);add.z+=step*Math.cos(yaw);
      add.moving=true;
    }
    for(const other of g.adds)if(other!==add&&distance(other,add)<2.55){
      const a=angle(other,add);
      add.x+=Math.sin(a)*dt;add.z+=Math.cos(a)*dt;
    }
    const r=Math.hypot(add.x,add.z), edge=Math.max(3.1,Math.min(r,g.radius-1));
    add.x*=edge/(r||1);add.z*=edge/(r||1);
  }
  for(const pool of g.pools)pool.remaining=tick(pool.remaining,dt);
  if(g.pools.length)g.pools=g.pools.filter(a=>a.remaining>0);
  for(const p of g.players){
    p.burn=tick(p.burn,dt);
    p.slow=tick(p.slow,dt);
    if(!alive(p)||p.trapped||!g.pools.some(a=>inZone(p,a)))continue;
    p.slow=.45;
    if(!p.burn){
      hit(g,p,88);
      p.burn=.86;
    }
  }
}

function enterStage(g,stage) {
  const b = g.boss;
  b.stage = stage;
  b.sequence = 0;
  b.next = .85;
  b.immune = false;
  emit(g,'stage',b,{stage});
  if (stage===3) {
    b.core = {hp:8500,maxHp:8500,duration:31,remaining:31};
    emit(g,'core',b,{broken:false});
  } else {
    b.core = null;
    cast(g,'leap');
  }
}

function imprison(g,id) {
  const p = g.players[id];
  if (!alive(p)) return;
  p.moving = false;
  p.dash = p.knock = 0;
  p.trapped = true;
  p.goal = null;
  g.prison = {target:id,x:p.x,z:p.z,hp:1380,maxHp:1380,duration:8.5,remaining:8.5};
  emit(g,'chain',p,{target:id});
}

function impact(g,c,zones) {
  const b = g.boss;
  for (const zone of zones) emit(g,'impact',zone,{zone,key:c.key});
  if (c.key==='chain') return imprison(g,c.target);
  if (c.key==='twins') return summon(g);
  if (c.key==='bombs'||c.key==='siege')return;
  if (c.key==='doom') return finish(g,'lost','巨像狂暴');
  if (c.key==='leap') {
    b.x = b.z = b.airborne = 0;
    b.immune = false;
    g.radius = c.nextRadius;
    b.followup='recoil';
  }
  if(c.key==='recoil'&&b.stage===4)b.followup='twins';
  for (const p of g.players) {
    if (!alive(p) || p.trapped) continue;
    if (c.key==='leap') {
      const d = Math.hypot(p.x,p.z);
      if (d>=g.radius) down(g,p,true);
      else hit(g,p,c.damage*Math.max(.13,1-d/g.radius));
      continue;
    }
    // Each wave can only hit a player once, even at a crossing.
    const z = zones.find(candidate=>inZone(p,candidate));
    if (z) hit(g,p,c.damage,z);
  }
}

function tickCast(g,dt) {
  const b = g.boss, c = b.cast;
  c.remaining = tick(c.remaining,dt);
  if (c.key==='leap') {
    const progress = 1-c.remaining/c.duration;
    const u=Math.min(1,Math.max(0,(progress-.14)/.86));
    const height=u<.45?1-(1-u/.45)**2:1-((u-.45)/.55)**3;
    b.airborne=Math.max(0,height);
    b.z = c.startZ*(1-u*u*(3-2*u));
  }
  for (const z of g.zones) z.remaining = tick(z.remaining,dt);
  const due = g.zones.filter(z=>!z.remaining);
  if (due.length || !c.remaining) {
    c.resolved++;
    impact(g,c,due);
    g.zones = g.zones.filter(z=>z.remaining);
    if (c.key==='pulse' && c.resolved<c.hits) {
      // Count backwards from the cast deadline so rounding to a simulation
      // frame can't drop the last hit of a long stomp sequence.
      const duration = c.remaining-(c.hits-c.resolved-1)*.62;
      zone(g,'circle',origin,{r:g.radius,duration,wave:c.resolved+1});
    }
  }
  if (c.remaining || g.phase!=='fight') return;
  b.cast = null;
  b.next = c.key==='bombs'?.31:b.stage===1 ? 1.65 : b.stage===4 ? .98 : 1.26;
  for (const p of g.players) p.goal = null;
  if (c.key==='burst'&&!g.drill) enterStage(g,4);
}

function bossTurn(g,dt) {
  const b = g.boss;
  tickBombs(g,dt);
  tickAdds(g,dt);
  if (g.prison) {
    g.prison.remaining = tick(g.prison.remaining,dt);
    if (!g.prison.remaining) {
      const victim = g.players[g.prison.target];
      g.prison = null;
      down(g,victim,false);
    }
  }
  if (b.core?.hp) {
    b.core.remaining = tick(b.core.remaining,dt);
    if (!b.core.remaining) return finish(g,'lost','熔心引爆');
  }
  if (b.cast) return tickCast(g,dt);
  if (g.time>=ENRAGE-5) return cast(g,'doom');
  if (b.followup) {
    const next=b.followup;
    b.followup='';
    return cast(g,next);
  }
  if (!g.drill&&!g.bombs.length&&!g.prison) {
    if (b.stage<3 && b.hp<=floorHP(b))return enterStage(g,b.stage+1);
    if (b.stage===3 && !b.core.hp)return cast(g,'burst');
  }
  const target = g.players.find(p=>alive(p) && !p.trapped);
  if (!target) return;
  b.yaw = angle(b,target);
  b.next = tick(b.next,dt);
  b.auto = tick(b.auto,dt);
  if (!b.next) {
    if(g.drill&&g.drill!=='core'){
      const key=({rim:['leap'],rain:['bombs','rush'],twins:['twins','stars'],siege:['siege']})[g.drill][b.sequence];
      if (key) {b.sequence++;cast(g,key);}
      return;
    }
    const pattern = patterns[b.stage];
    cast(g,pattern[b.sequence++ % pattern.length]);
  } else if (!b.auto) {
    hit(g,target,b.stage===4 ? 175 : 155);
    b.auto = 1.65;
  }
}

function formation(g,p) {
  const [x,z] = spawn[p.id];
  const spot={x,z:z+g.boss.z+2.5-(melee(p)?0:1)};
  const r=Math.hypot(spot.x,spot.z);
  if (r>=g.radius-1) {
    spot.x*=(g.radius-1)/r;
    spot.z*=(g.radius-1)/r;
  }
  return spot;
}

// Public, side-effect-free suggestion using the very same zone and impulse
// calculations that resolve hits. Each bot commits to a route until the
// next wave, change of target, or forced movement.
export function safePoint(g,p) {
  const b = g.boss, c = b.cast;
  if (c?.key==='leap') {
    const a = angle(origin,p);
    const r=c.nextRadius-3.8;
    return {x:r*Math.sin(a),z:r*Math.cos(a)};
  }
  const {at:target,to}=targetFor(g,p);
  if(g.gap||to==='bomb'){
    const point=g.gap||target;
    const a=p.id*Math.PI*.5;
    return {x:point.x+.72*Math.sin(a),z:point.z+.72*Math.cos(a)};
  }
  let home = formation(g,p);
  if(g.adds.length&&p.id===0)home={x:-5.8,z:3};
  const avoid=c&&!['doom','burst','pulse','chain','bombs','twins'].includes(c.key);
  const danger=incomingZones(g);
  if(!avoid&&!g.prison&&!g.adds.length&&!g.pools.length&&!g.bombs.length&&c?.key!=='chain')return home;
  const originYaw = angle(b,p);
  let best = home, bestCost = Infinity;
  for (let i=0;i<40;i++) {
    const yaw = originYaw+i*Math.PI/20;
    const right = Math.sin(yaw), forward = Math.cos(yaw);
    for (let r=2.85;r<g.radius+2.5;r+=.5) {
      const spot = {x:b.x+r*right,z:b.z+r*forward};
      if (Math.hypot(spot.x,spot.z)>g.radius-.5) continue;
      let cost = distance(p,spot)+.45*distance(home,spot);
      const extra = distance(spot,target)-rangeOf(p)+.3;
      if (extra>0) cost += (target!==b?4:1.1)*extra;
      if(g.adds.length&&p.id===0)cost+=distance(home,spot)*1.35;
      if (c?.key==='chain') cost += 1.45*Math.abs(r-3.3);
      // Prefer a reachable route around the colossus.
      if (Math.cos(yaw-originYaw)<-.25) cost+=3.1;
      for(const pool of g.pools)if(inZone(spot,pool,.42))cost+=18;
      for (const z of danger) {
        if(z.pierce){
          const end=predictKnock(g,spot,z);
          if(Math.hypot(end.x,end.z)>g.radius-.48)cost+=400;
          cost+=.25*r;
        }else if(z.wave&&z.flight!=null){
          if(inZone(spot,z,.45))cost+=z.remaining>3.2?1.7:120/(z.remaining+.25);
        }else if(z.push||avoid){
          if(inZone(spot,z,.41))cost+=125/(z.remaining+.2);
        }
      }
      if (cost>=bestCost) continue;
      for (const ally of g.players) {
        if (ally!==p && alive(ally)) cost+=Math.max(0,1.55-distance(spot,ally.goal || ally));
      }
      if (cost<bestCost) {best=spot; bestCost=cost;}
    }
  }
  return best;
}

function botInput(g,p,dt) {
  const b = g.boss, c = b.cast;
  const raidwide = c && ['pulse','burst','doom'].includes(c.key);
  const plan = [g.zones[0]?.id||c?.key,g.prison?.target,g.bombs[0]?.id,g.gap?.x,
    g.adds[0]?.cast?.id,g.adds[1]?.cast?.id,g.pools[0]?.id,
    g.adds.length||g.bombs.length?Math.floor(g.time*3):0].join('/');
  const react = c && c.duration-c.remaining < .28+p.id*.045;
  if ((!p.goal || p.goal.plan!==plan) && !react) {
    p.goal = {...safePoint(g,p),plan};
  }
  let x = (p.goal?.x ?? p.x)-p.x;
  let z = (p.goal?.z ?? p.z)-p.z;
  const d = Math.hypot(x,z);
  if (d>.13) {
    x/=d; z/=d;
    // Follow a tangent around the boss if the shortest path is obstructed.
    const bx=b.x-p.x, bz=b.z-p.z, along=x*bx+z*bz, cross=x*bz-z*bx;
    if (c?.key!=='leap' && along>0 && along<d && Math.abs(cross)<bossSize+.12) {
      const a = Math.atan2(bx,bz)+Math.sign(cross || 1)*Math.asin(Math.min(1,(bossSize+.14)/Math.hypot(bx,bz)));
      x=Math.sin(a); z=Math.cos(a);
    }
  } else x=z=0;
  const keys = [];
  if (!raidwide && !['leap','wave','recoil','siege'].includes(c?.key) &&
      incomingZones(g).some(zone=>zone.remaining<.21 && inZone(p,zone))) keys.push(4);
  p.think = tick(p.think,dt);
  if (!p.think) {
    p.think = .55;
    keys.push(0);
    const party = g.players.filter(alive);
    if (p.role==='healer') {
      const low = party.filter(q=>q.maxHp-q.hp>=180);
      if (party.some(q=>q.hp<=q.maxHp*.74)) keys.push(1);
      if (low.length>=2 || party.some(q=>q.hp<q.maxHp*.45)) keys.push(2);
      if (low.length>=3 || party.some(q=>q.hp<q.maxHp*.35)) keys.push(3);
    } else {
      keys.push(1,3);
      if (p.role==='blade') {
        if (p.hp<p.maxHp*.85) keys.push(2);
      } else if (raidwide && !c.resolved && g.zones[0]?.remaining<(p.role==='tank'?1.2:.58) &&
                 party.some(q=>q.shield<g.zones[0].remaining)) keys.push(2);
    }
  }
  return {x,z,keys};
}

function move(g,p,x,z,knocked) {
  p.x+=x;
  p.z+=z;
  if (!knocked && g.boss.cast?.key!=='leap' && distance(p,g.boss)<bossSize) {
    const yaw = angle(g.boss,p);
    p.x=g.boss.x+bossSize*Math.sin(yaw);
    p.z=g.boss.z+bossSize*Math.cos(yaw);
  }
  const r = Math.hypot(p.x,p.z);
  if (knocked) {
    if (r>g.radius) down(g,p,true);
  } else if (r>g.radius-.15) {
    p.x*=(g.radius-.15)/r;
    p.z*=(g.radius-.15)/r;
  }
}

export function targetFor(g,p) {
  const b=g.boss;
  if (g.prison)return {to:'prison',at:g.prison};
  const fuse=g.bombs.find(z=>z.weak);
  if (fuse)return {to:'bomb',at:fuse,locked:!fuse.landed||fuse.duration-fuse.remaining<1.2};
  if (g.adds.length){
    const at=g.adds.find(a=>a.id===p.focus)||g.adds[0];
    return {to:'add',at,locked:at.age<.65};
  }
  if (b.core?.hp)return {to:'core',at:b};
  return {to:'boss',at:b,locked:b.immune||b.hp<=floorHP(b)||!!g.drill};
}

export function selectFocus(g,p,id) {
  if(g.phase!=='fight'||!g.adds.some(a=>a.id===id))return;
  p.focus=id;
  p.goal=null;
}

function attack(g,p,skill,damage) {
  const b = g.boss, {to,at:pos,locked} = targetFor(g,p);
  if (locked) return;
  const victim = to==='core' ? b.core : pos;
  const floor = to==='boss' ? floorHP(b) : 0;
  const amount = Math.min(victim.hp-floor,damage);
  p.damage+=amount;
  victim.hp-=amount;
  emit(g,'attack',p,{player:p.id,skill,tx:pos.x,tz:pos.z,amount,to,mark:pos.id});
  if (victim.hp>floor) return;
  if(to==='add'){
    g.adds=g.adds.filter(a=>a!==pos);
    for(const q of g.players){
      if(q.focus===pos.id)q.focus=0;
      q.goal=null;
    }
    g.pools.push({id:++g.serial,type:'circle',x:pos.x,z:pos.z,r:2.25,remaining:12,duration:12});
    emit(g,'shatter',pos,{add:pos.id,sign:pos.sign});
    if(g.drill==='twins'&&!g.adds.length)g.solved=true;
  }else if(to==='bomb'){
    g.bombs=g.bombs.filter(z=>z!==pos);
    g.gap={x:pos.x,z:pos.z,r:1.78};
    if(b.cast)b.cast.hint='进入青色缺口，避开爆炸';
    emit(g,'disarm',pos,{});
  }else if (to==='prison') {
    const rescued = g.players[pos.target];
    rescued.trapped = false;
    rescued.invuln = Math.max(rescued.invuln,1.45);
    for (const q of g.players) if (alive(q)) q.anchor=5;
    emit(g,'break',pos,{target:pos.target});
    g.prison = null;
  } else if (to==='core') {
    emit(g,'core',b,{broken:true});
    b.immune = true;
    if(g.drill==='core')g.solved=true;
  } else if (b.stage<4) b.immune = true;
}

function useSkill(g,p,i) {
  const def = SKILLS[p.role][i];
  if (p.cd[i]) return;
  if (def.damage) {
    const aim=targetFor(g,p);
    if (aim.locked || (i!==3 && distance(p,aim.at)>rangeOf(p))) return;
    attack(g,p,i,def.damage);
  }
  if (def.shield) {
    for (const q of g.players.filter(alive)) {
      q.shield=Math.max(q.shield,def.shield);
      emit(g,'shield',q,{player:p.id,target:q.id,skill:i});
    }
  }
  if (def.heal) {
    let party = g.players.filter(q=>alive(q) && q.hp<q.maxHp);
    if (def.self) party = [p];
    if (def.single) party = party.sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp).slice(0,1);
    if (!party.length && !def.damage) return;
    for (const q of party) {
      const amount = Math.min(q.maxHp-q.hp,def.heal);
      if (!amount) continue;
      q.hp+=amount;
      p.healing+=amount;
      emit(g,'heal',q,{player:p.id,target:q.id,skill:i,amount});
    }
  }
  p.cd[i] = def.cd;
}

function playerTurn(g,p,input,dt) {
  for (let i=0;i<5;i++) p.cd[i]=tick(p.cd[i],dt);
  for (const timer of ['auto','invuln','shield','anchor']) p[timer]=tick(p[timer],dt);
  if (!alive(p)) {
    if (!p.revive) return;
    p.revive=tick(p.revive,dt);
    if (!p.revive) {
      p.hp=Math.round(p.maxHp*.65);
      Object.assign(p,formation(g,p));
      p.fell=false;
      p.anchor=p.invuln=3;
      emit(g,'revive',p,{target:p.id});
    }
    return;
  }
  if (p.trapped) return;
  if (p.knock) {
    const t=Math.min(p.knock,dt);
    move(g,p,p.dx*t,p.dz*t,true);
    p.knock=tick(p.knock,dt);
    return;
  }
  if (!p.human) input=botInput(g,p,dt);
  const keys=input?.keys ?? [];
  const x=input?.x || 0, z=input?.z || 0;
  const length=Math.hypot(x,z);
  if (keys.includes(4) && !p.cd[4]) {
    const yaw=length ? Math.atan2(x,z) : angle(p,g.boss)+Math.PI/2;
    p.dx=Math.sin(yaw)*18;
    p.dz=Math.cos(yaw)*18;
    p.dash=.2;
    p.invuln=Math.max(.48,p.invuln);
    p.cd[4]=roll.cd;
    emit(g,'dash',p,{player:p.id});
  }
  p.moving=!!(length || p.dash);
  if (p.dash) {
    const t=Math.min(dt,p.dash);
    move(g,p,p.dx*t,p.dz*t,false);
    p.dash=tick(p.dash,dt);
  } else {
    const k=speed*(p.slow?.54:1)*dt/Math.max(1,length);
    move(g,p,x*k,z*k,false);
  }
  const {at:target,locked} = targetFor(g,p);
  p.yaw=angle(p,target);
  if (!p.auto && !locked && distance(p,target)<=rangeOf(p)) {
    attack(g,p,-1,ROLES[p.role].auto);
    p.auto=1.6;
  }
  for (let i=0;i<4;i++) if (keys.includes(i)) useSkill(g,p,i);
}

function finish(g,phase,reason) {
  g.phase=phase;
  g.reason=reason;
  g.zones=[];
  g.boss.cast=null;
  for (const p of g.players) p.moving=false;
}

export function step(g,inputs,dt) {
  if (g.phase==='countdown') {
    g.countdown=tick(g.countdown,dt);
    if (!g.countdown){
      g.phase='fight';
      if(g.drill){
        g.revives=0;
        // Match the final phase's usual cooldown window. Otherwise four fresh
        // limit skills would destroy the target during its entrance.
        if(g.drill==='twins'||g.drill==='siege')for(const p of g.players)p.cd[3]=12;
        if(g.drill==='core')enterStage(g,3);
      }
    }
    return;
  }
  if (g.phase!=='fight') return;
  g.time+=dt;
  while (g.events.length && g.time-g.events[0].t>.7) g.events.shift();
  for (const p of g.players) playerTurn(g,p,inputs?.[p.id],dt);
  if (!alive(g.boss)) return finish(g,'won','巨像已倒下');
  bossTurn(g,dt);
  if (g.phase!=='fight') return;
  if (g.time>=ENRAGE) return finish(g,'lost','巨像狂暴');
  const humans=g.players.filter(p=>p.human);
  if(g.drill){
    const lost=humans.find(p=>!alive(p));
    if(lost)return finish(g,'lost',lost.name+(lost.fell?'坠落':'倒地'));
    if(g.solved||g.time>=DRILLS[g.drill].limit){
      const pass=g.solved||g.drill==='rain'||g.drill==='rim';
      return finish(g,pass?'won':'lost',pass?'演练通过':'演练超时');
    }
  }
  if (!(humans.length ? humans : g.players).some(p=>alive(p) || p.revive)) {
    finish(g,'lost','队伍已倒下');
  }
}
