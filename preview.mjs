import { chromium } from 'playwright-core'
const executablePath=process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const browser=await chromium.launch({executablePath,headless:true,args:['--enable-unsafe-swiftshader']})
try {
 const name=process.argv[2] ?? 'lobby'
 const page=await browser.newPage({viewport:{width:+process.argv[3]||1440,height:+process.argv[4]||900},deviceScaleFactor:1})
 page.on('console',m=>{if(m.type()!=='debug')console.log(m.type(),m.text().slice(0,1000))})
 page.on('pageerror',e=>console.log(e.stack))
 page.on('response',r=>{if(!r.ok())console.log('http',r.status(),r.url())})
 if(name==='model')await page.route('http://localhost:4183/',route=>route.fulfill({contentType:'text/html',body:`<style>body{margin:0}canvas{width:100%;height:100%;display:block}</style><canvas></canvas><script type=importmap>{"imports":{"three":"/node_modules/three/build/three.module.js","three/addons/":"/node_modules/three/examples/jsm/"}}</script>
 <script type=module>
 import {createWorld} from './world.mjs'
 import {createBoss} from './characters.mjs'
 let w=createWorld(document.querySelector('canvas')), boss=createBoss()
 w.scene.add(boss.root);boss.root.position.z=-2.5;boss.root.scale.setScalar(1.12)
 function f(t){boss.update(t/1000,1/60,{});w.frame(t/1000,1/60,false,{x:0,z:0},0);w.render();requestAnimationFrame(f)}
 f(0)
 </script>`}))
 await page.goto('http://localhost:4183/',{waitUntil:'load'})
 if(name!=='model'){
   await page.waitForSelector('#loading',{state:'hidden'})
   await page.locator('#modes').waitFor()
   if(name==='queue')await page.click('#match')
   else if(name==='room'){
     await page.click('#friends')
     await page.click('#create-room')
   }else if(name!=='modes')await page.click('#offline')
   if(name!=='modes')await page.locator('#start').waitFor()
 }
 await page.waitForTimeout(1450)
 if(name==='fight'){
   await page.click('#start')
   await page.waitForTimeout(5600)
 }else if(name==='room')await page.click('#room')
 await page.screenshot({path:'/private/tmp/ember-'+name+'.png', timeout:18000})
 if(name==='modes'||name==='queue'){
   for(const [width,height] of [[390,844],[844,390],[768,840],[1280,720]]){
     await page.setViewportSize({width,height})
     await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
     await page.screenshot({path:'/private/tmp/ember-'+name+'-'+width+'.png', timeout:18000})
   }
 }
 console.log((await page.locator('body').innerText()).slice(0,500))
}finally{await browser.close()}
