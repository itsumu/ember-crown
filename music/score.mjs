// Original score, "Cinders at Dawn". The opening leap of a fifth is traded
// between struck strings, horns, a choir and the strings in the last act.
// Build with Node and ffmpeg (libmp3lame). No runtime audio libraries.
import {orchestra,rate} from './instruments.mjs';
import {mkdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const paths=new URL('../assets/score/',import.meta.url);
mkdirSync(paths,{recursive:true});
const book={
  d:[38,50,53,57,64], b:[34,46,53,57,62], c:[36,48,52,55,62], a:[33,45,52,55,61],
  f:[41,48,53,57,64], g:[31,46,50,55,62], e:[40,48,52,55,60], s:[33,45,52,57,62]
};
const scenes=[
  ['coals',76,'dbfgdcbsdbga',.105],
  ['summons',110,'dbgcdbfaddcgbgsa',.137],
  ['fault',127,'ddbcddgaffecgbsa',.144],
  ['heart',112,'bgdfbgsadcbgbgsa',.134],
  ['crown',148,'ddbcddgaffecgbsa'.concat('dbfcbgsaddcgbgsa'),.155]
];
// Entries are [metric offset, pitch, duration]. A rest before each reply
// leaves room for mechanics to be audible, even with the music bus high.
const call=[
  [[0,62,1.32],[1.5,69,.42],[2,69,.87],[3,67,.41],[3.5,65,.45]],
  [[0,65,2],[2.5,62,.5],[3,60,.79]],
  [[0,58,1.4],[1.5,62,.41],[2,67,1.5]],
  [[0,64,1.7],[2,62,.5],[2.5,60,1.28]],
  [[0,62,.7],[1,69,.77],[2,74,.89],[3,72,.72]],
  [[0,69,1.42],[1.5,65,.42],[2,62,1.7]],
  [[0,60,.79],[1,62,.76],[2,65,1.43],[3.5,64,.42]],
  [[0,61,2.42],[3,57,.8]]
];
const answer=[
  [[0,69,2.31],[2.5,67,.43],[3,65,.91]],
  [[0,62,.87],[1,65,.46],[1.5,69,1.36],[3,74,.83]],
  [[0,72,1.34],[1.5,67,.43],[2,64,1.43]],
  [[0,65,1.43],[1.5,62,.4],[2,58,1.41]],
  [[0,62,1],[1,65,.94],[2,69,1.36],[3.5,70,.46]],
  [[0,67,1.9],[2,65,.94],[3,62,.85]],
  [[0,64,1.86],[2,62,1.73]],
  [[0,61,1.81],[2,64,.8],[3,61,.73]]
];
const time=Date.now();
for(const stage of process.argv.length>2?process.argv.slice(2).map(Number):[0,1,2,3,4]){
  const [name,bpm,pattern,level]=scenes[stage];
  const {line,chime,drum,drive,render,random}=orchestra(bpm,pattern.length,490+stage*14);
  const last=stage===4;
  const human=()=>.018*(random()-.5);
  const hit=(kind,t,gain,pan=0,pitch=1)=>drum(kind,t+human(),gain*(.95+.09*random()),pan,pitch);
  for(let bar=0;bar<pattern.length;bar++){
    const t=bar*4,k=bar%8, end=k===7, rock=last&&bar>=8;
    const ch=book[pattern[bar]], [root,low,mid,hi,top]=ch;
    const shape=stage===3?[mid,hi,top,low+12]:[low,mid,hi,top];
    // Bowed foundation and sustained counterline.
    for(let j=0;j<4;j++){
      const voice=stage===3||(stage===0&&j===2)||last&&bar>=16&&j%2?'choir':'bow';
      line(voice,t+.033*j,shape[j],3.86,(stage===0?.055:rock?.044:.061)*(j===3?.74:1),[-.32,.25,-.21,.4][j]);
    }
    if(stage===0){
      line('bow',t,root,3.95,.096,-.06);
      if(k%2===0)line('choir',t+.62,root+12,3.2,.068,.17);
      const melody=[[62,69,65],[65,62,57],[60,65,69],[67,62,58],[57,62,65],[64,62,60],[58,57,53],[57,62,64]][k];
      for(const [i,m] of melody.entries()) {
        if(i===2&&bar%3===1)continue;
        const start=t+[0,1.5,2.5][i];
        chime(start,m+12,.095-i*.012,i%2?.36:-.24);
        if(k%3===0&&i<2)chime(start+.38,m+12,.022,.52);
      }
      if(bar===3||bar===11)hit('tom',t+3.24,.13,0,.84);
      if(bar>=8)line('reed',t+.5,[62,65,67,64][bar-8],2.1,.064,.13);
      continue;
    }
    const rhythm=stage===2?[0,.75,1.5,2,2.5,3.25]:last?[0,.5,1.5,2,2.75,3.5]:[0,1.5,2.5,3];
    for(const [i,offset] of rhythm.entries()){
      const span=(rhythm[i+1]??4)-offset;
      const pitch=root+(i===2&&bar%2?7:0);
      line('bass',t+offset,pitch,span*.92,stage===3?.086:rock?.142:.118);
      if(stage!==3){
        line('bow',t+offset+human(),pitch+12,minLen(span),rock?.078:.107,-.24,1);
        if(i%2===0)line('bow',t+offset+human(),hi,minLen(span)*.93,.064,.31,1);
      }
    }
    if(stage===1){
      // A stately brass call over a low drum procession.
      for(const [o,n,d] of (bar<8?call:answer)[k]) {
        line('brass',t+o,n-12,d,.151,-.21);
        if(k%2===0||d>1)line('brass',t+o+.029,n,d*.94,.071,.25);
        if(bar>=8&&d>=1)line('choir',t+o,n,d,.086,.06);
      }
    }
    if(stage===2){
      const motif=[hi,top,mid+12,hi+12,top,mid+12,top,low+12];
      for(let j=0;j<8;j++){
        const tone=motif[bar%2?7-j:j];
        line('bow',t+.5*j+human(),tone,j%3?.22:.42,j%3?.061:.094,-.18,1);
        if((j+bar)%3===0)chime(t+.5*j,tone+12,.07,.27,true);
      }
      line('brass',t,root+12,k%2?.93:1.83,.127,.16);
      line('brass',t+2.5,[53,50,53,55,57,57,55,52][k],1.1,.119,-.19);
      if(bar>=8)for(const [o,n,d] of answer[k])line('reed',t+o,n,d,.073,.185);
    }
    if(stage===3){
      const notes=[low+12,hi+12,top+12,mid+12,low+12,hi+12,top+12,hi+12];
      for(let j=0;j<8;j++){
        const off=.5*j+human();
        chime(t+off,notes[j],(j%2?.049:.079)*(bar<8?.91:1),j%2?.57:-.51,true);
        if(j%4===0)hit('rim',t+off,.04,-.34,.8);
      }
      line('choir',t+.03,[65,67,69,65,62,58,57,61][k],3.25,.108,.05);
      line('choir',t+1.98,[62,62,65,60,58,55,52,57][k]-12,1.74,.133,-.25);
      if(bar>7)for(const [o,n,d] of answer[k]){
        line('bow',t+o,n,d,.115,.1);
        if(d>1.4)chime(t+o,n+12,.091,.2);
      }
    }
    if(last){
      // Double-tracked muted power chords build into the final tutti.
      for(const side of [-1,1]){
        const offsets=rock?(end?[0,.75,1.5,2,2.5,3,3.5]:[0,.5,.75,1.5,2,2.75,3.5]):[0,1.5,3];
        for(const [i,o] of offsets.entries()){
          const mute=rock&&i!==0&&o!==2;
          drive(t+o,root+(o===3.5&&k%2?7:0),((offsets[i+1]??4)-o)*.86,rock?.134:.099,.76*side,mute);
        }
      }
      for(const [o,n,d] of (bar<16?call:answer)[k]){
        line('brass',t+o,n-12,d,.157,-.15);
        line('bow',t+o+.018,n,d,.136,.09);
        if(bar>=12)line('choir',t+o,n,d,.105,-.24);
        if(bar>=24||d>1.43)line('bow',t+o+.03,n+12,d,.065,.23);
      }
      if(rock)for(let j=0;j<8;j++){
        if(j%3===2)continue;
        line('bow',t+.5*j,shape[(j*3+bar)%4]+12,.235,.056,.39,1);
      }
    }
    if(stage===3){
      hit('kick',t,.23);hit('kick',t+.54,.146,0,.96);
      if(bar>=8){
        hit('tom',t+1.5,.166,-.44,1.45);hit('tom',t+2,.137,.19,1.18);
        hit('kick',t+2.75,.171);
      }
    }else{
      const accents=stage===1?[0,1.5,3]:stage===2?[0,.75,2,3.25]:rock?[0,.75,1.5,2,2.5,3.5]:[0,1.5,2,2.75];
      for(const [i,o] of accents.entries()){
        hit('kick',t+o,i?.282:.397);
        if(i<2||k%2===0)hit('tom',t+o+.013,i?.188:.272,i%2?-.27:.17,i?1.26:.92);
      }
      if(last||stage===2&&bar>3){
        for(const o of [1,3])hit('snare',t+o,.226,.066);
        for(let i=0;i<8;i++)hit('hat',t+.5*i,i%2?.138:.094,-.3,1);
      }else{
        hit('tom',t+2,.197,-.24,1.63);
        hit('rim',t+2.012,.093,.35,1.39);
      }
    }
    if(k===0||rock&&k===4)hit('crash',t,.22,k?.44:-.42);
    if(end){
      hit('air',t+4-.82*bpm/60,.128,.45);
      for(let j=0;j<(last?6:4);j++)hit('tom',t+3+j/(last?6:4),.163,.42-j*.17,1.85-.14*j);
    }
  }
  const {out,peak,rms}=render();
  const volume=Math.min(.892/peak,level/rms);
  const file=fileURLToPath(new URL(name+'.mp3',paths));
  const r=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','f32le','-ar',String(rate),'-ac','2',
    '-i','pipe:0','-af','volume='+volume,'-b:a','160k','-map_metadata','-1','-codec:a','libmp3lame',file],{input:out});
  if(r.error||r.status!==0)throw r.error||new Error(r.stderr.toString());
  console.log(name,Math.round(out.length/8/rate)+'s','peak',(volume*peak).toFixed(3),'rms',(volume*rms).toFixed(3),
    'total render',Math.round((Date.now()-time)/1e3)+'s');
}
function minLen(span){return Math.min(.54,span*.74)}
