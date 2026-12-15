import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const origins=process.argv.slice(2);assert.equal(origins.length,3,'Pass Python, JavaScript and Rust origins');
const browser=await chromium.launch({executablePath:process.env.CHROME_EXECUTABLE??'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
const baseline=new Map();
try {
 for(const [host,origin] of origins.entries()){
  const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const name of ['attributes','values','sales','time_snapshots','australian_timeline','australian_geography']){
   errors.length=0;await page.goto(origin+'/chart_gallery/'+(host===2?'pages/':'')+'85-chart-reports/'+name);
   const path=['attributes','values','sales'].includes(name)?'report':'sales';
   await page.waitForFunction(path=>window.gramlot?.data?.getItem(path+'.rows')?.length>0,path,{timeout:45000});
   assert.deepEqual(errors,[],origin+' '+name);
   const first=await page.evaluate(path=>{const rows=gramlot.data.getItem(path+'.rows');const n=rows.getNodes()[0];return {count:rows.length,date:n.attr.period instanceof Date,error:gramlot.data.getItem('error')||''};},path);
   assert.equal(first.error,'');assert.equal(first.count,{attributes:2,values:2,sales:8,time_snapshots:48,australian_timeline:384,australian_geography:8}[name]);
   if(['time_snapshots','australian_timeline'].includes(name))assert.equal(first.date,true);
   if(['attributes','values','sales'].includes(name)){
    const reload=async year=>{await page.evaluate(y=>{gramlot.data.setItem('year',y);gramlot.data.setItem('reload',(gramlot.data.getItem('reload')||0)+1);},year);await page.waitForFunction(()=>gramlot.data.getItem('loading')===false);};
    await reload('2030');await page.waitForFunction(()=>gramlot.data.getItem('report.count')===0);
    await reload('2025');await page.waitForFunction(()=>gramlot.data.getItem('report.count')>0);
    const retained=await page.evaluate(()=>gramlot.data.getItem('report.rows').toTytx());
    await reload('2022');await page.waitForFunction(()=>Boolean(gramlot.data.getItem('error')));
    assert.equal(await page.evaluate(()=>gramlot.data.getItem('report.rows').toTytx()),retained,'failed load retains rows');
    if(name!=='sales'){await reload('2023');await page.waitForFunction(()=>gramlot.data.getItem('report.period')==='2023 vs 2022');assert.equal(await page.evaluate(()=>{const n=gramlot.data.getItem('report.rows').getNodes()[0];return n.attr.units??n.value?.getItem('units');}),25);}
   }
   if(name==='australian_geography'){
    await page.evaluate(()=>gramlot.data.setItem('state','NSW'));
    await page.waitForFunction(()=>gramlot.data.getItem('sales.state')==='NSW'&&gramlot.data.getItem('loading')===false,{},{timeout:45000});
    const detail=await page.evaluate(()=>Object.fromEntries(['count','unmatched','unmatched_customers','total'].map(k=>[k,gramlot.data.getItem('sales.'+k)])));
    if(host===0)baseline.set(name,detail);else{const expected=baseline.get(name);assert.equal(detail.count,expected.count);assert.equal(detail.unmatched,expected.unmatched);assert.equal(detail.unmatched_customers,expected.unmatched_customers);assert.ok(Math.abs(Number(detail.total)-Number(expected.total))<0.01);}
   }
   console.log(origin,name,'passed');
   await page.evaluate(()=>gramlot.dispose());
  }
  await page.close();
 }
}finally{await browser.close()}
