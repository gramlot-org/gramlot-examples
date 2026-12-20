import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium} from 'playwright';
import '@gramlot/gramlot';
import {readGrmlt} from '@gramlot/gramlot/documents';
import {baseOf, directory, reviewed} from '../src/gramlot_examples/gallery/serverless.js';

const folder = resolve(process.argv[2] || directory);
const files = Object.entries(reviewed).map(([path,digest])=>{
    const {key} = JSON.parse(readFileSync(baseOf(path)+'.json'));
    return key+'-'+digest.slice(0,12)+'.block.json';
});
assert.ok(files.length);
const browser = await chromium.launch({executablePath:process.env.CHROME});
async function check(file) {
    const stem = join(folder,file.slice(0,-11));
    const page = await browser.newPage({offline:true});
    const errors = [];
    page.setDefaultTimeout(12000);
    page.on('pageerror', e=>errors.push(e.message));
    page.on('console', m=>{
        // The HTML lesson deliberately embeds a script to demonstrate sandbox isolation.
        if (file.startsWith('html_editor-') && m.text().startsWith("Blocked script execution in 'about:srcdoc'")) return;
        if(m.type()==='error') errors.push(m.text());
    });
    page.on('request', r=>{if (/^https?:/.test(r.url())) errors.push(r.url())});
    try {
        const {key,grmlt} = JSON.parse(readFileSync(join(folder,file)));
        assert.equal(grmlt,readFileSync(stem+'.grmlt','utf8'));
        assert.ok(readGrmlt(grmlt).source.getNode('pageRoot'));
        await page.goto(pathToFileURL(stem+'.html').href);
        await page.locator('#gramlot-root > *').first().waitFor({state:'attached'});
        await page.waitForFunction(()=>document.querySelector('#gramlot-root').getBoundingClientRect().height>0);
        await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
        if (key==='fundamentals-bindings') {
            await page.locator('input').first().fill('Offline test');
            await page.locator('p').filter({hasText:'Offline test'}).waitFor();
        }
        if (key==='w01') {
            assert.equal(await page.locator('#customer-html').inputValue(),'Ada');
            await page.locator('#clear-html').click();
            assert.equal(await page.locator('#customer-html').inputValue(),'');
        }
        if (errors.length) throw Error(errors[0]);
        console.log('PASS',key);
    } catch (e) {
        console.log('FAIL',file,(errors[0]||e.message).slice(0,240).replaceAll('\n',' '));
        process.exitCode = 1;
    } finally { await page.close(); }
}
try {
    for (let i=0;i<files.length;i+=2) await Promise.all(files.slice(i,i+2).map(check));
} finally { await browser.close(); }
