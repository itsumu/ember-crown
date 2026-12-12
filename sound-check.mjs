// Exercise the local mixer's Web Audio output inside a disposable browser.
// The meter only receives the game's own master bus. It cannot access the
// device's microphone or the output of other applications.
import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
import {once} from 'node:events'
import {writeFile} from 'node:fs/promises'
import {createRaidServer} from './server.mjs'
const executablePath=process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const browser=await chromium.launch({executablePath,headless:true,args:['--enable-unsafe-swiftshader']})
const server=createRaidServer().listen(0,'127.0.0.1')
await once(server,'listening')
const errors=[]
try{
  for(const offline of [false,true]){
    const page=await browser.newPage({viewport:{width:1280,height:720}})
    page.setDefaultTimeout(13000)
    page.on('pageerror',e=>errors.push(e.message))
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
    await page.addInitScript(()=>{
      const samples=[],decoded=[],loops=[]
      window.meter={samples,decoded,loops,rate:0}
      const Context=window.AudioContext
      window.AudioContext=class extends Context{
        constructor(options){super(options);meter.rate=this.sampleRate}
        createBufferSource(){
          const src=super.createBufferSource(),start=src.start.bind(src)
          src.start=(...args)=>{
            if(src.loop&&src.buffer?.duration>10)loops.push(src.buffer.duration)
            start(...args)
          }
          return src
        }
        createDynamicsCompressor(){
          const node=super.createDynamicsCompressor()
          const meterNode=this.createScriptProcessor(2048,2,1)
          node.connect(meterNode)
          meterNode.connect(this.destination)
          meterNode.onaudioprocess=e=>{
            const L=e.inputBuffer.getChannelData(0),R=e.inputBuffer.getChannelData(1)
            for(let i=0;i<L.length;i+=2)samples.push((L[i]+R[i])*.5)
          }
          return node
        }
        async decodeAudioData(data){
          const buffer=await super.decodeAudioData(data)
          decoded.push(buffer.duration);return buffer
        }
      }
    })
    await page.goto(offline?new URL('./dist/ember-crown.html',import.meta.url).href:'http://127.0.0.1:'+server.address().port)
    await page.waitForSelector('#loading',{state:'hidden'})
    await page.click('#offline')
    await page.locator('#drills').waitFor()
    await page.click('#mixer')
    await page.waitForFunction(()=>meter.loops.length===1)
    const level=()=>page.evaluate(()=>{
      const v=meter.samples.slice(-Math.floor(meter.rate/5))
      return Math.sqrt(v.reduce((a,b)=>a+b*b,0)/v.length)
    })
    await page.waitForTimeout(850)
    const on=await level()
    assert.ok(on>.008,'lobby music '+on)
    await page.locator('#bgm-vol').focus()
    await page.keyboard.press('Home')
    await page.waitForTimeout(850)
    const silent=await level()
    assert.ok(silent<.0015,'music off '+silent)
    await page.keyboard.press('End')
    await page.keyboard.press('Escape')
    await page.click('#drills')
    await page.click('[data-drill="rim"]')
    await page.waitForSelector('[data-phase="fight"]')
    await page.waitForFunction(()=>meter.loops.length===2)
    await page.waitForTimeout(7650)
    const stats=await page.evaluate(()=>{
      let peak=0,rms=0
      for(const v of meter.samples){peak=Math.max(Math.abs(v),peak);rms+=v*v}
      return {peak,rms:Math.sqrt(rms/meter.samples.length),rate:meter.rate/2,cues:meter.loops,decoded:meter.decoded}
    })
    console.log(offline?'standalone':'served',stats,'music on / off',on,silent)
    assert.ok(stats.peak<1&&stats.peak>.1)
    assert.ok(stats.rms>.01)
    assert.equal(stats.cues.length,2)
    if(!offline){
      const base64=await page.evaluate(()=>{
        const pcm=new Int16Array(meter.samples.map(n=>Math.round(n*32767)))
        const bytes=new Uint8Array(pcm.buffer)
        let result=''
        for(let i=0;i<bytes.length;i+=4096)result+=String.fromCharCode(...bytes.subarray(i,i+4096))
        return btoa(result)
      })
      await writeFile('/private/tmp/crown-mix.s16le',Buffer.from(base64,'base64'))
    }
    await page.close()
  }
  assert.deepEqual(errors,[])
}finally{
  if(errors.length)console.log(errors)
  await browser.close();server.close()
}
