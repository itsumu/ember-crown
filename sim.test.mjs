import test from 'node:test';
import assert from 'node:assert/strict';
import {createGame, startGame, resetGame, step, inZone, safePoint, nextKnock, predictKnock, SKILLS, ENRAGE} from './sim.mjs';

const dt = 1/30;
function run(g,frames,inputs=[]) {
  for (let i=0;i<frames;i++) step(g,inputs,dt);
}

function fight(humans=[0,1,2,3]) {
  const g = createGame();
  for (const id of humans) g.players[id].human = true;
  startGame(g);
  run(g,90);
  assert.equal(g.phase,'fight');
  return g;
}

test('countdown blocks combat, resetting preserves names and control',()=>{
  const g = createGame();
  Object.assign(g.players[2],{name:'晨光',human:true});
  startGame(g);
  run(g,89,[{keys:[0]}]);
  assert.equal(g.phase,'countdown');
  assert.equal(g.boss.hp,g.boss.maxHp);
  run(g,60,[{keys:[1]}]);
  assert.ok(g.boss.hp<g.boss.maxHp);
  const serial = g.serial;
  resetGame(g);
  assert.equal(g.phase,'lobby');
  assert.equal(g.players[2].name,'晨光');
  assert.equal(g.players[2].human,true);
  assert.equal(g.boss.hp,g.boss.maxHp);
  assert.equal(g.events.length,0);
  assert.equal(g.serial,serial);
});

test('zone geometry matches line orientation, radius and safe inner circle',()=>{
  const line = {type:'line',x:0,z:0,yaw:Math.PI/2,width:4,length:10};
  assert.ok(inZone({x:9,z:1},line));
  assert.ok(!inZone({x:-1,z:0},line));
  assert.ok(!inZone({x:0,z:-4},line));
  assert.ok(!inZone({x:11,z:0},line));
  const ring = {type:'ring',x:0,z:0,r:10,inner:5};
  assert.ok(!inZone({x:2,z:2},ring));
  assert.ok(inZone({x:6,z:2},ring));
  assert.ok(!inZone({x:8,z:8},ring));
  assert.ok(inZone({x:0,z:0},{...ring,type:'circle'}));
});

test('role actions have cooldown, range, lowest-health targeting and capped healing',()=>{
  const g = fight();
  const [tank,healer,blade,mage] = g.players;
  tank.hp = 1300;
  blade.hp = 850;
  mage.hp = 950;
  tank.z = 10;
  const keys = [{keys:[0]}, {keys:[1]}, {keys:[0]}];
  run(g,2,keys);
  assert.equal(tank.cd[0],0);
  assert.equal(tank.damage,0);
  assert.equal(blade.damage,SKILLS.blade[0].damage);
  assert.equal(blade.hp,850+SKILLS.healer[1].heal);
  assert.equal(healer.healing,SKILLS.healer[1].heal);
  step(g,[null,{keys:[2]}],dt);
  assert.equal(mage.hp,mage.maxHp);
  assert.equal(blade.hp,blade.maxHp);
  assert.equal(tank.hp,1300+SKILLS.healer[2].heal);
  assert.equal(mage.cd.length,5);
});

test('lethal knockback, shared revival, iframe and team shield',()=>{
  const g = fight([0]);
  run(g,125);
  assert.equal(g.boss.cast.key,'rush');
  const shielded = structuredClone(g), rolled = structuredClone(g);
  step(shielded,[{keys:[2]}],dt);
  step(rolled,[{keys:[4],x:1}],dt);
  run(shielded,23);
  run(rolled,23);
  run(g,24);
  const p = g.players[0];
  assert.ok(g.events.some(e=>e.type==='down' && e.target===0 && e.fall));
  assert.equal(p.hp,0);
  assert.equal(g.revives,1);
  assert.equal(rolled.players[0].hp,1676);
  assert.ok(shielded.players.every(q=>q.shield>0));
  assert.ok(shielded.players[0].hp>0 && shielded.players[0].hp<rolled.players[0].hp);
  run(g,150);
  assert.ok(p.hp>0 && p.invuln>0);
  assert.ok(g.events.some(e=>e.type==='revive'));
});

test('state replay is deterministic across JSON snapshots and AI handover',()=>{
  const g = fight([0,1]);
  run(g,75);
  const copy = JSON.parse(JSON.stringify(g));
  for (const game of [g,copy]) {
    game.players[0].human = false;
    game.players[3].human = true;
    run(game,450,[null,{keys:[0,1]},null,{x:1,z:1,keys:[1,4]}]);
  }
  assert.deepEqual(g,copy);
  assert.ok(g.players.every(p=>p.fell || Math.hypot(p.x,p.z)<=g.radius));
});

test('enrage ends the encounter even through shields',()=>{
  const g = fight();
  g.time = ENRAGE-5;
  run(g,2);
  assert.equal(g.boss.cast.key,'doom');
  run(g,150,[{keys:[2]}]);
  assert.equal(g.phase,'lost');
});

test('cone geometry includes the centerline across the ±π angle boundary',()=>{
  const cone={type:'cone',x:0,z:0,r:7,yaw:Math.PI-.1,half:.6};
  assert.ok(inZone({x:-.2,z:-4},cone));
  assert.ok(!inZone({x:3,z:0},cone));
  assert.ok(!inZone({x:0,z:-8},cone));
});

function setupCast(stage,index) {
  const g=fight();
  g.radius=[0,12,10.5,10.5,9][stage];
  Object.assign(g.boss,{stage,sequence:index,z:stage===1?-2.5:0,next:0});
  step(g,[],dt);
  return g;
}

test('knock projection respects directional lanes, shield strength and radial source',()=>{
  const g=setupCast(1,0);
  const [z]=g.zones, p=g.players[0];
  assert.equal(z.push,11.8);
  const full=predictKnock(g,p,z);
  assert.ok(full.fall);
  assert.ok(full.dz>.95 && full.dx<0);
  p.shield=z.remaining+.25;
  assert.equal(predictKnock(g,p,z).distance,full.distance*.5);
  assert.equal(predictKnock(g,p,z).fall,false);
  p.shield=.05;
  assert.equal(predictKnock(g,p,z).distance,full.distance);
  const radial = predictKnock(g,p,{...z,type:'circle',ox:p.x+1,oz:p.z});
  assert.equal(radial.dx,-1);
});

test('overlapping telegraphs pick the next hit, preserving tie order',()=>{
  const g=setupCast(2,1),p=g.players[0];
  const first={...g.zones[0],x:p.x-1,ox:p.x-1,z:p.z,oz:p.z};
  const second={...first,x:p.x+1,ox:p.x+1,remaining:first.remaining+.96};
  g.zones=[first,second];
  assert.equal(nextKnock(g,p).dx,1);
  g.zones.reverse();
  assert.equal(nextKnock(g,p).dx,1);
  second.remaining=first.remaining;
  assert.equal(nextKnock(g,p).dx,-1);
  p.anchor=4;
  assert.equal(nextKnock(g,p).distance,0);
});

for (const [key,stage,index] of [['rush',1,0],['stars',1,2],['wave',4,2],['vents',2,1],['cross',2,2],['cleave',4,0]]) {
  test(key+' sends a stationary player to the displayed landing point',()=>{
    const g=setupCast(stage,index), p=g.players[0], zone=g.zones[0];
    assert.equal(g.boss.cast.key,key);
    if(key==='rush'||key==='cross')p.shield=6;
    if(key==='stars')p.x+=.9;
    if(key==='vents')Object.assign(p,{x:zone.x+.9,z:zone.z});
    const predicted=nextKnock(g,p);
    assert.ok(predicted && predicted.distance>0 && !predicted.fall);
    run(g,Math.ceil(zone.remaining/dt));
    assert.ok(p.knock>0);
    run(g,Math.ceil(p.knock/dt));
    assert.ok(!p.fell);
    assert.ok(Math.hypot(p.x-predicted.x,p.z-predicted.z)<1e-6);
  });
}

test('a protected player at the rim still falls to the wave, a close one survives',()=>{
  const g=setupCast(4,2);
  assert.equal(g.boss.cast.key,'wave');
  const [close,far,anchored]=g.players;
  Object.assign(close,{x:0,z:3.1});
  Object.assign(far,{x:0,z:5,shield:5,invuln:5});
  Object.assign(anchored,{x:0,z:5,anchor:5});
  const predicted=predictKnock(g,close,g.zones[0]);
  assert.ok(!predicted.fall);
  assert.ok(predictKnock(g,far,g.zones[0]).fall);
  assert.equal(predictKnock(g,anchored,g.zones[0]).distance,0);
  run(g,98);
  assert.ok(far.fell);
  assert.equal(close.hp,1720);
  assert.ok(Math.abs(close.z-predicted.z)<1e-6);
  assert.equal(anchored.z,5);
  assert.ok(g.events.some(e=>e.type==='knock' && e.fall && e.target===far.id));
});

test('the boss clamps at the phase gate, leaps and collapses the outer ring',()=>{
  const g=fight(), b=g.boss, threshold=Math.ceil(b.maxHp*.76);
  b.hp=threshold+1;
  const attacks=g.players.map(()=>({keys:[0,1,3]}));
  step(g,attacks,dt);
  assert.equal(b.hp,threshold);
  assert.equal(b.cast.key,'leap');
  assert.equal(b.cast.nextRadius,10.5);
  assert.ok(b.immune);
  const [,near,edge,far]=g.players;
  Object.assign(near,{x:0,z:2});
  Object.assign(edge,{x:11,z:0,shield:5,invuln:5});
  Object.assign(far,{x:0,z:8.5});
  run(g,57,attacks);
  assert.ok(b.airborne>.99);
  assert.equal(g.radius,12);
  assert.equal(b.hp,threshold);
  run(g,57,attacks);
  assert.equal(b.airborne,0);
  assert.equal(b.z,0);
  assert.equal(b.immune,false);
  assert.equal(g.radius,10.5);
  assert.ok(edge.fell);
  assert.ok(near.maxHp-near.hp>far.maxHp-far.hp);
});

test('multi-stomps resolve at separate times and every vent wave detonates',()=>{
  for (const [stage,index,hits] of [[1,1,3],[2,5,4],[4,4,5]]) {
    const g=setupCast(stage,index), times=new Map();
    while (g.boss.cast) {
      step(g,[],dt);
      for (const e of g.events) if (e.type==='impact') times.set(e.zone.wave,e.t);
    }
    assert.equal(times.size,hits);
    for (let n=2;n<=hits;n++) assert.ok(Math.abs(times.get(n)-times.get(n-1)-.62)<=dt);
  }
  const g=setupCast(2,1);
  assert.equal(g.boss.cast.key,'vents');
  assert.equal(new Set(g.zones.map(z=>z.remaining)).size,3);
  const waves=new Map();
  while (g.boss.cast) {
    step(g,[],dt);
    for (const e of g.events) if (e.type==='impact') waves.set(e.zone.wave,e.t);
  }
  assert.equal(waves.size,3);
  assert.ok(waves.get(3)-waves.get(1)>1.85);
});

test('crystal locks a non-tank until allies shatter it or the timer expires',()=>{
  const g=setupCast(2,0);
  while(g.boss.cast) step(g,[],dt);
  const prison=g.prison, trapped=g.players[prison.target];
  assert.notEqual(prison.target,0);
  assert.ok(trapped.trapped);
  const untouched=structuredClone(g);
  for (const p of untouched.players) {
    p.invuln=15;
    p.auto=15;
  }
  run(untouched,256);
  assert.equal(untouched.prison,null);
  assert.equal(untouched.players[prison.target].hp,0);
  for (const ally of g.players) ally.auto=2;
  const hp=g.boss.hp;
  const inputs=[];
  inputs[prison.target]={x:1,z:0,keys:[0,3,4]};
  run(g,3,inputs);
  assert.equal(prison.x,trapped.x);
  assert.equal(prison.hp,prison.maxHp);
  assert.equal(trapped.cd[3],0);
  step(g,[{keys:[3]},{keys:[3]},{keys:[3]}],dt);
  assert.equal(g.boss.hp,hp);
  assert.ok(g.events.some(e=>e.type==='attack' && e.to==='prison'));
  assert.ok(g.events.some(e=>e.type==='break' && e.target===prison.target));
  assert.equal(g.prison,null);
  assert.ok(!trapped.trapped);
  assert.ok(g.players.every(p=>p.anchor>=4.95));
});

test('the exposed core has an independent, lethal deadline',()=>{
  const g=fight();
  Object.assign(g.boss,{stage:2,hp:Math.ceil(g.boss.maxHp*.46),z:0});
  g.radius=10.5;
  step(g,[],dt);
  const hp=g.boss.hp;
  assert.equal(g.boss.stage,3);
  const core=g.boss.core;
  step(g,[{keys:[0]}],dt);
  assert.ok(core.hp<core.maxHp);
  assert.ok(g.events.some(e=>e.type==='attack' && e.to==='core'));
  assert.equal(g.boss.hp,hp);
  core.remaining=.2;
  run(g,7);
  assert.equal(g.phase,'lost');
  assert.equal(g.reason,'熔心引爆');
  assert.equal(g.revives,2);
});

// Follow the markings with ordinary directional inputs, responding after
// 420 ms. The player uses the same five actions as a browser client.
function controls(g,p,goals,frame) {
  const c=g.boss.cast, keys=[0,1,3];
  if (p.id===1 || p.id===2 || (c && ['pulse','burst'].includes(c.key) && c.remaining<3.1 && !p.shield)) keys.push(2);
  if (!goals[p.id] || (frame%5===0 && (!c || c.duration-c.remaining>.42))) goals[p.id]=safePoint(g,p);
  const home=goals[p.id];
  const axis=d=>Math.abs(d)>.16 ? Math.sign(d) : 0;
  return {x:axis(home.x-p.x),z:axis(home.z-p.z),keys};
}

for (const ids of [[0],[1],[2],[3],[0,1,2,3]]) {
  const label=ids.length===1 ? 'slot '+ids[0]+' with three bots' : 'four players';
  test(label+' can win through all four stages',()=>{
    const g=fight(ids), goals=[], stages=new Set(), casts=new Set(), radii=new Set();
    let frame=0, serial=0, bossDamage=0, coreDamage=0, rescued=0;
    while(g.phase==='fight' && g.time<ENRAGE+1) {
      const inputs=g.players.map(p=>p.human ? controls(g,p,goals,frame) : {});
      step(g,inputs,dt);
      frame++;
      if(g.boss.cast) casts.add(g.boss.cast.key);
      stages.add(g.boss.stage);
      radii.add(g.radius);
      for (const e of g.events) {
        if (e.id<=serial) continue;
        serial=e.id;
        if (e.type==='attack' && e.to==='boss') bossDamage+=e.amount;
        if (e.type==='attack' && e.to==='core') coreDamage+=e.amount;
        if (e.type==='break') rescued++;
      }
    }
    assert.equal(g.phase,'won');
    assert.ok(g.time>100 && g.time<180);
    assert.deepEqual([...stages],[1,2,3,4]);
    assert.deepEqual([...radii],[12,10.5,9]);
    assert.ok(['rush','wave','pulse','chain','vents','leap','cross','burst','cleave'].every(key=>casts.has(key)));
    assert.equal(bossDamage,g.boss.maxHp);
    assert.equal(coreDamage,8500);
    assert.ok(rescued>=2);
    assert.ok(g.players.every(p=>p.damage>0));
    assert.ok(g.players[1].healing>0);
  });
}

test('AI cannot clear an encounter on behalf of an idle player',()=>{
  for (let i=0;i<4;i++) {
    const g=fight([i]);
    run(g,(ENRAGE+1)*30);
    assert.equal(g.phase,'lost');
    assert.equal(g.revives,0);
    assert.equal(g.players[i].hp,0);
  }
});
