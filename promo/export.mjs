// Assemble complete takes only. The timing is expressed in whole frames
// until the final export, including MP4 chapter marks.
import {spawnSync,execFileSync} from 'node:child_process'
import {writeFileSync,renameSync,mkdirSync} from 'node:fs'
import {shots,fps,span,length} from './edit.mjs'
import {temp} from './record.mjs'
import assert from 'node:assert/strict'
const out='dist/ember-crown-trailer'
const portable=process.argv.includes('--compact')
const inspect=path=>JSON.parse(execFileSync('ffprobe',['-v','error','-of','json','-show_format','-show_streams','-show_chapters',path],{encoding:'utf8'}))
function run(args){
  const result=spawnSync('ffmpeg',['-hide_banner','-nostdin','-loglevel','error','-y',...args],{stdio:'inherit'})
  if(result.status!==0)throw new Error('ffmpeg failed')
}
mkdirSync('dist',{recursive:true})
for(const s of shots){
  const [stream]=inspect(temp+'/'+s.id+'.mp4').streams
  assert.equal(stream.width,1920,s.id)
  assert.equal(stream.height,1080,s.id)
  assert.equal(+stream.nb_frames,s.n,s.id)
  assert.equal(stream.avg_frame_rate,'60/1',s.id)
  assert.equal(stream.color_space,'bt709',s.id)
}
const cuts=[
  ['challenge','直线击退与翻滚'],['rally','四人小队与职业技能'],['ascend','天坠断环与余波'],
  ['seize','击碎晶牢'],['rain','岩弹连爆'],['heart','限时熔心'],['summon','双岩侍'],
  ['target','集火破阵'],['barrage','六向裂隙与决战'],['crown','烬冠之巅']
].map(([id,title])=>({frame:shots.find(s=>s.id===id).start,title}))
const markers=cuts.map(({frame,title},i)=>['[CHAPTER]','TIMEBASE=1/'+fps,'START='+frame,'END='+(cuts[i+1]?.frame??length),'title='+title].join('\n')).join('\n')
const metadata=';FFMETADATA1\ntitle=烬冠之巅 · 四人协作首领战\nartist=Ember Crown\ncomment=实机宣传片 · 角色操作与首领机制\n'+markers+'\n'
writeFileSync(temp+'/chapters.ini',metadata)
writeFileSync(temp+'/cuts.txt',shots.map(s=>"file '"+s.id+".mp4'").join('\n')+'\n')
const vf=portable?'fps=30,scale=1280:720:flags=lanczos:in_color_matrix=bt709:out_color_matrix=bt709,format=yuv420p':'scale=in_color_matrix=bt709:out_color_matrix=bt709:flags=lanczos,format=yuv420p'
const suffix=portable?'-720p.mp4':'.mp4'
const file=out+suffix
run(['-f','concat','-safe','0','-i',temp+'/cuts.txt','-i',temp+'/master.wav','-i',temp+'/chapters.ini','-map','0:v:0','-map','1:a:0','-map_metadata','2','-map_chapters','2',
  '-vf',vf,'-c:v','libx264','-profile:v','high','-level:v',portable?'3.1':'4.2','-pix_fmt','yuv420p','-crf',portable?'20':'16','-preset','medium',
  '-g',portable?'60':'120','-maxrate',portable?'5300k':'29M','-bufsize',portable?'10M':'42M','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
  '-c:a','aac','-ar','48000','-ac','2','-b:a',portable?'160k':'256k','-movflags','+faststart','-video_track_timescale','60000',temp+'/final'+suffix])
const info=inspect(temp+'/final'+suffix)
const [v,a]=info.streams
assert.equal(v.codec_name,'h264')
assert.equal(a.codec_name,'aac')
assert.equal(v.pix_fmt,'yuv420p')
assert.equal(a.channels,2)
assert.equal(v.width,portable?1280:1920)
assert.ok(Math.abs(+v.duration-span)<.019)
assert.ok(Math.abs(+a.duration-span)<.019)
assert.equal(info.chapters.length,cuts.length)
assert.ok(Math.abs(+v.nb_frames-(portable?length/2:length))<1)
console.log(v.width,v.height,v.avg_frame_rate,v.nb_frames,'frames',v.duration,'s',a.channels,'ch',a.sample_rate,'Hz',info.chapters.length,'chapters',(+info.format.size/1048576).toFixed(1)+' MiB')
renameSync(temp+'/final'+suffix,file)
if(!portable)run(['-ss','10.27','-i',file,'-frames:v','1','-q:v','1',out+'.jpg'])
