import assert from 'node:assert/strict';
import '@gramlot/gramlot'; // Register GramlotBuilderBag for the document reader.
import {readFile, copyFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {chromium} from 'playwright';
import {readGrmlt} from '@gramlot/gramlot/documents';

// Pass a gallery base URL per host, including /pages/ for the Rust preview.
const hosts = process.argv.slice(2);
assert.ok(hosts.length);
const browser = await chromium.launch({executablePath:process.env.CHROME});
async function check(base, width) {
    const page = await browser.newPage({viewport:{width,height:820},hasTouch:width < 500});
    page.setDefaultTimeout(7500);
    const open = path => page.goto(new URL(path + '?wrapper=data,gallery', base).href);
    const tab = name => page.getByRole('tab',{name,exact:true});
    const choose = name => width < 500 ? tab(name).tap() : tab(name).click();
    try {
        await open('00-html_svg/01-html_basics/02-data_bindings');
        const title = page.getByRole('heading',{name:new URL(base).pathname.endsWith('/pages/')?'Data and bindings':'From page to data',exact:true});
        await title.waitFor();
        const field = page.locator('input').first();
        await field.fill('Keep this draft');
        await choose('Description');
        assert.equal(await title.count(),1);
        await choose('Code');
        await choose('Serverless');
        const source = page.locator('pre:visible').filter({hasText:'pageRoot'});
        await source.waitFor();
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
        if (process.env.PREVIEW) await page.screenshot({animations:'disabled',path:process.env.PREVIEW+'/'+new URL(base).hostname+width+'.png'});
        if (width > 500) {
            const download = async name => {
                const pending = page.waitForEvent('download');
                await page.getByRole(name.endsWith('.grmlt') ? 'link' : 'button',{name,exact:true}).click();
                return (await pending).path();
            };
            const text = await readFile(await download('Download .grmlt'),'utf8');
            assert.equal((await source.textContent()).trim(), text.trim());
            assert.deepEqual(readGrmlt(text).source.getNodes().map(n=>n.label),['pageRoot']);
            assert.doesNotMatch(text,/Keep this draft|Inspector|_gramlot.gallery/);
            const html = await download('Download serverless example');
            await copyFile(html, html + '.html');
            const local = await browser.newPage({offline:true});
            const requests = [];
            local.on('request', r=>{if (/^https?:/.test(r.url())) requests.push(r.url());});
            try {
                await local.goto(pathToFileURL(html + '.html').href);
                await local.locator('input').first().fill('Offline test',{timeout:6000});
                await local.locator('p').filter({hasText:'Offline test'}).waitFor({timeout:4000});
                assert.deepEqual(requests,[]);
            } finally { await local.close(); }
        }
        await choose('Example');
        assert.equal(await field.inputValue(),'Keep this draft');
        await open('04-rpc/01-server_calls/02-call_on_change');
        await choose('Code');
        await tab('Python').waitFor();
        assert.equal(await tab('Serverless').count(),0);
        console.log(base,width,'passed');
    } finally { await page.close(); }
}
try {
    const results = await Promise.allSettled(hosts.flatMap(base=>[390,1200].map(width=>check(base,width))));
    for (const result of results) if (result.status === 'rejected') {
        console.error(result.reason);
        process.exitCode = 1;
    }
} finally { await browser.close(); }
