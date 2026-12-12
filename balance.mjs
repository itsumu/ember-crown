// Replay all compositions with skill presses and finite response times.
// No direct position, cooldown or encounter state changes after the pull.
import {createGame,step,startGame,safePoint,DRILLS,ENRAGE} from './sim.mjs';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
export function battle(mask,drill='',lag=13,verbose=false){
  const g=createGame(),goals=[],casts=[],events={},losses=[];
  for(const p of g.players)p.human=!!(mask&(1<<p.id));
  startGame(g,drill);
  let frame=0,prev='',last=0;
  while(['countdown','fight'].includes(g.phase)&&frame<30*(ENRAGE+6)){
    const c=g.boss.cast;
    const inputs=g.players.map(p=>{
      if(!p.human||g.phase!=='fight'||!p.hp||p.trapped||p.knock)return {};
      if(!goals[p.id]||(!(frame%5)&&(!c||c.duration-c.remaining>=lag/30)))goals[p.id]=safePoint(g,p);
      const a=goals[p.id],keys=[0,1,3];
      if(p.id===1||p.id===2||c&&['pulse','burst','leap'].includes(c.key)&&c.remaining<3&&!p.shield)keys.push(2);
      const axis=d=>Math.abs(d)>.19?Math.sign(d):0;
      return {x:axis(a.x-p.x),z:axis(a.z-p.z),keys};
    });
    step(g,inputs,1/30);
    frame++;
    const key=g.boss.cast?.key;
    if(key&&key!==prev){
      casts.push(key);
      if(verbose)console.log(g.time.toFixed(1),key,g.boss.hp,g.players.map(p=>p.hp),g.adds.map(a=>a.hp));
    }
    prev=key;
    for(const e of g.events)if(e.id>last){
      last=e.id;
      events[e.type]=(events[e.type]||0)+1;
      if(e.type==='down'){
        losses.push([g.time.toFixed(2),e.target,key,e.fall?'fell':'down']);
        if(verbose)console.log('loss',losses.at(-1));
      }
    }
  }
  return {mask,drill,lag,phase:g.phase,reason:g.reason,time:g.time.toFixed(1),revives:g.revives,losses,events,casts,hp:g.boss.hp,core:g.boss.core?.hp};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const runs=[];
  for(const mask of process.argv[2]?[Number(process.argv[2])]:Array.from({length:15},(_,i)=>i+1)){
    for(const drill of process.argv[2]?[process.argv[3]||'']:['',...Object.keys(DRILLS)]){
      const r=battle(mask,drill,Number(process.argv[4]||13),!!process.argv[2]);
      runs.push(r);
      if(process.argv[2])console.log(r);
      if (!drill||r.phase!=='won')console.log(mask,drill||'raid',r.phase,r.reason,r.time,r.losses,r.events.disarm,r.events.shatter);
    }
  }
  console.log(runs.filter(r=>r.phase==='won').length+'/'+runs.length+' runs cleared');
  assert.ok(runs.every(r=>r.phase==='won'));
}
