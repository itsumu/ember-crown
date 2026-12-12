// Run locally against the same subpath, or check the published release with --live.
import { chromium } from 'playwright-core'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
const live=process.argv.includes('--live')
const base='/ember-crown/'
const content=new Map([['','index.html'],['game.js','game.js']])
for(const cue of ['coals','summons','fault','heart','crown']){
  const path='assets/score/'+cue+'.mp3'
  content.set(path,path)
}
let server
if(!live){
  server=createServer(async(req,res)=>{
    const file=req.url.startsWith(base)&&content.get(req.url.slice(base.length).split('?')[0])
    if(!file)return res.writeHead(404).end()
    const body=await readFile(new URL('./dist/pages/'+file,import.meta.url))
    res.writeHead(200,{'Content-Type':file.endsWith('.html')?'text/html; charset=utf-8':file.endsWith('.js')?'text/javascript':'audio/mpeg'})
    res.end(body)
  }).listen(0,'127.0.0.1')
  await once(server,'listening')
}
const browser=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-unsafe-swiftshader']})
try{
  const url=(live?'https://itsumu.github.io':'http://127.0.0.1:'+server.address().port)+base
  const page=await browser.newPage({viewport:{width:1440,height:900}})
  const errors=[]
  let scoreRequests=0,release
  if(!live){
    const gate=new Promise(resolve=>{release=resolve})
    await page.route('**/assets/score/*.mp3',async route=>{
      scoreRequests++
      await gate
      await route.continue()
    })
  }
  page.on('pageerror',e=>errors.push(e.message))
  page.on('websocket',()=>errors.push('Unexpected room connection'))
  const res=await page.goto(url,{waitUntil:'domcontentloaded',timeout:100000})
  assert.equal(res.status(),200)
  await page.waitForSelector('#loading',{state:'hidden'})
  assert.equal(scoreRequests,0)
  async function expectMenu(){
    await page.locator('#modes').waitFor()
    for(const id of ['#offline','#match','#friends'])await page.locator(id).waitFor()
    assert.deepEqual(errors,[])
  }
  async function playOffline(){
    await expectMenu()
    await page.click('#offline')
    await page.locator('#room').filter({hasText:'离线游玩'}).waitFor()
    assert.equal(await page.locator('.member').count(),4)
    assert.equal(await page.locator('.member:not(.self)').count(),3)
    assert.deepEqual(errors,[])
  }
  await expectMenu()
  await page.click('#match')
  assert.equal(await page.locator('#dialog-content p a').getAttribute('href'),'https://github.com/itsumu/ember-crown/releases/latest/download/ember-crown-server.zip')
  await page.click('#close')
  await playOffline()
  await page.click('#room')
  assert.equal(await page.locator('#join').count(),0)
  await page.click('#switch-mode')
  await playOffline()
  await page.click('#room')
  await page.click('#solo')
  await page.click('#start')
  await page.locator('#game[data-phase=fight]').waitFor()
  await page.keyboard.press('Space')
  await page.waitForFunction(()=>!!document.querySelector('.skill:last-child i').textContent)
  await page.waitForSelector('#cast:not([hidden])')
  await page.screenshot({path:'/private/tmp/ember-pages-'+(live?'public':'local')+'.png'})
  console.log('Pages ready. AI party, offline UI, encounter, roll, boss cast OK')
  if(!live){
    assert.ok(scoreRequests>=1)
    const score=page.waitForResponse(r=>r.url().endsWith('/summons.mp3'))
    release()
    assert.equal((await score).status(),200)
    console.log('Started fight with music downloads stalled, then loaded score OK')
    await page.close()
    await checkStartup(browser,url)
  }
  if(live){
    const resp=await page.goto(url+'trailer/',{waitUntil:'domcontentloaded'})
    assert.equal(resp.status(),200)
    const video=page.locator('video')
    await video.evaluate(v=>{v.muted=true;v.play().catch(()=>{})})
    await page.waitForFunction(()=>{const v=document.querySelector('video');return v.currentTime>.2||!!v.error},null,{timeout:90000})
    const result=await video.evaluate(v=>({duration:v.duration,width:v.videoWidth,error:v.error?.message,elapsed:v.currentTime}))
    console.log('Trailer',result)
    assert.ok(result.duration>64&&result.width>=1280&&result.elapsed>.2&&!result.error)
    await video.evaluate(v=>v.currentTime=46)
    await page.waitForFunction(()=>{const v=document.querySelector('video');return !v.seeking&&v.currentTime>46.1&&v.readyState>=2},null,{timeout:60000})
    await page.click('a[href="../"]')
    await page.waitForSelector('#loading',{state:'hidden'})
    assert.equal(page.url(),url)
    await playOffline()
    console.log('Seek and return to game OK')
  }
  assert.deepEqual(errors,[])
}finally{
  await browser.close()
  server?.close()
}

async function checkStartup(browser,url){
  const page=await browser.newPage()
  page.setDefaultTimeout(9000)
  const retry=page.locator('#retry')
  // No successful module evaluation. The small HTML shell must work alone.
  await page.route('**/game.js?*',r=>r.abort(),{times:1})
  await page.goto(url)
  await retry.waitFor()
  assert.match(await page.innerText('#loading'),/脚本加载失败/)
  await page.click('#retry')
  await page.locator('#offline').waitFor()
  console.log('Script failure reported and retry succeeded')
  await page.close()

  const frame=await browser.newPage()
  await frame.addInitScript(()=>{
    WebGL2RenderingContext.prototype.drawElements=()=>{throw new Error('Simulated draw failure')}
  })
  await frame.goto(url)
  await frame.locator('#retry').waitFor({timeout:7000})
  assert.match(await frame.innerText('#loading'),/战场渲染失败/)
  await frame.close()
  console.log('First-frame draw failure reported without hanging')

  const disabled=await browser.newPage()
  await disabled.addInitScript(()=>{
    const original=HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext=function(kind,...args){
      return kind==='webgl2'&&!location.search.includes('lite=1')?null:original.call(this,kind,...args)
    }
  })
  await disabled.goto(url)
  await disabled.locator('#lite').waitFor({timeout:8000})
  assert.match(await disabled.innerText('#loading'),/WebGL 2/)
  await disabled.click('#lite')
  await disabled.locator('#offline').waitFor({timeout:8000})
  assert.match(disabled.url(),/lite=1/)
  await disabled.close()
  console.log('WebGL disabled reported, retry works with WebGL restored')

  const old=await browser.newPage()
  const errors=[]
  old.on('pageerror',e=>errors.push(e.message))
  await old.addInitScript(()=>{
    Object.defineProperty(window,'localStorage',{get(){throw new Error('Storage unavailable')}})
    Element.prototype.replaceChildren=Array.prototype.at=Object.hasOwn=undefined
  })
  await old.goto(url)
  await old.locator('#offline').click({timeout:9000})
  await old.locator('#start').click({timeout:9000})
  await old.locator('#game[data-phase="fight"]').waitFor({timeout:9000})
  assert.deepEqual(errors,[])
  await old.close()
  console.log('Blocked storage and old DOM methods did not block startup')

  const file=await browser.newPage()
  file.on('websocket',()=>errors.push('Unexpected socket on file URL'))
  file.on('request',r=>{if(/^https?:/.test(r.url()))errors.push('Unexpected HTTP on file URL')})
  await file.goto(new URL('./index.html',import.meta.url).href)
  await file.locator('#recovery a').click({timeout:6000})
  await file.locator('#match').click({timeout:9000})
  await file.locator('#play-local').click({timeout:5000})
  await file.locator('#start').waitFor({timeout:7000})
  assert.deepEqual(errors,[])
  await file.close()
  console.log('Local source directs to the self-contained file, no network needed')

  const late=await browser.newPage()
  let release
  const gate=new Promise(resolve=>{release=resolve})
  await late.route('**/game.js?*',async route=>{await gate;await route.continue()})
  await late.goto(url,{waitUntil:'commit'})
  await late.locator('#retry').waitFor({timeout:21000})
  assert.match(await late.innerText('#loading'),/加载较慢/)
  release()
  await late.locator('#offline').waitFor({timeout:8000})
  assert.ok(await late.isHidden('#loading'))
  await late.close()
  console.log('Watchdog showed retry UI and recovered automatically on late script')
}
