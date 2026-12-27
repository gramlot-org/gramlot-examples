import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const origin='http://127.0.0.1:8198';
const browser=await chromium.launch();
try {
  for(const [width,locale] of [[390,'it-IT'],[1440,'en-US']]){
    const tab=await browser.newPage({viewport:{width,height:900},locale});
    const errors=[],sockets=[];
    tab.on('pageerror',err=>errors.push(err.message));
    tab.on('websocket',ws=>sockets.push(new URL(ws.url()).pathname));
    tab.setDefaultTimeout(15000);
    await tab.goto(origin+'/mobile-application/');
    await tab.locator('h1').filter({hasText:'Mobile application'}).first().waitFor();
    const link=tab.locator('a[href="./appearance"]').first();
    await link.click();
    await tab.waitForFunction(()=>window.gramlot?.data && document.body.innerText.trim().length>5);
    assert.ok(sockets.includes('/mobile-application/gramlot/store'),JSON.stringify(sockets));
    assert.deepEqual(errors,[]);
    console.log('Mobile browser passed',width,locale,sockets.length);
    await tab.close();
  }
} finally {await browser.close();}
