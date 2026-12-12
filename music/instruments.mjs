// An offline, sample-free miniature orchestra for Ember Crown.
// All time values are beats except the envelope edges and room delays.
export const rate=44100;
const tau=2*Math.PI, {sin,cos,exp,floor,sqrt,abs,tanh,min,max}=Math;
const Hz=n=>440*2**((n-69)/12);
const clamp=x=>min(1,max(0,x));
const bell=(x,u,w)=>exp(-.5*((x-u)/w)**2);
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const waves=new Map();
// A wavetable per register, instrument and section. Bright and muted layers
// crossfade as a bow slows down, or a horn changes breath pressure.
function spectrum(kind,midi,hot){
  const key=kind+Math.round(midi)+hot;
  if(waves.has(key))return waves.get(key);
  const f=Hz(Math.round(midi)),shape=new Float32Array(4097);
  let mass=0;
  for(let k=1;k<=min(92,floor(14600/f));k++){
    const h=f*k;
    let a;
    if(kind==='choir'){
      const formants=bell(h,hot?775:477,113)+.65*bell(h,hot?1135:920,110)
        +.233*bell(h,2760,154)+.086*bell(h,3510,178);
      a=(.5/k**1.45+formants*1.9/k**.94)*exp(-h/7000);
    }else if(kind==='brass'){
      a=(.65+.84*bell(h,485,241)+.54*bell(h,1150,505))
        *exp(-h/(hot?2820:755))/k**(hot?.58:.9);
    }else if(kind==='reed'){
      a=(k%2?1:.36)*(.87+1.54*bell(h,1370,336))*exp(-h/(hot?3670:1740))/k**.86;
    }else if(kind==='bow'){
      const formants=.8+.64*bell(h,467,153)+.69*bell(h,2290,736)+1.06*bell(h,3410,720);
      a=formants*exp(-h/(hot?7500:2145))/k**(hot?.78:1.04)*(.83+.22*sin(k*12.3+f));
    }else if(kind==='bass'){
      a=exp(-h/(hot?2070:670))/k**1.06*(k%2?.9:1.12);
    }else if(kind==='string'){
      a=exp(-h/(hot?4430:1250))*sin(.135*Math.PI*k)/k**.84;
    }
    if(abs(a)<.000125)continue;
    const phi=kind==='bow'?sin(f+k*7.4)*1.3:kind==='reed'?k%3*.44:kind==='choir'?sin(k*2.2):.24*sin(k*24.7);
    for(let i=0;i<4096;i++)shape[i]+=a*sin(tau*i/4096*k+phi);
    mass+=a*a;
  }
  for(let i=0;i<4096;i++)shape[i]*=.63/sqrt(mass);
  shape[4096]=shape[0];waves.set(key,shape);return shape;
}
function sample(tab,phase) {
  const i=phase|0,k=i&4095;
  return tab[k]+(tab[k+1]-tab[k])*(phase-i);
}
export function orchestra(tempo,bars,seed=2309){
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const b=60/tempo,N=Math.round(b*bars*4*rate);
  const left=new Float32Array(N),right=new Float32Array(N),wetL=new Float32Array(N),wetR=new Float32Array(N);
  function track(at,pan,gain,room){
    let i=(Math.round(at*b*rate)+N*2)%N;
    const L=gain*sqrt((1-pan)*.5),R=gain*sqrt((1+pan)*.5);
    return s=>{
      left[i]+=L*s;right[i]+=R*s;wetL[i]+=L*s*room;wetR[i]+=R*s*room;
      if(++i===N)i=0;
    }
  }
  function line(kind,at,key,beats,gain,pan=0,style=0){
    const choir=kind==='choir',brass=kind==='brass',bass=kind==='bass',reed=kind==='reed',short=style===1;
    const count=choir?7:brass?4:bass?1:reed?1:6;
    const spread=choir?.52:brass?.26:reed||bass?0:.38;
    const secs=b*beats;
    const tail=min(secs*.73,short?.123:choir?.62:brass?.26:bass?.12:.32);
    const attack=min(.33*secs,short?.015:choir?.23:brass?.053:bass?.009:reed?.056:.095);
    const soft=spectrum(kind,key,0),hard=spectrum(kind,key,1);
    for(let j=0;j<count;j++){
      const section=count===1?0:j*2/(count-1)-1;
      const bend=(short?.018:.012)*(random()-.88);
      const f=Hz(key)*(1+section*(choir?.007:brass?.003:.005)+.00069*(random()-.5));
      const vibHz=(4.55+random()*1.29)*tau, vibOff=random()*tau;
      const w=4096*f/rate;
      let ph=random()*4096,old=0;
      const tap=track(at+(random()-.5)*(short?.021:.047),pan+section*spread,
        gain*(.93+.14*random())/sqrt(count),choir?.73:brass?.4:bass?.035:reed?.64:short?.29:.43);
      const len=Math.floor((secs+tail)*rate);
      for(let i=0;i<len;i++){
        const t=i/rate, u=t/secs;
        const vib=bass?0:sin(vibHz*t+vibOff)*clamp(t*4)*(choir?.0052:brass?.002:.0043);
        ph+=w*(1+vib+bend*exp(-t*24));
        const color=short?.91*exp(-t*5):choir?.73+.21*sin(2.1*t+vibOff):bass?.63*exp(-t*6):
          (brass?.89:.64)+.17*sin(t*3.71+vibOff)-.33*(u-.44)**2;
        const wave=sample(soft,ph)*(1-color)+sample(hard,ph)*color;
        const contour=short?.82*exp(-t*6.25)+.18:bass?.47+.53*exp(-t*4):
          (brass?.81:reed?.94:.84)+.14*sin(Math.PI*u)+.061*sin(t*5.2+vibOff);
        const env=smooth(t/attack)*(1-smooth((t-secs)/tail))*contour;
        const noise=random()-.5;
        const grain=(noise-old)*(.003+.03*exp(-t*19))*(choir||bass?.02:1);
        old=noise;
        tap((wave+grain)*env);
      }
    }
  }
  function chime(at,note,gain,pan=0,hammer=false) {
    const f=Hz(note), len=hammer?1.6:3.75;
    const tap=track(at,pan,gain,hammer?.57:.84);
    const ratios=hammer?[1,2.001,3.006,4.021,5.047,6.115,7.133]:[1,2.002,2.677,4.01,5.409,6.042,8.291];
    const partial=ratios.map((ratio,j)=>({
      a:[.74,.31,hammer?.19:.087,.081,.048,.024,.01][j],
      w:tau*f*ratio/rate,fall:exp(-(hammer?3.4:1.51)*(1+.54*j)/rate)
    }));
    for(let i=0;i<len*rate;i++){
      let val=0;
      for(const p of partial){val+=p.a*sin(i*p.w);p.a*=p.fall}
      const u=i/rate;
      val+=.285*sin(i*tau*f*1.0027/rate)*exp(-u*(hammer?4:1.63));
      tap(val*smooth(u/.004)*smooth((len-u)/.22));
    }
  }
  function drive(at,note,beats,gain,pan,muted) {
    // Two imperfectly tuned strings share a driven preamp and cabinet.
    const chord=[note,note+7,note+12].map((n,i)=>({
      tone:spectrum('string',n,1),dull:spectrum('string',n,0),
      ph:128+random()*132, w:4096*Hz(n)/rate*(.998+random()*.004),start:Math.round(i*.006*rate)
    }));
    const tap=track(at+random()*.013,pan,gain,.124);
    let bright=0,low=0,p1=0,p2=0,damp=0;
    const len=beats*b+.047;
    for(let i=0;i<len*rate;i++){
      const u=i/rate;
      let y=0;
      for(const v of chord){
        if(i<v.start)continue;
        v.ph+=v.w*(1+.012*exp(-u*29));
        const mix=exp(-u*(muted?19:2.3));
        y+=mix*sample(v.tone,v.ph)+(1-mix)*sample(v.dull,v.ph);
      }
      const decay=exp(-u*(muted?12:1.6));
      const scratch=(random()-.5)*.35*exp(-u*116);
      bright+=.045*(y-bright);
      const x=tanh((y-.6*bright+scratch)*2.36*decay);
      low+=.012*(x-low);
      p1+=.41*(x-low-p1);p2+=.48*(p1-p2);damp+=.14*(p2-damp);
      tap((p2-.35*damp)*smooth(u/.003)*smooth((len-u)/.047));
    }
  }
  function drum(kind,at,gain,pan=0,pitch=1){
    const snare=kind==='snare',kick=kind==='kick',metal=['hat','crash','air'].includes(kind);
    const len=({hat:.115,crash:2.36,air:.82,tom:.98,kick:.54,snare:.47,rim:.25})[kind];
    const tap=track(at,pan,gain,({hat:.18,crash:.46,air:.17,tom:.34,kick:.036,snare:.32,rim:.27})[kind]);
    let phase=0,y=0,z=0,prev=0;
    const ring=snare?191:kick?52:kind==='rim'?700:86;
    const omega=tau*ring*pitch/rate;
    for(let i=0;i<len*rate;i++){
      const t=i/rate,u=t/len;
      const rnd=random()-.5;y+=.11*(rnd-y);z+=.55*(rnd-z);
      const attack=(rnd-prev)*.26;prev=rnd;
      let s;
      if(metal){
        const open=kind==='air'?smooth(u):exp(-u*(kind==='hat'?6:4));
        s=(rnd-z+.41*(z-y))*(.8+.18*sin(2314*t)+.15*sin(3878*t))*open;
      }else{
        phase+=omega*(1+(kick?2.36:.35)*exp(-t*(kick?95:43))+.13*exp(-t*11));
        const body=sin(phase)+.42*sin(1.58*phase+.44)*exp(-t*10)+.21*sin(2.31*phase-.54)*exp(-t*19);
        s=.76*body*exp(-u*(snare?9:6.45));
        s+=(kick?1.28*attack:1.03*z+attack)*exp(-t*(kick?124:49));
        if(snare)s+=1.42*(rnd-y)*exp(-t*13.4);
        if(kind==='tom')s+=.44*sin(phase*.74)*exp(-u*5.5)+1.41*y*exp(-t*11);
      }
      tap(s*smooth(t/.0018)*smooth((1-u)*6));
    }
  }
  function render(){
    // Run the FDN for a whole extra pass so the ringing tail wraps at the
    // sample-accurate loop seam. A gentle linked compressor protects impacts.
    const tails=[1597,1871,2207,2399,2677,2903,3089,3433].map(n=>new Float32Array(n));
    const feedback=new Float32Array(8), values=new Float32Array(8);
    const out=Buffer.alloc(N*8);
    let peak=0,total=0,level=0,response=1,lpL=0,lpR=0;
    for(let i=0;i<N*2;i++){
      const k=i%N;
      let sum=0;
      for(let a=0;a<8;a++){
        const buf=tails[a],at=i%buf.length;
        values[a]=buf[at];sum+=values[a];
      }
      for(let a=0;a<8;a++){
        const buf=tails[a],at=i%buf.length;
        const input=(a%2?wetR[k]:wetL[k])*(a%3?1:-1);
        feedback[a]+=.48*(.25*sum-values[a]-feedback[a]);
        buf[at]=.27*input+.825*feedback[a];
      }
      let l=left[k]+.54*(values[0]-values[2]+values[4]-values[6]);
      let r=right[k]+.54*(values[1]-values[3]+values[5]-values[7]);
      lpL+=.003*(l-lpL);lpR+=.003*(r-lpR);
      l-=lpL;r-=lpR;
      const v=.5*(l*l+r*r);
      level+=(v-level)*(v>level?.007:.00025);
      const goal=1/(1+2.2*sqrt(level));
      response+=(goal-response)*(goal<response?.003:.00031);
      const L=tanh(l*response*1.35),R=tanh(r*response*1.35);
      if(i>=N){
        peak=max(peak,abs(L),abs(R));total+=.5*(L*L+R*R);
        out.writeFloatLE(L,k*8);out.writeFloatLE(R,k*8+4);
      }
    }
    return {out,rms:sqrt(total/N),peak};
  }
  return {line,chime,drum,drive,render,random};
}
