// Exercise the shipped result dialog in Chrome through the normal entry points.
import {chromium} from 'playwright-core'
import {once} from 'node:events'
import {mkdir} from 'node:fs/promises'
import {createRaidServer} from './server.mjs'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-unsafe-swiftshader']})
const server=createRaidServer().listen(0,'127.0.0.1')
await once(server,'listening')
const dir='/private/tmp/crown-results'
await mkdir(dir,{recursive:true})
const errors=[]
try{
  const url='http://127.0.0.1:'+server.address().port
  const page=await browser.newPage({viewport:{width:1680,height:1050},deviceScaleFactor:1.5})
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(url)
  await page.waitForSelector('#loading',{state:'hidden'})
  await page.click('#offline')
  async function check(phase){
    await page.waitForSelector('#game[data-phase="'+phase+'"]',{timeout:100000})
    const box=page.locator('dialog[open]')
    await box.locator('.scores').waitFor()
    for(const [width,height] of [[1680,1050],[1280,720],[390,844],[844,390]]){
      await page.setViewportSize({width,height})
      await page.evaluate(()=>document.fonts.ready)
      const report=await box.locator('.scores .medal').evaluateAll(list=>list.map(el=>{
        const r=el.getBoundingClientRect(),s=el.querySelector('svg').getBoundingClientRect()
        return [Math.abs(r.x+r.width/2-s.x-s.width/2),Math.abs(r.y+r.height/2-s.y-s.height/2),s.width/r.width]
      }))
      console.log(phase,width,'max icon offset',Math.max(...report.flatMap(([x,y])=>[x,y])))
      assert.equal(report.length,4)
      assert.ok(report.every(([x,y,s])=>x<.1&&y<.1&&s>.65&&s<.8))
      assert.equal(await box.evaluate(e=>e.scrollWidth<=e.clientWidth+1),true)
      if(width===1680||width===390)await box.screenshot({path:dir+'/'+phase+'-'+width+'.png'})
    }
    await page.setViewportSize({width:1680,height:1050})
    await page.click('#return')
    await page.waitForSelector('#game[data-phase="lobby"]')
  }
  await page.click('#start')
  await check('lost')
  await page.click('#drills')
  await page.click('[data-drill="rim"]')
  await check('won')
  assert.deepEqual(errors,[])
}finally{await browser.close();server.close()}
