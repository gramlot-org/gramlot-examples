import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const origin='http://127.0.0.1:8198';
const mount='/mobile-application/';
const browser=await chromium.launch();
try {
  for(const [width,locale] of [[390,'it-IT'],[1440,'en-US']]){
    const tab=await browser.newPage({viewport:{width,height:900},locale});
    const errors=[],sockets=[];
    tab.on('pageerror',err=>{errors.push(err.message);console.error(err.message.slice(0,200));});
    tab.on('console',msg=>{if(msg.type()==='error') console.error(msg.text().slice(0,180));});
    tab.on('response',r=>{if(r.status()>=400) console.warn(r.status(),new URL(r.url()).pathname);});
    tab.on('websocket',ws=>sockets.push(new URL(ws.url()).pathname));
    tab.setDefaultTimeout(12000);
    const entries=(await (await tab.request.get(origin+mount+'catalog.json')).json()).entries;
    assert.equal(entries.length,17);
    const open=async path=>{
      const response=await tab.goto(origin+mount+path);
      assert.equal(response.status(),200,path);
      await tab.locator('h1').first().waitFor().catch(async error=>{
        console.log('DOM',path,(await tab.locator('body').innerText()).slice(0,180),sockets);
        throw error;
      });
      assert.deepEqual(errors,[],path);
    };
    await open('');
    await tab.locator('a[href]').first().waitFor();
    const links=await tab.locator('a[href]').evaluateAll(nodes=>nodes.map(el=>new URL(el.href).pathname));
    let seen=0;
    for(const entry of entries){
      const path=mount+entry.path;
      assert.equal(links.includes(path),!entry.requires.length,path);
      if(entry.requires.length){
        assert.equal((await tab.request.get(origin+path)).status(),404);
        continue;
      }
      await open(entry.path);
      const back=tab.getByRole('link',{name:'All examples'}).first();
      assert.equal(new URL(await back.evaluate(el=>el.href)).pathname,mount+'index');
      seen++;
    }
    assert.equal(seen,15);
    assert.ok(sockets.includes(mount+'gramlot/store'),JSON.stringify(sockets));
    assert.deepEqual(errors,[]);
    console.log('Mobile browser passed',width,locale,seen,'pages',sockets.length,'sockets');
    await tab.close();
  }
} finally {await browser.close();}
