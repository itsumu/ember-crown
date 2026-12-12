// Re-render the game's Web Audio events on the final timeline. No access
// to system audio, microphone, other browser sessions or live players.
import {readFile,writeFile} from 'node:fs/promises'
import {recorder,footage,temp} from './record.mjs'
import {shots,fps,source,span,intro,bar} from './edit.mjs'

const rate=48000
const timeline=[]
const markers=[]
for(const s of shots){
  const {slot,tape}=footage(s)
  let nextTick=Math.ceil(s.from*30-.00001)
  for(let f=0;f<s.n;f++){
    const t=(s.start+f)/fps
    while(nextTick<=Math.floor(source(s,f)*30+1e-5)){
      const {g}=tape[nextTick++]
      const player=g.players[slot]
      const state={phase:g.phase,boss:{stage:g.boss.stage,cast:g.boss.cast,core:g.boss.core},
        bombs:g.bombs.slice(0,1),zones:g.zones.slice(0,1),adds:g.adds.map(({cast,x})=>({cast,x})),players:{[slot]:player}}
      timeline.push({t,slot,state,events:g.events})
      for(const event of g.events){
        if(['shatter','disarm','break','impact','summon','blast','down','dash','core'].includes(event.type)){
          const type=event.type==='impact'?event.key:event.type
          if(t-(markers.at(-1)?.[0]??-1)>.07||type!==markers.at(-1)[1])markers.push([t,type,s.id])
        }
      }
    }
  }
}
await writeFile(temp+'/markers.json',JSON.stringify(markers))
const cues=shots.map(s=>[s.id,s.start/fps])
const augmentation=`
  function cinema(cues){
    // Additional swells at title cuts. The combat accents use only game events.
    for (const [id,t] of cues) {
      if(id==='challenge'){
        tone(fx,t+.04,73.42,.13,2.98,'horn',{attack:.19,hold:.47,end:54.5,pan:-.12});
        drum(fx,t+.117,.19,.67);
      }
      if(['aim','dodge','rally','ascend','summon','laststand','crown'].includes(id)){
        const wide=['dodge','rally','crown'].includes(id);
        const length=wide?.81:.49;
        const at=t-length*.81;
        rush(fx,at,wide?.17:.081,length,175,2700,length*.78);
        rush(fx,t-.026,wide?.16:.085,wide?1.2:.5,1290,129,.04);
      }
      if(id==='rally'){
        drum(fx,t,.235,.71);
        for(const [i,n] of [62,69,74].entries())chime(fx,t+i*.112,n,.063,2.1)
      }
      if(id==='crown'){
        drum(fx,t,.316,.77);
        for(const [i,n] of [38,45,50,57,62,66,69].entries()){
          const at=t+i*.018;
          tone(fx,at,hz(n),i<3?.14:.072,4.33-i*.097,'horn',{attack:.108,hold:.72,pan:(i%2?.34:-.34)});
          tone(fx,at+.044,hz(n)*1.0027,.042,3.94,'bow',{attack:.21,hold:.82,pan:(i%2?-.68:.68)});
        }
        for(const [i,n] of [74,81,86].entries())chime(fx,t+.065+i*.187,n,.079,3.25)
        rush(fx,t,.159,3.3,840,119,.128);
      }
    }
  }
  return {unlock,setEnabled,event,sync,levels,ui,cinema};`
const script=(await readFile(new URL('../audio.mjs',import.meta.url),'utf8'))
  .replace("ctx = new Context({latencyHint:'interactive'})","ctx = globalThis.offline")
  .replace('const now = () => ctx.currentTime + 0.008;','const now = () => globalThis.cursor + .001;')
  .replace("ctx.resume().catch(()=>{});","void 0;")
  .replace('function play(i) {','function play(i) {return;')
  .replace('return {unlock,setEnabled,event,sync,levels,ui};',augmentation)
if(script.includes('ctx = new Context')||!script.includes('cinema(cues)'))throw new Error('audio binding changed')
await recorder(async browser=>{
  const page=await browser.newPage()
  const chunks=[]
  await page.exposeFunction('chunk',s=>chunks.push(Buffer.from(s,'base64')))
  const result=await page.evaluate(async({script,timeline,cues,span,rate})=>{
    const {createAudio}=await import(URL.createObjectURL(new Blob([script],{type:'text/javascript'})))
    const n=Math.round(rate*span)
    globalThis.offline=new OfflineAudioContext(2,n,rate)
    globalThis.cursor=0
    const engine=createAudio()
    engine.levels(0,1)
    engine.unlock()
    engine.cinema(cues)
    for(const {t,state,slot,events} of timeline){
      globalThis.cursor=t
      engine.sync(state,slot)
      for(const e of events)engine.event(e,slot)
    }
    const rendered=await offline.startRendering()
    const l=rendered.getChannelData(0),r=rendered.getChannelData(1)
    const pcm=new Float32Array(n*2)
    let peak=0,sum=0
    for(let i=0;i<n;i++){
      pcm[2*i]=l[i];pcm[2*i+1]=r[i]
      peak=Math.max(peak,Math.abs(l[i]),Math.abs(r[i]))
      sum+=l[i]*l[i]+r[i]*r[i]
    }
    const bytes=new Uint8Array(pcm.buffer)
    for(let i=0;i<bytes.length;i+=1048576){
      const raw=[]
      for(let j=i;j<Math.min(bytes.length,i+1048576);j+=16384)raw.push(String.fromCharCode(...bytes.subarray(j,j+16384)))
      await window.chunk(btoa(raw.join('')))
    }
    return {peak,rms:Math.sqrt(sum/(n*2)),n}
  },{script,timeline,cues,span,rate})
  const pcm=Buffer.concat(chunks)
  if(result.peak<.11||result.n*8!==pcm.length)throw new Error('missing stereo')
  console.log(result,timeline.length+' simulation ticks',cues.length+' shots',markers.length+' key events')
  await writeFile(temp+'/fx.f32',pcm)
})
