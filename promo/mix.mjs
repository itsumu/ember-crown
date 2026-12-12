// Build a 48 kHz master. The game score uses consecutive bars, so transitions
// can be cut on exact sample boundaries while preserving stereo.
import {spawnSync} from 'node:child_process'
import {readFileSync,writeFileSync} from 'node:fs'
import {span,intro} from './edit.mjs'
import {temp} from './record.mjs'

const rate=48000
const smooth=u=>u<0?0:u>=1?1:u*u*(3-2*u)
const raw=buffer=>new Float32Array(buffer.buffer,buffer.byteOffset,buffer.byteLength/4)
function readTrack(name){
  const run=spawnSync('ffmpeg',['-v','error','-i','assets/score/'+name+'.mp3','-ar',String(rate),'-ac','2','-f','f32le','pipe:1'],{maxBuffer:60000000})
  if(run.status!==0)throw new Error(run.stderr)
  return raw(run.stdout)
}
const heart=readTrack('heart'),crown=readTrack('crown')
const fx=raw(readFileSync(temp+'/fx.f32'))
const markers=JSON.parse(readFileSync(temp+'/markers.json','utf8'))
const downbeats=markers.filter(([,id])=>['rush','leap','recoil','blast','core','cross','summon','break','shatter','disarm','wave'].includes(id))
const cut=Math.round(intro*rate)
const n=Math.round(span*rate)
const out=new Float32Array(n*2)
const depths={leap:.54,blast:.65,break:.71,rush:.65,recoil:.66,shatter:.65,summon:.68}
for(let i=0;i<n;i++){
  const t=i/rate
  const first=i<cut
  let atten=1
  for(const [start,id] of downbeats){
    const d=t-start
    if(d<-.07||d>.535)continue
    const env=smooth((d+.07)/.069)*(1-smooth((d-.105)/.43))
    atten=Math.min(atten,1-env*(1-(depths[id]||.77)))
  }
  // Pull the score away as the first character falls and the fight resolves.
  const valley=1-.62*smooth((t-3.17)/.46)*(1-smooth((t-4.24)/.38))
  const tail=1-.48*smooth((t-58)/.83)
  const gain=first?.835*smooth(t/.28)*smooth((intro-t)/.18)*valley:.91*smooth((t-intro)/.021)*smooth((intro+crown.length/2/rate-t)/.4)*tail
  const music=first?heart:crown
  const idx=(first?heart.length-2*cut: -2*cut)+i*2
  const accent=1.43*(1+.25*smooth((t-60.15)/.46))
  for(let j=0;j<2;j++){
    const x=i*2+j
    out[x]=((music[idx+j]||0)*gain*atten+fx[x]*accent)*smooth((span-t)/.62)
  }
}
const run=spawnSync('ffmpeg',['-v','error','-f','f32le','-ar','48000','-ac','2','-i','pipe:0','-af','highpass=f=29,alimiter=limit=0.844:attack=4:release=170:level=0:latency=1','-ar','48000','-c:a','pcm_s24le','-y',temp+'/master.wav'],{input:Buffer.from(out.buffer),stdio:['pipe','inherit','inherit']})
if(run.status!==0)throw new Error('master export')
console.log(span+' s, 24-bit stereo @ '+rate+' Hz')
