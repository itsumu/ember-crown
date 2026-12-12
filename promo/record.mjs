import {chromium} from 'playwright-core'
import {once} from 'node:events'
import {mkdir,readFile} from 'node:fs/promises'
import {createRaidServer} from '../server.mjs'
import {take} from './take.mjs'
import {shots} from './edit.mjs'
export const temp='/private/tmp/ember-film'
const takes=new Map()
export function footage(shot){
  if(!takes.has(shot.take)){
    const stop=Math.max(...shots.filter(s=>s.take===shot.take).map(s=>s.to))
    takes.set(shot.take,take(shot.take,Math.ceil(stop+1)))
  }
  return takes.get(shot.take)
}
export async function recorder(task){
  await mkdir(temp,{recursive:true})
  const browser=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless:true,args:['--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding','--force-color-profile=srgb']})
  const server=createRaidServer().listen(0,'127.0.0.1')
  await once(server,'listening')
  const url='http://127.0.0.1:'+server.address().port+'/'
  try{await task(browser,url)}finally{
    await browser.close()
    server.close()
  }
}

export async function recordingPage(browser,url){
  const [script,style,director,graphics]=await Promise.all(['../client.mjs','film.css','director.js','graphics.js'].map(name=>readFile(new URL(name,import.meta.url),'utf8')))
  const client=script
    .replaceAll('requestAnimationFrame(loop)','void 0')
    .replace('resultTimer=setTimeout(()=>{if(g?.phase===finish&&!dialog.open)result()},delay)','')
    .replace('const now=performance.now(),line','const now=srcTime*1000,line')
    .replace("el.className='float'","el.className='float';el.dataset.born=srcTime")
  if(script===client||client.includes('requestAnimationFrame(loop)'))throw new Error('capture hook mismatch')
  const page=await browser.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1})
  const cdp=await page.context().newCDPSession(page)
  page.on('pageerror',e=>{console.error(e);process.exitCode=1})
  page.on('console',m=>{if(m.type()==='error')console.error(m.text())})
  await page.addInitScript(()=>{
    let seed=1431157
    Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  })
  await page.route('**/client.mjs',route=>route.fulfill({contentType:'text/javascript',body:[client,director,graphics].join('\n')}))
  async function select(shot){
    const {slot,tape}=footage(shot),low=Math.max(0,Math.floor((shot.from-1.38)*30))
    await page.goto(url)
    await page.waitForFunction(()=>typeof window.loadShot==='function')
    await page.addStyleTag({content:style})
    await page.evaluate(data=>window.loadShot(data),{shot:{...shot,slot},low,track:tape.slice(low,Math.ceil(shot.to*30)+3)})
  }
  async function snap(frame,probe=false){
    await page.evaluate(data=>window.drawFrame(...data),[frame,probe])
    const {data}=await cdp.send('Page.captureScreenshot',{format:'png',optimizeForSpeed:true,fromSurface:true,captureBeyondViewport:false})
    return Buffer.from(data,'base64')
  }
  return {page,select,snap,cdp}
}
