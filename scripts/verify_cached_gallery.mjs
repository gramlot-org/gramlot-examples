import {chromium} from 'playwright';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const origin=(process.argv[2]||'18094').startsWith('http')?process.argv[2]:`http://127.0.0.1:${process.argv[2]||18094}`;
const sql="SELECT id FROM _asql_._asql_cached_fetch";
const owners=()=>new Set((process.env.GALLERY_KUBECONFIG
    ? execFileSync('kubectl',['--kubeconfig',process.env.GALLERY_KUBECONFIG,'-n','databases','exec',process.env.GALLERY_PG_POD||'gp-kube-pg-3','-c','postgres','--','psql','-d','test_invoice_pg_xl','-Atc',sql],{encoding:'utf8'})
    : execFileSync('docker',['exec','gramlot-04-postgres','psql','-U','postgres','-d','test_invoice_pg_xl','-Atc',sql],{encoding:'utf8'})).trim().split('\n').filter(Boolean));
const before=owners();
const b=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try {const p=await b.newPage();p.on('pageerror',e=>console.log('ERROR',e.message));
await p.goto(`${origin}/asqueel_gallery/pages/84-cached-selection/01-invoice_rows`);
await p.waitForFunction(()=>window.gramlot?.data?.getItem('trial.selection.mode')||window.gramlot?.data?.getItem('trial.inbox.error'),{},{timeout:45000});
const state=()=>p.evaluate(()=>({mode:gramlot.data.getItem('trial.selection.mode'),total:gramlot.data.getItem('trial.selection.window.total'),rows:gramlot.data.getItem('trial.selection.rows')?.length,status:gramlot.data.getItem('trial.status'),error:gramlot.data.getItem('trial.inbox.error')}));
console.log('initial',await state());assert.equal((await state()).mode,'cachedFetch');
await p.evaluate(()=>gramlot.data.setItem('trial.limit','100'));await p.waitForFunction(()=>gramlot.data.getItem('trial.selection.mode')==='resident');console.log('resident',await state());
await p.evaluate(()=>gramlot.data.setItem('trial.limit','1000'));await p.waitForFunction(()=>gramlot.data.getItem('trial.selection.mode')==='cachedFetch');
await p.evaluate(()=>gramlot.data.setItem('trial.seed','zz_no_matching_invoice_zz'));await p.waitForFunction(()=>gramlot.data.getItem('trial.selection.window.total')===0);console.log('empty',await state());
await p.evaluate(()=>gramlot.data.setItem('trial.seed',''));await p.waitForFunction(()=>gramlot.data.getItem('trial.selection.window.total')===1000);
await p.evaluate(()=>gramlot.data.setItem('trial.sort','customer_name:d'));await p.waitForFunction(()=>gramlot.data.getItem('trial.selection.window.sortedBy')==='customer_name:d');console.log('sorted',await state());
await p.locator('.body-viewport').evaluate(el=>{el.scrollTop=15000;el.dispatchEvent(new Event('scroll'));});
await p.waitForFunction(()=>gramlot.data.getItem('trial.selection.window.start')>200);console.log('scrolled window',await state());
const created=[...owners()].filter(o=>!before.has(o));assert.equal(created.length,1);
await p.screenshot({path:`/tmp/cache-${process.argv[2]||18094}.png`});
await p.evaluate(()=>gramlot.dispose());
for(let i=0;i<20 && created.some(o=>owners().has(o));i++)await p.waitForTimeout(250);
assert.ok(created.every(o=>!owners().has(o)),'page close removes its cache');console.log('page cleanup passed');
} finally {await b.close()}
