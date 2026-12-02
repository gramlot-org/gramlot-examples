import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const b=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try {for(const port of [18093,18094,18095]){
 const p=await b.newPage();p.on('pageerror',e=>console.log(port,'ERROR',e.message));
 await p.goto(`http://127.0.0.1:${port}/gallery/catalogue${port===18095?'/index.html':''}`);
 await p.waitForFunction(()=>window.gramlot?.data?.getItem('galleryIndex.modules'));
 assert.equal(await p.evaluate(()=>gramlot.data.getItem('galleryIndex.modules.mobileApplication').length),15);
 await p.evaluate(()=>gramlot.data.setItem('galleryIndex.showMobileExamples',true));
 await p.waitForFunction(()=>gramlot.data.getItem('galleryIndex.navigation.module_mobileApplication')?.length===15);
 await p.evaluate(()=>gramlot.data.setItem('galleryIndex.settingsOpen',true));
 console.log(port,await p.locator('#gallery-show-mobile').count(),'preference control; mobile entries',await p.evaluate(()=>gramlot.data.getItem('galleryIndex.navigation.module_mobileApplication').length));
 await p.screenshot({path:'/tmp/mobile-preferences-'+port+'.png'});
 await p.evaluate(()=>gramlot.data.setItem('galleryIndex.showMobileExamples',false));await p.waitForFunction(()=>!gramlot.data.getItem('galleryIndex.navigation.module_mobileApplication'));
 await p.close();
}}
finally {await b.close()}
