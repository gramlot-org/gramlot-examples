const origin=(process.argv[2]||'18095').startsWith('http')?process.argv[2]:`http://127.0.0.1:${process.argv[2]||18095}`;
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const b=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try {const p=await b.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.goto(`${origin}/advanced_gallery/pages/10-realtime/system_analysis`);
await p.waitForFunction(()=>window.gramlot?.data?.getItem('monitor.metrics.samples')>2,{},{timeout:30000});
console.log(await p.evaluate(()=>({samples:gramlot.data.getItem('monitor.metrics.samples'),error:gramlot.data.getItem('monitor.error'),cores:gramlot.data.getItem('monitor.metrics.cores')?.length,processes:gramlot.data.getItem('monitor.metrics.processes')?.length})));
await p.evaluate(()=>gramlot.data.setItem('monitor.control.running',false));await p.waitForTimeout(1000);
const stopped=await p.evaluate(()=>gramlot.data.getItem('monitor.metrics.samples'));await p.waitForTimeout(1000);
assert.equal(await p.evaluate(()=>gramlot.data.getItem('monitor.metrics.samples')),stopped);
await p.evaluate(()=>{for(const panel of ['disk','capacity','interfaces','memory_history','process_memory'])gramlot.data.setItem('monitor.control.panels.'+panel,true);gramlot.data.setItem('monitor.control.running',true)});
await p.waitForFunction(s=>gramlot.data.getItem('monitor.metrics.samples')>s+2,stopped);await p.waitForFunction(()=>gramlot.data.getItem('monitor.metrics.disk_usage')?.length>0&&gramlot.data.getItem('monitor.metrics.process_memory')?.length>0);assert.equal(await p.evaluate(()=>gramlot.data.getItem('monitor.error')),'');console.log(await p.evaluate(()=>({error:gramlot.data.getItem('monitor.error'),disk:gramlot.data.getItem('monitor.metrics.disk_usage')?.length,processMemory:gramlot.data.getItem('monitor.metrics.process_memory')?.length})));
await p.screenshot({path:`/tmp/monitor-${new URL(origin).hostname}-${new URL(origin).port||443}.png`});
await p.evaluate(()=>gramlot.dispose());
await p.waitForTimeout(1000);assert.deepEqual(errors,[]);
console.log('Sampling, pause/resume and disposal passed');
}finally{await b.close()}
