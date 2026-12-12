// Each cue is rendered by music/score.mjs. If audio decoding is unavailable
// a smaller live arrangement keeps the fight scored.
const standalone = typeof __CROWN_STANDALONE__ !== 'undefined' && __CROWN_STANDALONE__;
const packed = typeof __CROWN_INLINE_AUDIO__ !== 'undefined' && __CROWN_INLINE_AUDIO__;
export const records=['coals','summons','fault','heart','crown'];

// A streaming parser can expose the script element with only part of its text.
// A sibling means its closing tag has arrived, even if later cues are still loading.
const trackBlock = i => document.getElementById('score-'+records[i]);
const trackReady = i => document.readyState!=='loading' || !!trackBlock(i)?.nextSibling;
function waitForTrack(i) {
  return new Promise(resolve=>{
    function done(){
      observer.disconnect();
      document.removeEventListener('DOMContentLoaded',done);
      resolve();
    }
    const observer=new MutationObserver(()=>{if(trackReady(i))done()});
    observer.observe(document.body,{childList:true});
    document.addEventListener('DOMContentLoaded',done);
  });
}
const chords = [
  [38,50,57,64], [34,53,57,62], [36,52,55,62], [33,52,55,60],
  [38,53,57,62], [41,53,60,67], [31,50,58,65], [33,52,57,62],
  [34,50,57,65], [36,52,55,62], [38,50,57,65], [38,53,57,64],
  [31,50,58,65], [34,53,60,65], [33,52,55,62], [33,52,57,61]
];
const figures = [
  [0,0,1,0,0,2,0,1], [2,0,0,0,3,0,0,0], [0,0,0,1,0,0,2,0],
  [3,0,0,0,0,2,0,0], [0,0,2,3,0,0,1,0], [0,0,0,0,0,0,0,0]
];
const rhythm = [
  [1,0,0,.48,0,0,.65,0], [.86,0,0,0,.52,0,0,0],
  [1,0,0,.45,0,.46,.62,0], [.95,0,0,0,0,0,.42,.48]
];
const hz = midi => 440*2**((midi-69)/12);

export function createAudio() {
  let ctx, master, waves, noise, music, fx, reverb, bed, duck;
  let musicLevel=.7,effectsLevel=.85,cue=-1,track,token=0,playerSlot=0;
  let foot=0,alerted=-1,ringing='',ticking='';
  const decoded=new Map();
  let enabled = true, unlocked = false, state, phase, stage, count, zoneId;
  let next = 0, index = 0, accent = false, seed = 1024;
  const recent = new Map();
  const random = () => ((seed = Math.imul(1664525,seed)+1013904223 >>> 0) / 4294967296);
  const now = () => ctx.currentTime + 0.008;
  const active = () => enabled && ctx && ctx.state !== 'closed';

  function gain(destination,volume) {
    const node = ctx.createGain();
    node.gain.value = volume;
    node.connect(destination);
    return node;
  }
  function init() {
    const Context = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!Context) return;
    try { ctx = new Context({latencyHint:'interactive'}); }
    catch { return; }
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -14;
    compressor.knee.value = 12;
    compressor.ratio.value = 5;
    compressor.attack.value = 0.003;
    compressor.release.value = 0.24;
    compressor.connect(ctx.destination);
    master = gain(compressor,0);
    fx = gain(master,effectsLevel);
    bed = gain(master,musicLevel);
    duck=gain(bed,1);
    // A short stereo stone-hall impulse. Damping the noise tail keeps the
    // reverb dark and leaves room for telegraphs and other high transients.
    reverb = ctx.createConvolver();
    const ir = ctx.createBuffer(2,Math.floor(ctx.sampleRate*1.75),ctx.sampleRate);
    for (let side=0;side<2;side++) {
      const data = ir.getChannelData(side);
      let low = 0;
      for (let i=Math.ceil(ctx.sampleRate*0.018);i<data.length;i++) {
        low = 0.64*low + 0.36*(random()*2-1);
        data[i] = low*(1-i/data.length)**3.6;
      }
    }
    reverb.buffer = ir;
    reverb.connect(gain(master,0.24));
    fx.connect(reverb);
    noise = ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i=0;i<data.length;i++) data[i] = random()*2-1;
    function timbre(...harmonics) {
      return ctx.createPeriodicWave(new Float32Array(harmonics.length+1),new Float32Array([0,...harmonics]));
    }
    waves = {
      bow:timbre(1,.39,.24,.15,.12,.082,.056,.05,.02,.019),
      horn:timbre(.82,.61,.3,.12,.075,.056,.027),
      bell:timbre(1,.09,.22,.008,.046,.006,.04),
      drum:timbre(1,.64,.2,.17,.08)
    };
    master.gain.setTargetAtTime(0.88,ctx.currentTime,0.055);
  }

  function envelope(bus,t,amp,len,attack,hold) {
    const node = gain(bus,0), volume = node.gain;
    volume.setValueAtTime(0,t);
    volume.linearRampToValueAtTime(amp,t+attack);
    if (hold) volume.linearRampToValueAtTime(amp*0.85,t+attack+hold);
    const release = len-attack-hold;
    volume.exponentialRampToValueAtTime(amp*.004,t+len-release*.08);
    volume.linearRampToValueAtTime(0,t+len);
    return node;
  }
  function tone(bus,t,freq,amp,len,wave='sine',options={}) {
    const {attack=.006,hold=0,end,pan=0} = options;
    const src = ctx.createOscillator();
    if (waves[wave]) src.setPeriodicWave(waves[wave]);
    else src.type = wave;
    src.frequency.setValueAtTime(freq,t);
    if (end) src.frequency.exponentialRampToValueAtTime(end,t+len*(wave==='drum' ? .22 : .54));
    if (pan && ctx.createStereoPanner) {
      const panner = ctx.createStereoPanner();
      panner.pan.value = pan;
      panner.connect(bus);
      bus = panner;
    }
    src.connect(envelope(bus,t,amp,len,attack,hold));
    src.start(t);
    src.stop(t+len+0.01);
  }
  function rush(bus,t,amp,len,lo,hi,attack=.005) {
    const src = ctx.createBufferSource(), filter = ctx.createBiquadFilter();
    src.buffer = noise;
    src.loop = true;
    filter.type = 'bandpass';
    filter.Q.value = 0.85;
    filter.frequency.setValueAtTime(lo,t);
    filter.frequency.exponentialRampToValueAtTime(hi,t+len*0.8);
    src.connect(filter);
    filter.connect(envelope(bus,t,amp,len,attack,0));
    src.start(t,random()*0.45);
    src.stop(t+len);
  }
  function drum(bus,t,amp,pitch=1) {
    tone(bus,t,100*pitch,amp,.62,'drum',{end:49*pitch});
    tone(bus,t,172*pitch,amp*.5,.235,'sine',{end:103*pitch});
    rush(bus,t,amp*.65,.24,800*pitch,140);
  }
  function chime(bus,t,note,amp,len=1.65) {
    tone(bus,t,hz(note),amp,len,'bell',{attack:.012});
    tone(bus,t+.006,hz(note)*2.71,amp*.19,len*.45,'sine');
  }
  const space=x=>Math.max(-.84,Math.min(.84,x/10));
  function chips(t,amp,n,x=0,wide=.45) {
    for(let i=0;i<n;i++){
      const d=random(),at=t+d*d*wide, f=280+random()*1870;
      tone(fx,at,f,amp*(.81-.52*d),.05+.19*random(),'drum',
        {end:f*(.6+random()*.32),pan:space(x+(random()-.5)*12)});
      if(i%3===0)rush(fx,at,amp*1.52,.17,f*2.2,340);
    }
  }
  function quake(t,strength=1){
    clearSpace(t,.49,.35);
    tone(fx,t,156,.31*strength,1.49,'drum',{end:35});
    tone(fx,t+.015,72,.22*strength,.96,'sine',{end:41});
    rush(fx,t,.42*strength,1.7,331,68,.045);
    rush(fx,t+.012,.28*strength,.58,2340,178);
    chips(t+.041,.066*strength,13,0,.92);
    for(const side of [-1,1])tone(fx,t+.154+(side+1)*.045,141,.126*strength,.67,'drum',{end:64,pan:side*.77});
  }
  function surge(t,amp,pan=0){
    tone(fx,t,58,amp,.65,'horn',{attack:.088,end:172,pan});
    rush(fx,t,amp*1.85,.72,241,2600,.24);
    rush(fx,t+.215,amp,.81,1670,180,.083);
  }
  function announce(key,t){
    if(key==='leap'){
      drum(fx,t,.145,.73);
      surge(t+.415,.12);
      rush(fx,t+.85,.125,2.51,197,82,.65);
      return;
    }
    if(key==='bombs'||key==='siege'){
      rush(fx,t,.147,1.37,2900,236,.47);
      for(const [i,n] of [59,45,38].entries()){
        tone(fx,t+.17*i,hz(n),.067,.625,'bell',{end:hz(n-2)});
      }
      return;
    }
    if(key==='twins'||key==='chain'){
      for(const [i,n] of (key==='twins'?[43,48,51]:[81,74,73]).entries())
        tone(fx,t+i*.135,hz(n),.097,1.09,key==='twins'?'horn':'bell',{pan:(i-1)*.55});
      return;
    }
    if(key==='recoil'||key==='wave'){
      // A reverse drum tells the party to move inward, even off camera.
      for(const side of [-1,1])tone(fx,t,73+side*1.43,.084,1.2,'drum',{attack:.51,end:122,pan:side*.6});
      return;
    }
    if(key==='pulse')return;
    const deep=['burst','doom'].includes(key);
    rush(fx,t,.105,1.2,deep?84:147,deep?540:737,.29);
    tone(fx,t,deep?69:119,.083,1.27,'horn',{attack:.14,end:deep?42:76});
    if(key==='cross'||key==='rush'){
      tone(fx,t+.04,578,.057,.83,'bell',{end:368});
      tone(fx,t+.11,1117,.037,.58,'sine',{end:720});
    }
  }
  function liveScore() {
    if(music)return;
    music=gain(duck,.87);music.connect(reverb);
    next=now();index=0;
  }
  function fadeLiveScore() {
    if (music) music.gain.setTargetAtTime(0,ctx.currentTime,.12);
    music = undefined;
  }
  function closeMusic(fade=.44) {
    cue=-1;token++;
    if(track){
      const {bus,src}=track,t=ctx.currentTime;
      bus.gain.cancelScheduledValues(t);
      bus.gain.setTargetAtTime(0,t,fade*.29);
      src.stop(t+fade*1.7);
      track=null;
    }
    fadeLiveScore();
  }

  async function readTrack(i){
    let bytes;
    if(packed){
      if(!trackReady(i))await waitForTrack(i);
      const raw=atob(trackBlock(i).textContent),data=new Uint8Array(raw.length);
      for(let j=0;j<data.length;j++)data[j]=raw.charCodeAt(j);
      bytes=data.buffer;
    }else{
      const response=await fetch('./assets/score/'+records[i]+'.mp3');
      if(!response.ok)throw new Error('Music unavailable');
      bytes=await response.arrayBuffer();
    }
    return ctx.decodeAudioData(bytes);
  }
  function loadTrack(i){
    if(!decoded.has(i))decoded.set(i,readTrack(i).catch(()=>{decoded.delete(i);return null}));
    return decoded.get(i);
  }
  function play(i) {
    if(cue===i)return;
    const changing=!!track;
    closeMusic(.89);
    cue=i;
    const pending=token;
    for(const key of decoded.keys())if(key!==i&&key!==i+1)decoded.delete(key);
    if(packed&&!trackReady(i))liveScore();
    // On Pages, bridge a slow download without layering synths over cached cues.
    let slowCue;
    if(standalone&&!packed)slowCue=setTimeout(()=>{
      if(token!==pending||!active())return;
      liveScore();
      score(now());
    },180);
    loadTrack(i).then(buffer=>{
      if(slowCue)clearTimeout(slowCue);
      if(token!==pending||!active())return;
      if(!buffer)return liveScore();
      fadeLiveScore();
      const src=ctx.createBufferSource(),bus=gain(duck,0),t=now();
      src.buffer=buffer;
      src.loop=true;
      src.connect(bus);
      bus.gain.setTargetAtTime(i===0?.83:.94,t,changing?.18:.037);
      src.start(t);
      track={src,bus};
      src.onended=()=>{src.disconnect();bus.disconnect()};
      if(i>0&&i<4)loadTrack(i+1);
    });
  }

  function levels(bgm,sfx){
    musicLevel=Math.max(0,Math.min(1,bgm));
    effectsLevel=Math.max(0,Math.min(1,sfx));
    if(!ctx)return;
    bed.gain.setTargetAtTime(musicLevel,ctx.currentTime,.024);
    fx.gain.setTargetAtTime(effectsLevel,ctx.currentTime,.024);
  }

  function clearSpace(t,depth=.62,hold=.24) {
    duck.gain.cancelScheduledValues(t);
    duck.gain.setTargetAtTime(depth,t,.018);
    duck.gain.setTargetAtTime(1,t+hold,.19);
  }
  function score(t) {
    if (!music) return;
    const lobby = phase==='lobby', peak = !lobby && stage>=3;
    const beat = 30/(lobby ? 55 : [0,78,86,94,103][stage]);
    if (next<t-.1) next = t;
    // The lobby receives far fewer sync packets than a running fight.
    while (next<t+(lobby?1.45:0.28)) {
      const bar = Math.floor(index/8), i = index%8;
      const chord = chords[(bar+(peak?8:0))%chords.length];
      if (!i) {
        for (let j=1;j<=3;j++) {
          const f = hz(chord[j]), amp = .038-.004*j;
          for (const sign of [-1,1]) {
            tone(music,next+j*.025,f*(1+.0026*sign),amp,beat*13,'bow',
              {attack:beat*2,hold:beat*5,pan:sign*.54});
          }
        }
        tone(music,next,hz(chord[0]),.105,beat*12,'horn',{attack:beat,hold:beat*6});
        if (peak && bar%3===0) {
          tone(music,next+beat*2,hz(chord[1]),.09,beat*8,'horn',{attack:beat*1.5,hold:beat*3});
        }
      }
      const figure = figures[bar%6][i];
      if (figure && (!lobby || i%2===0)) {
        const note = chord[figure]+12;
        chime(music,next+.013,note,.026+random()*.015,beat*5);
      }
      if (!lobby) {
        const strength = rhythm[bar%4][i];
        if (strength) drum(music,next+random()*.009,.18*strength,i?1.46:1);
        if (peak && i%2) {
          tone(music,next,hz(chord[0]+12),.072,.34,'bow',{attack:.035});
          rush(music,next,.024,.16,2400,570,.01);
        }
      }
      index++;
      next+=beat;
    }
  }

  function ending(t,won) {
    const notes = won ? [50,57,62,66,69,74] : [53,50,45,38];
    drum(fx,t,.19,won ? 1.1 : .85);
    notes.forEach((n,i)=>{
      const at = t+i*(won ? .115 : .26);
      tone(fx,at,hz(n),.085,3.5,'horn',{attack:.17,hold:.65});
      if (won) chime(fx,at,n+12,.04);
    });
  }

  function sync(game,slot=playerSlot) {
    state = game;
    playerSlot=slot;
    if (!active()) return;
    const t = now(), changed = phase!==game.phase;
    if (changed) {
      phase = game.phase;
      count = zoneId = -1;
      alerted=-1;ringing=ticking='';foot=t;
      recent.clear();
      if (phase==='countdown'){closeMusic();loadTrack(game.boss.stage)}
      if (phase==='won'||phase==='lost'){closeMusic();ending(t,phase==='won')}
    }
    stage = game.boss.stage;
    if(phase==='lobby')play(0);
    if(phase==='fight')play(stage);
    if (phase==='countdown') {
      const n = Math.ceil(game.countdown);
      if (n>0 && count!==n) {
        count = n;
        chime(fx,t,62,.09,.87);
        drum(fx,t,.09,1.3);
      }
    }
    if(phase==='fight'){
      const p=state.players[slot],z=game.bombs[0],core=game.boss.core;
      if(p.moving&&p.hp&&!p.trapped&&!p.dash&&!p.knock&&foot<=t){
        const weight=p.role==='tank'?1.14:.77;
        tone(fx,t,128+random()*28,.039*weight,.113,'drum',{end:69,pan:space(p.x)});
        rush(fx,t,.043*weight,.148,1015+random()*340,370);
        foot=t+(p.slow?.31:.18);
      }
      if(z){
        const tick=z.id+'-'+Math.ceil(z.remaining*2);
        if(tick!==ticking&&z.remaining<1.65) {
          ticking=tick;
          tone(fx,t,1040+90*z.wave,.042,.143,'bell',{pan:space(z.x)});
          rush(fx,t,.057,.14,4600,2300);
        }
      }
      if(core?.hp>0&&core.remaining<7&&alerted!==Math.ceil(core.remaining)){
        alerted=Math.ceil(core.remaining);
        tone(fx,t,230,.072,.31,'horn',{end:183});
      }
      for(const a of game.adds){
        if(a.cast&&a.cast.remaining<.74&&ringing!==a.cast.id){
          ringing=a.cast.id;
          tone(fx,t,159,.102,.74,'drum',{end:381,attack:.23,pan:space(a.x)});
        }
      }
    }
    if (phase==='fight' && game.boss.cast) {
      const id = game.zones[0]?.id ?? game.boss.cast.key;
      if (zoneId!==id) {
        zoneId = id;
        accent = false;
        announce(game.boss.cast.key,t);
      }
      const left = game.zones[0]?.remaining ?? game.boss.cast.remaining;
      if (!accent && left<.62) {
        accent = true;
        rush(fx,t,.165,.73,260,1900,Math.max(.08,left-.05));
        if(game.boss.cast.key==='leap')rush(fx,t,.23,.95,1760,67,left);
      }
    }
    score(t);
  }

  function event(e,slot) {
    if (!active()) return;
    const t = now();
    // Team buffs and multi-zone attacks emit an event per recipient. Mix
    // just one sound per cast, irrespective of the number of targets hit.
    if (['heal','shield','impact','revive','down','land','blast','summon'].includes(e.type)) {
      if (t-(recent.get(e.type) ?? -1)<.12) return;
      recent.set(e.type,t);
    }
    if (e.type==='attack') {
      const own = e.player===slot;
      if (!own && e.skill===-1) return;
      const amp = (own ? 1 : .21)*(e.skill===-1 ? .42 : e.skill===3 ? 1.55 : 1);
      if (e.player===0 || e.player===2) {
        const heavy = e.player===0;
        rush(fx,t,.14*amp,.27,heavy?1200:3000,430,.052);
        tone(fx,t+.047,heavy?260:390,.105*amp,.24,'drum',{end:heavy?85:137});
        tone(fx,t+.065,heavy?816:1212,.026*amp,.4,'sine',{end:heavy?751:1130});
      } else {
        const note = e.player===1 ? 69 : 62;
        rush(fx,t,.07*amp,.38,510,1830,.08);
        chime(fx,t+.036,note,.06*amp,.76);
        tone(fx,t,hz(note-7),.053*amp,.32,'sine',{end:hz(note)});
      }
      if(e.skill===3){
        if(own)clearSpace(t,.73,.27);
        drum(fx,t+.164,.148*amp,1.1);
        if(own){
          const tones=[[45,52,57],[62,69,74],[55,62,67],[57,65,76]][slot];
          for(const [i,n] of tones.entries())chime(fx,t+i*.071,n,.076,1.35);
        }
      }
    } else if (e.type==='land') {
      tone(fx,t,194,.123,.27,'drum',{end:77,pan:space(e.x)});
      chips(t,.027,4,e.x,.18);
    } else if (e.type==='blast') {
      if(e.zone.siege)quake(t,.87);
      else{
        clearSpace(t,.71,.165);
        tone(fx,t,153,.242,.845,'drum',{end:42,pan:space(e.x)*.54});
        rush(fx,t,.42,.75,1850,116);
        chips(t+.03,.045,8,e.x,.54);
      }
    } else if (e.type==='summon') {
      for(const side of [-1,1])tone(fx,t,71+side*6,.14,.94,'horn',{end:46,pan:.68*side});
      chips(t,.033,11,0,.72);
    } else if (e.type==='smash') {
      tone(fx,t,128,.195,.58,'drum',{end:55,pan:space(e.x)});
      rush(fx,t,.23,.51,3260,173);
    } else if (e.type==='shatter'||e.type==='disarm') {
      chips(t,.055,13,e.x,.53);
      drum(fx,t,.136,.93);
      if(e.type==='disarm'){
        chime(fx,t+.04,81,.093);chime(fx,t+.15,86,.065);
      }else rush(fx,t,.122,1.72,2180,512,.11);
    } else if (e.type==='dash' && e.player===slot) {
      rush(fx,t,.18,.31,2300,200,.072);
    } else if (e.type==='impact') {
      if(e.key==='leap'||e.key==='burst'||e.key==='doom')quake(t);
      else if(e.key==='recoil'||e.key==='wave'){
        drum(fx,t,.216,.7);surge(t,.165);
      }else if(e.key==='pulse'){
        drum(fx,t,.237,e.zone.wave%2?.9:1.04);
        chips(t+.02,.03,4);
      }else{
        drum(fx,t,.23,.91);
        rush(fx,t,.23,.88,1150,100);
        if(e.zone.type==='line'){
          rush(fx,t+.035,.29,.55,3600,191,.07);
          chips(t+.04,.038,7);
        }
        if(e.key==='cleave')surge(t,.121,-.48);
      }
    } else if (e.type==='hit' && e.target===slot) {
      tone(fx,t,185,.18,.31,'drum',{end:65});
      rush(fx,t,.24,.23,1450,160);
    } else if (e.type==='heal' || e.type==='revive') {
      const revived = e.type==='revive', amp = revived ? .1 : .052;
      chime(fx,t,69,amp);
      chime(fx,t+.09,74,amp*.84);
      if (revived) chime(fx,t+.22,81,.05);
    } else if (e.type==='shield') {
      tone(fx,t,147,.09,.86,'bell',{attack:.045,end:220});
      rush(fx,t,.085,.68,470,2500,.12);
    } else if (e.type==='knock' && e.target===slot) {
      rush(fx,t,.15,.62,2100,115,.06);
      tone(fx,t,190,.075,.5,'sine',{end:55});
    } else if (e.type==='chain') {
      for(const [i,note] of [68,65,61].entries()) chime(fx,t+i*.095,note,.085);
    } else if (e.type==='break'||(e.type==='core'&&e.broken)) {
      for(const [i,note] of [67,74,79,86].entries()) chime(fx,t+i*.058,note,.083);
      rush(fx,t,.14,.64,3100,760,.04);
    } else if (e.type==='down') {
      tone(fx,t,195,.13,1.45,'horn',{attack:.055,end:65});
    } else if (e.type==='stage') {
      for (let i=0;i<3;i++) drum(fx,t+i*.22,.19,1.42-i*.23);
      rush(fx,t,.15,1.42,145,870,.72);
    }
  }

  function unlock() {
    unlocked = true;
    if (!enabled) return;
    if (!ctx) init();
    if (!ctx) return;
    if (ctx.state==='suspended' || ctx.state==='interrupted') ctx.resume().catch(()=>{});
    if (state && !phase) sync(state);
  }
  function setEnabled(value) {
    enabled = !!value;
    if (!unlocked) return;
    if (!enabled && ctx) {
      master.gain.setTargetAtTime(0,ctx.currentTime,.014);
      closeMusic();
      phase = null;
    } else if (enabled) {
      unlock();
      if (ctx) master.gain.setTargetAtTime(.88,ctx.currentTime,.035);
    }
  }
  function ui() {
    if (active()) tone(fx,now(),620,.046,.13,'bell',{end:485});
  }
  return {unlock,setEnabled,event,sync,levels,ui};
}
