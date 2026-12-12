import {writeFile,rename,mkdir} from 'node:fs/promises'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {shots,fps} from './edit.mjs'
import {recorder,recordingPage,temp} from './record.mjs'

const [mode='probe',...names]=process.argv.slice(2)
const selection=shots.filter(s=>!names.length||names.includes(s.id))
if(!selection.length)throw new Error('unknown shot')
if(!['probe','rush','run','bench'].includes(mode))throw new Error('unknown mode')
await recorder(async(browser,url)=>{
  const {select,snap}=await recordingPage(browser,url)
  await mkdir(temp+'/proofs',{recursive:true})
  for(const shot of selection){
    const start=Date.now()
    await select(shot)
    let count=0,bytes=0
    if(mode==='probe'||mode==='rush'){
      const list=mode==='probe'?[.16,.5,.82]:[.5]
      for(const ratio of list){
        const frame=await snap(Math.floor(shot.n*ratio),true)
        await writeFile(temp+'/proofs/'+String(shots.indexOf(shot)).padStart(2,'0')+'-'+shot.id+'-'+ratio+'.png',frame)
        bytes+=frame.length
        count++
      }
    }else{
      const id=mode==='run'?shot.id:'test',out=temp+'/'+id
      const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(fps),'-c:v','png','-i','pipe:0',
        '-an','-vf','scale=out_color_matrix=bt709:out_range=tv:flags=lanczos,format=yuv444p',
        '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','10','-preset','veryfast',
        '-threads','6','-video_track_timescale','60000',out+'.render.mp4'],{stdio:['pipe','ignore','inherit']})
      const end=once(ff,'close')
      for(let i=0;i<(mode==='run'?shot.n:36);i++){
        const frame=await snap(i)
        if(!ff.stdin.write(frame))await once(ff.stdin,'drain')
        bytes+=frame.length
        count++
      }
      ff.stdin.end()
      const [code]=await end
      if(code!==0)throw new Error('ffmpeg failed '+code)
      await rename(out+'.render.mp4',out+'.mp4')
    }
    const time=(Date.now()-start)/1000
    console.log(shot.id,count+' frames',time.toFixed(1)+'s',(count/time).toFixed(2)+' fps',Math.round(bytes/count/1024)+' KiB/f')
    if(mode==='bench')break
  }
})
