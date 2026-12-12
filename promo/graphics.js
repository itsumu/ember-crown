// All copy, movements, fades, meter and highlights are sampled at the output
// time, never at wall-clock speed. DOM HUD elements above the WebGL canvas
// are the original client widgets. These are just the film's titles.
const titles={
  roll:['直线击退','侧身翻滚'],
  rim:['外环崩塌','跳砸前，站进青环'],
  knock:['断环余波',''],
  prison:['晶牢封印','击碎晶牢，救出队友'],
  bombs:['岩弹连爆','看清顺序，逐排闪避'],
  core:['熔心暴露','倒计时结束前，击碎熔心'],
  adds:['双岩侍','躲开夹击，逐个击破'],
  target:['天炉封阵','集火金标岩弹，打开缺口'],
  six:['六向裂隙','避开岩弹，站进射线间隙']
}
const jobs={tank:2,blade:3,mage:3,healer:1}
const film=document.createElement('section')
film.id='film'
document.body.append(film)
const sparks=[]
let plate,glint,lines,filler,introTitle=false,roleCard=false,keysActive
function mountGraphics(){
  const id=shot.card
  let html=''
  if(id==='intro'||id==='outro'){
    introTitle=true
    html='<div class="mist '+id+'"></div><div class="scorch"></div><div class="plate '+id+'">'+
      '<div class="crown-seal"><i></i><img src="./assets/crest.svg"></div>'+
      '<h1 class="wordmark">烬冠之巅</h1><div class="lockup"><i></i>EMBER CROWN<i></i></div>'+
      '<p class="subline">'+(id==='intro'?'四人协作首领战':'好友联机 <b></b> AI 补位 <b></b> 网页即玩')+'</p></div>'
  }else if(Object.hasOwn(jobs,id)){
    roleCard=true
    html='<div class="grad"></div><div class="plate job" style="--job:'+ROLES[id].color+'">'+medal(id)+
      '<div class="job-copy"><h2>'+ROLES[id].name+'</h2><div>'+SKILLS[id][jobs[id]].name+'</div></div></div>'
  }else if(Object.hasOwn(titles,id)){
    const [title,detail]=titles[id]
    const action=id==='roll'?'<span class="call"><strong>D</strong> <span>+</span> <strong>Space</strong></span>':''
    html='<div class="grad"></div><div class="plate legend"><div class="taper"><i></i></div><h2>'+title+'</h2>'+
      (detail?'<p>'+action+detail+'</p>':'')+'</div>'
  }
  film.innerHTML=html+'<div class="flare"></div><div class="black"></div>'
  plate=$('.plate')
  glint=$('.flare')
  filler=$('.black')
  keysActive=$('.call')
  if(introTitle){
    const space=$('.scorch')
    let seed=536635
    const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
    for(let i=0;i<205;i++){
      const el=document.createElement('div'),size=rand()**2*5+1
      el.style.width=size+'px'
      el.style.height=size*(1+rand()*.85)+'px'
      el.style.backgroundColor=i%5?'#ffb247':'#fff1bb'
      space.append(el)
      sparks.push({el,x:rand()*2000-50,y:rand()*1200-80,rate:45+rand()*166,phase:rand()*10,f:rand()*.85+.15})
    }
  }
}
function drawGraphics(t,rest){
  glint.style.opacity=shot.flash?.56*(1-smooth(t/shot.flash)):0
  filler.style.opacity=Math.max(shot.fade?1-smooth(t/shot.fade):0,shot.fadeOut?1-smooth((rest-1/60)/shot.fadeOut):0)
  if(!plate)return
  if(introTitle){
    const end=shot.card==='outro'
    const scale=(end?1:.73)*(.933+.07*smooth(t/.56)+.04*(1-Math.exp(-t/3.4)))
    plate.style.transform='translate(-50%,-50%) scale('+scale+')'
    plate.style.opacity=smooth(t/.31)*(end?1:smooth(rest/.24))
    plate.style.setProperty('--shine',(clamp01((t-.36)/1.65)*157-23)+'%')
    $('.crown-seal').style.transform='translateY('+(-24*(1-smooth(t/.65)))+'px)'
    $('.lockup').style.clipPath='inset(0 '+((1-smooth((t-.12)/.7))*50)+'%)'
    const sub=smooth((t-.49)/.44)
    $('.subline').style.opacity=sub
    $('.subline').style.transform='translateY('+((1-sub)*14)+'px)'
    for(const {el,x,y,rate,phase,f} of sparks){
      el.style.transform='translate('+ (x+Math.cos(t*2+phase)*28)+'px,'+(((y+2400-rate*t)%1200)-60)+'px) rotate('+(phase+t)*60+'deg)'
      el.style.opacity=(.62+.33*Math.sin(t*2.6+phase))*f
    }
    return
  }
  const amount=smooth(t/(roleCard?.15:.24))*smooth(rest/(roleCard?.14:.23))
  plate.style.opacity=amount
  plate.style.transform='translateX('+((amount-1)*21)+'px)'
  $('.grad').style.opacity=.97*amount
  if(keysActive)keysActive.classList.toggle('lit',srcTime>=3.795&&srcTime<4.3)
}
