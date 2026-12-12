// Editor-only recording inputs. Every take goes through the same party,
// AI, targeting and 30 Hz simulation as a live room. Capture never sets
// positions, HP, cast timers, loot or outcomes.
import {Party} from '../net.mjs'
import {safePoint} from '../sim.mjs'
import {pathToFileURL} from 'node:url'

export const tick=30
const copy=x=>JSON.parse(JSON.stringify(x))
export function take(name,duration=155,full=true){
  const slot=({blade:2,staff:3,medic:1})[name]??0
  const party=new Party(),peer={}
  party.join(peer,slot,['流火','晨露','风行','清霄'][slot])
  const g=party.game
  const tape=[],cues=[]
  let last=0,goal,lastCast='',frame=0
  if(name!=='lobby'){
    party.action(peer,{type:'start'})
    for(let i=0;i<90;i++)party.tick()
  }
  function save(keys){
    const events=g.events.filter(e=>e.id>last)
    last=g.serial
    const key=g.boss.cast?.key??''
    if(key&&key!==lastCast)cues.push([frame/tick,key,g.boss.hp])
    lastCast=key
    for(const e of events){
      if(['heal','attack','shield'].includes(e.type)&&e.player!==slot&&e.skill!==3)continue
      if(e.type==='attack'&&e.skill!==3)continue
      if(['hit','land'].includes(e.type))continue
      if(e.type==='impact'&&e.zone!==events.find(a=>a.type==='impact').zone)continue
      if(e.type==='blast'&&e.zone!==events.find(a=>a.type==='blast').zone)continue
      cues.push([frame/tick,e.type==='impact'?'*'+e.key:e.type,e.type==='attack'?e.player:e.target??e.broken??e.zone?.wave??''])
    }
    if(full)tape.push({g:copy({...g,events}),keys})
  }
  save([])
  for(frame=1;frame<=Math.ceil(duration*tick);frame++){
    const p=g.players[slot],c=g.boss.cast
    let x=0,z=0,keys=[]
    if(g.phase==='fight'){
      if(name==='roll'){
        if(frame===115){x=1;keys=[4]}
        if(frame===132)keys=[0]
        if(frame===153)keys=[1]
        if(frame===177)keys=[3]
      }else if(name==='miss'){
        if(frame===61)keys=[0]
      }else{
        if(!goal||!((frame+89)%5)&&(!c||c.duration-c.remaining>=13/30))goal=safePoint(g,p)
        const axis=d=>Math.abs(d)>.19?Math.sign(d):0
        x=axis(goal.x-p.x);z=axis(goal.z-p.z)
        keys=[0,1,3]
        if(slot===1||slot===2||c&&['pulse','burst','leap'].includes(c.key)&&c.remaining<3&&!p.shield)keys.push(2)
        if(name==='blade'&&frame<90)keys=frame===42?[3]:[]
        if(name==='staff'&&frame<90)keys=frame===41?[3]:[]
        if(name==='guard'&&frame<310){
          keys=frame===30?[2]:frame===162?[0]:frame===208?[1]:[]
          x=0;z=frame<=18?1:0
        }
      }
      party.action(peer,{type:'input',x,z,keys})
      party.tick()
    }
    save(keys)
  }
  return {name,slot,tape,cues,end:g.time,result:g.phase}
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const data=take(process.argv[2]||'raid',Number(process.argv[3]||155),false)
  for(const [t,c,x] of data.cues)console.log(t.toFixed(2),c,x)
  console.log(data.result,data.end)
}
