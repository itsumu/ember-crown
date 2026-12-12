// Run locally against the same subpath, or check the published release with --live.
import { chromium } from 'playwright-core'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
const live=process.argv.includes('--live')
const base='/ember-crown/'
const content=new Map([['','index.html'],['cover.jpg','cover.jpg'],['trailer/','trailer/index.html']])
let server
if(!live){
  server=createServer(async(req,res)=>{
    const file=req.url.startsWith(base)&&content.get(req.url.slice(base.length))
    if(!file)return res.writeHead(404).end()
    const body=await readFile(new URL('./docs/'+file,import.meta.url))
    res.writeHead(200,{'Content-Type':file.endsWith('.html')?'text/html; charset=utf-8':'image/jpeg'})
    res.end(body)
  }).listen(0,'127.0.0.1')
  await once(server,'listening')
}
const browser=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-unsafe-swiftshader']})
try{
  const url=(live?'https://itsumu.github.io':'http://127.0.0.1:'+server.address().port)+base
  const page=await browser.newPage({viewport:{width:1440,height:900}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('websocket',()=>errors.push('Unexpected room connection'))
  const res=await page.goto(url,{waitUntil:'domcontentloaded',timeout:100000})
  assert.equal(res.status(),200)
  await page.waitForSelector('#loading',{state:'hidden'})
  await page.getByText('单人模式',{exact:true}).waitFor()
  assert.equal(await page.locator('.member').count(),4)
  assert.equal(await page.locator('.member:not(.self)').count(),3)
  await page.click('#room')
  assert.equal(await page.locator('#join').count(),0)
  assert.equal(await page.locator('a.download').getAttribute('href'),'https://github.com/itsumu/ember-crown/releases/latest')
  await page.click('#solo')
  await page.click('#start')
  await page.locator('#game[data-phase=fight]').waitFor()
  await page.keyboard.press('Space')
  await page.waitForFunction(()=>!!document.querySelector('.skill:last-child i').textContent)
  await page.waitForSelector('#cast:not([hidden])')
  await page.screenshot({path:'/private/tmp/ember-pages-'+(live?'public':'local')+'.png'})
  console.log('Pages ready. AI party, offline UI, encounter, roll, boss cast OK')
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
    await page.getByText('单人模式',{exact:true}).waitFor()
    console.log('Seek and return to game OK')
  }
  assert.deepEqual(errors,[])
}finally{
  await browser.close()
  server?.close()
}
