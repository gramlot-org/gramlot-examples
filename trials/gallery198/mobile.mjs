import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const origin='http://127.0.0.1:8198';
const browser=await chromium.launch();
try {
  for(const [width,locale] of [[390,'it-IT'],[1440,'en-US']]){
    const tab=await browser.newPage({viewport:{width,height:900},locale});
    const errors=[],sockets=[];
    tab.on('pageerror',err=>{errors.push(err.message);console.error(err.message.slice(0,200));});
    tab.on('console',msg=>{if(msg.type()==='error') console.error(msg.text().slice(0,180));});
    tab.on('response',r=>{if(r.status()>=400) console.warn(r.status(),new URL(r.url()).pathname);});
    tab.on('requestfailed',r=>console.warn(new URL(r.url()).pathname,r.failure()?.errorText));
    tab.on('websocket',ws=>sockets.push(new URL(ws.url()).pathname));
    tab.setDefaultTimeout(15000);
    await tab.goto(origin+'/mobile-application/');
    await tab.locator('h1').first().waitFor().catch(async error=>{
      console.log('DOM', (await tab.locator('body').innerText()).slice(0,180),sockets);
      throw error;
    });
    const link=tab.locator('a[href$="/appearance"]').first();
    await link.click();
    await tab.waitForFunction(()=>window.gramlot?.data && document.body.innerText.trim().length>5);
    await tab.locator('h1').first().waitFor();
    assert.ok(sockets.includes('/mobile-application/gramlot/store'),JSON.stringify(sockets));
    assert.deepEqual(errors,[]);
    console.log('Mobile browser passed',width,locale,sockets.length);
    await tab.close();
  }
} finally {await browser.close();}
