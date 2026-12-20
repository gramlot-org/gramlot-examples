import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {chromium} from 'playwright';
import {prepareBlock} from '../src/gramlot_examples/gallery/prepare-block.js';
import {mountBlock} from '../src/gramlot_examples/gallery/mount-block.js';

const block = await prepareBlock('00-html_svg/01-html_basics/02-data_bindings');
assert.match(block.grmlt, /"\^\.message"/);
assert.match(block.grmlt, /"\^\.opacity"/);
assert.doesNotMatch(block.grmlt, /"\^(message|opacity)"/);
await assert.rejects(prepareBlock('04-rpc/01-server_calls/02-call_on_change'), /Unsupported/);
assert.throws(() => mountBlock(null, {...block,dependencies:{...block.dependencies,endpoints:['quote']}}, 'test'),
    /Unsupported block dependencies/);
const browser = await chromium.launch({executablePath:process.env.CHROME});
try {
    const page = await browser.newPage({offline:true});
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('request', r => { if (/^https?:/.test(r.url())) errors.push(r.url()); });
    await page.goto(pathToFileURL(process.argv[2]).href);
    const fields = page.locator('input:not([type=range])');
    const sliders = page.locator('input[type=range]');
    const labels = page.locator('p');
    try {
        await fields.nth(1).waitFor();
        assert.equal(await fields.count(),2);
        assert.equal(page.frames().length,1);
        await fields.first().fill('Left');
        await labels.first().filter({hasText:'Left'}).waitFor();
        assert.equal(await fields.last().inputValue(),'Hello, Gramlot!');
        await fields.last().fill('Right');
        await labels.last().filter({hasText:'Right'}).waitFor();
        await sliders.first().press('Home');
        await page.waitForFunction(()=>getComputedStyle(document.querySelector('p')).opacity==='0.2');
        assert.deepEqual(await labels.evaluateAll(ps=>ps.map(p=>[p.textContent,p.title,getComputedStyle(p).opacity])),
            [['Left','Left','0.2'],['Right','Right','1']]);
    } finally { assert.deepEqual(errors,[]); }
    console.log('Two independent instances offline, endpoint excluded');
} finally { await browser.close(); }
