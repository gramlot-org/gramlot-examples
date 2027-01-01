// Run from the Examples root: node scripts/verify_native_lot.mjs py=http://localhost:8091 js=http://localhost:8092 rs=http://localhost:8049
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {chromium}=createRequire(process.cwd()+'/package.json')('playwright');
const hosts=process.argv.slice(2);
assert(hosts.length);
const browser=await chromium.launch();
const routes={w08:'gallery/01-inputs/05-numbers_and_sliders/01-horizontal_slider',b11:'gallery/02-binding/04-complete_page','chart-types-11':'chart_gallery/86-chart-types/diagnosis'};
try{
for(const arg of hosts)for(const lang of ['en','it','ar'])for(const [id,path] of Object.entries(routes)){
 const [runtime,origin]=arg.split('=');
 const p=await browser.newPage({viewport:{width:lang==='ar'?390:1100,height:950},hasTouch:lang==='ar',colorScheme:lang==='it'?'dark':'light'});
 p.setDefaultTimeout(8500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const data=k=>p.evaluate(k=>window.gramlot.data.getItem(k),k);
 const set=(k,v)=>p.evaluate(([k,v])=>{window.gramlot.data.setItem(k,v)},[k,v]);
 const click=async key=>{const ctrl=await p.evaluateHandle(k=>document.getElementById(k).control,key);await(lang==='ar'?ctrl.tap():ctrl.click())};
 const check=(k,v)=>p.waitForFunction(([k,v])=>window.gramlot.data.getItem(k)===v,[k,v]);
 const frame=()=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true)))));
 try{
  const res=await p.goto(new URL('/'+path+'?wrapper=data&lang='+lang,origin).href);
  assert(res.ok(),String(res.status()));
  await p.waitForFunction(k=>!!window.gramlot?.data&&!!document.getElementById(k)?.control,id==='w08'?'stick':id==='b11'?'title-field':'diagnosis-close');
  if(lang==='ar')assert.equal(await p.evaluate(()=>getComputedStyle(document.documentElement).direction),'rtl');
  if(id==='w08'){
   const key=async (id,key)=>{await p.evaluate(id=>document.getElementById(id).control.querySelector('input').focus(),id);await p.keyboard.down(key)};
   await key('plane','ArrowRight');await p.keyboard.up('ArrowRight');await check('sliders.point.x',0.1);
   await set('sliders.speed',1);await set('sliders.easing','linear');
   await key('stick','ArrowUp');assert.equal(await data('sliders.stick.y'),0.1);await p.keyboard.up('ArrowUp');await check('sliders.stick.y',0);
   await p.locator('summary').first().click();await click('locked');await check('sliders.locked',true);
   assert(await p.locator('#plane input').first().isDisabled());await click('locked');await check('sliders.locked',false);
   const curves=await data('sliders.curves');assert(curves.includes('ease-out:'));if(lang!=='en')assert(!curves.includes('ease-out:Ease out'));
   console.log('curves',curves);
  }else if(id==='b11'){
   await p.locator('#title-field input').fill('Test 123');
   assert.equal(await p.locator('#title').textContent(),'Test 123');assert.equal(await p.locator('.complete-hero p').textContent(),'Test 123');
   await click('show-theo');await check('event.show.theo',false);assert.equal(await p.locator('#session-1').evaluate(e=>e.style.visibility),'hidden');
   await check('event.stop.studio',true);await click('stop-hall');await check('event.stop.hall',true);await check('event.stop.studio',false);
   assert.equal(await p.locator('#ring-studio').evaluate(e=>e.style.visibility),'hidden');
   await click('faq-open');assert.equal(await p.locator('#faq details[open]').count(),2);
   const labels=await p.evaluate(()=>['title-field','show-theo','stop-hall','faq-open'].map(k=>{const a=document.getElementById(k).parameters;return a.label||a.lbl}));
   console.log('labels',labels);if(lang!=='en')assert(!labels.includes('Event title')&&!labels.includes('Open all answers'));
  }else{
   const notice=p.locator('.chart-notice:not([hidden])');
   for(const [k,code] of [['close','close'],['measures','open,close']]){
    const field='diagnosis-'+k, dest='diagnosis.'+k;
    await check(dest,code);
    const choose=async i=>{await p.evaluate(k=>document.getElementById(k).toggle.click(),field);await p.waitForFunction(k=>document.getElementById(k).choices.querySelectorAll('[role=option]').length===3,field);await p.evaluate(([k,i])=>document.getElementById(k).choices.querySelectorAll('[role=option]')[i].click(),[field,i]);await frame()};
    console.log('options',await data(dest+'Values'));
    await choose(2);await check(dest,'');await notice.first().waitFor();console.log('notice',await notice.first().textContent());
    await notice.locator('button').first().click();await p.locator('dialog[open]').first().waitFor();await p.keyboard.press('Escape');
    await choose(1);await check(dest,'volume');await notice.first().waitFor({state:'hidden'});
    await choose(0);await check(dest,code);
    for(const v of ['volume',null,'',null,code]){await set(dest,v);await frame();assert.equal(await data(dest),v);assert.equal(await data(dest+'Choice'),v===''?'none':v)}
    await notice.first().waitFor({state:'hidden'});
   }
  }
  assert.deepEqual(errors,[]);console.log('PASS',runtime,lang,id);
 }catch(e){console.error('FAIL',runtime,lang,id,e.message,errors);process.exitCode=1}
 finally{await p.close()}
}
}finally{await browser.close()}
