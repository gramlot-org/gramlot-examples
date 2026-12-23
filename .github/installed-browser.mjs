import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser = await chromium.launch({executablePath:process.env.CHROME});
console.log('Chromium', browser.version());
try {
 for (const port of [8781,8782]) {
  const origin='http://127.0.0.1:'+port;
  for (const width of [1280,390]) {
   const page = await browser.newPage({locale:'it-IT',viewport:{width,height:844},hasTouch:width===390,isMobile:width===390});
   page.setDefaultTimeout(12000);
   page.on('pageerror',e=>console.log('pageerror',e.message.slice(0,200)));
   page.on('response',r=>{if(r.status()>=400)console.log(r.status(),new URL(r.url()).pathname.slice(0,150))});
   await page.goto(origin+'/?check=1#test',{waitUntil:'domcontentloaded'});
   const bar=page.locator('#multiframe-menubar');
   const settings=bar.locator('#multiframe-settings-button');
   try {
    await settings.waitFor();
    await page.addStyleTag({content:'#multiframe-menubar { --gramlot-button-icon-padding: 10px }'});
    await page.waitForFunction(()=>document.querySelector('#multiframe-settings-button')?.parameters.caption==='Impostazioni');
    const before=await settings.evaluate(el=>el.previousElementSibling.id || el.previousElementSibling.localName);
    console.log(port,width,'before Settings',before);
    const control=await settings.evaluateHandle(el=>el.previousElementSibling);
    const line=control.asElement();
    assert.equal(await line.evaluate(x=>x.parameters.icon),'globe');
    assert.equal(await line.evaluate(x=>x.parameters.caption),'it');
    assert.ok(await line.isVisible());
    assert.equal(await bar.locator('.toolbar-more:visible').count(),0);
    await line.click();
    await page.getByText('العربية',{exact:true}).filter({visible:true}).first().click();
    await page.waitForURL(/lang=ar#test/);
    await settings.waitFor();
    assert.equal(await page.locator('html').getAttribute('dir'),'rtl');
    await page.goto(origin+'/',{waitUntil:'domcontentloaded'});
    await settings.waitFor();
    assert.equal(await page.locator('html').getAttribute('lang'),'ar');
    console.log('PASS installed language selection',port,width);
   } catch(e) {
    console.log((await bar.count()) ? await bar.evaluate(b=>Array.from(b.children,x=>[x.localName,x.id,x.parameters?.icon,x.hidden,x.getBoundingClientRect().width])):'No bar');
    throw e;
   } finally {await page.close();}
  }
 }
} finally {await browser.close();}
