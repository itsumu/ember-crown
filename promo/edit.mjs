// Source times are in the authoritative simulation clock. Durations and
// cuts land on the game score's 112- and 148-bpm bar lines.
export const fps=60, intro=60*16/112, bar=60*4/148
export const shots=[]
let next=0
function add(id,end,take,from,to,cam,hud='none',card='',extra={}){
  const stop=Math.round(end*fps)
  shots.push({id,start:next,n:stop-next,take,from,to,cam,hud,card,...extra})
  next=stop
}
const beat=i=>intro+bar*i
// End points are camera XYZ + point of interest XYZ. Empty camera = game view.
add('challenge',intro/4,'miss',1.47,3.46,[[6.8,3,10.1,0,3.4,-2.35],[1.3,3.7,6.4,0,3.9,-2.25]],'none','',{fade:.3})
add('aim',intro*3/8,'miss',3.46,4.43,[[2,14,22,-.4,1,2],[.5,16,24,-.4,.7,3]],'tag')
add('launch',intro/2,'miss',4.43,5.36,[[15,6.9,13.1,0,1.5,5],[9,5.25,17,-1,-.82,13]],'none','',{trackFall:true})
add('dodge',intro,'roll',2.60,6.60,null,'play','roll',{flash:.24})
add('rally',beat(2),'lobby',.40,3.65,[[-9,6.7,18,-4.3,2.35,-.3],[-2,4.1,18.75,-4.4,2.55,.1]],'none','intro')
add('shield',beat(3),'guard',.62,1.737,[[2.1,3.55,.45,-.4,1.25,5],[.2,2.1,.71,-.4,1.19,5]],'none','tank')
add('flame',beat(4),'blade',.99,2.19,[[7.41,3.25,-2.93,3.34,1.32,2.2],[5.03,2.74,-2.3,3.34,1.25,2.2]],'none','blade')
add('starlight',beat(5),'staff',.86,2.24,[[-3.66,3.6,4.6,1.27,1.36,4.9],[-2.36,2.5,2.15,1.27,1.29,4.9]],'none','mage')
add('bloom',beat(6),'medic',7.82,9.28,[[-6.57,3.65,-1.05,-3.68,1.3,3.55],[-3.92,2.4,-.87,-3.68,1.27,3.49]],'none','healer')
add('ascend',beat(7),'raid',18.32,20.15,[[-6.7,5.6,19.2,0,2.45,-.7],[-4.2,9.6,24,0,4.5,1]])
add('impact',beat(9),'raid',20.15,23.53,null,'play','rim')
add('recoil',beat(10),'raid',23.53,25.20,[[7.7,10.8,22.4,0,1,3],[5.65,9.8,26,0,.9,3]],'none','knock')
add('seize',beat(11),'raid',26.21,28.22,[[6.5,5,13,1,1.5,5],[2.1,4.5,12.2,.8,1.45,5.3]],'none','')
add('rescue',beat(13),'raid',28.22,31.47,null,'play','prison')
add('rain',beat(14),'raid',38.17,40.52,[[14,11,18.4,0,.7,0],[10.75,15,19.25,0,.5,0]])
add('chain',beat(17),'raid',40.52,45.97,null,'play','bombs')
add('heart',beat(18),'raid',52.16,53.87,[[-7,4.1,11,0,3,0],[2,3.6,10,0,3.3,0]])
add('break',beat(20),'raid',73.47,76.78,null,'play','core')
add('summon',beat(21),'raid',88.05,89.89,[[5.25,5.4,20,0,1.8,0],[1,3.5,19,0,2,0]])
add('twins',beat(23),'raid',92.10,95.89,null,'play','adds')
add('target',beat(25),'raid',100.00,103.74,null,'play','target')
add('refuge',beat(26),'raid',107.53,109.62,[[-14,12.4,17.4,-1,1,2.7],[-10,15.3,17.2,-1,1,2.3]],'none','')
add('barrage',beat(28),'raid',126.87,130.67,null,'play','six')
add('laststand',beat(29),'raid',143.73,145.59,[[-9.4,6.3,14,0,2.45,3],[-4.5,3.4,15.35,0,2.52,3]])
add('push',beat(30.5),'raid',145.59,148.15,null,'play','')
add('victory',beat(32),'raid',148.15,150.13,[[6.65,4.4,19.5,0,2.55,1.5],[-.6,5.88,17,0,1.53,2]])
add('crown',beat(32)+4.55,'lobby',1,5.55,[[10,19,27,0,1,0],[-2.1,14,23.8,0,1,0]],'none','outro',{flash:.41,fadeOut:.49})
export const length=next
export const span=length/fps
export const source=(s,local)=>s.from+(s.to-s.from)*local/s.n
