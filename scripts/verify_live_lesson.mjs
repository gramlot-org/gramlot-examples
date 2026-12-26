// Run only against a disposable copy of src with the e01 watcher enabled.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {readFile, writeFile, rename, realpath} from 'node:fs/promises';
import {resolve, sep} from 'node:path';
import {randomUUID} from 'node:crypto';

const [directory, ...origins] = process.argv.slice(2);
assert.ok(directory && origins.length, 'Pass the disposable src directory and the gallery origins');
const root = await realpath(directory);
assert.ok(root.startsWith(await realpath('build') + sep), 'Use a disposable copy under build/');
const stem = root + '/gramlot_examples/pages/00-html_svg/01-html_basics/01-hello_world';
const route = '/gallery/00-html_svg/01-html_basics/01-hello_world?wrapper=data,gallery';
const browser = await chromium.launch({executablePath:process.env.CHROME});
const samples = [];
const errors = [];
const originals = new Map();
async function replace(ext, transform) {
    const file = stem + ext;
    assert.equal(await realpath(file), resolve(file));
    if (!originals.has(file)) originals.set(file, await readFile(file, 'utf8'));
    const next = transform(originals.get(file));
    const temp = file + '.' + randomUUID();
    await writeFile(temp, next, {flag:'wx'});
    await rename(temp, file);
}

async function open(origin, locale) {
    const page = await browser.newPage({locale});
    page.setDefaultTimeout(10000);
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(new URL(route, origin).href);
    await page.waitForFunction(() => window.gramlot?.data?.getItem('_gramlot.gallery.liveRevision'));
    const host = await page.evaluate(() => {
        gramlot.data.setItem('_gramlot.gallery.panel', 'explanation');
        return gramlot.data.getItem('_gramlot.gallery.liveHost');
    });
    await page.getByText(locale === 'it-IT' ? 'Il browser visualizza' : 'The browser renders').first().waitFor();
    let navigations = 0;
    page.on('framenavigated', frame => { if (frame === page.mainFrame()) navigations++; });
    return {page, host, locale, count:() => navigations};
}

try {
    const views = await Promise.all(origins.flatMap(origin => ['en-US','it-IT'].map(lang => open(origin,lang))));
    const english = views.filter(view => view.locale === 'en-US');
    const italian = views.filter(view => view.locale === 'it-IT');
    const runs = Number(process.env.LIVE_RUNS || 30);
    assert.ok(Number.isInteger(runs) && runs > 0);
    for (let i = 0; i < runs; i++) {
        const marker = 'Live-' + randomUUID();
        const start = performance.now();
        await replace('.md', text => text.replace('The browser renders', marker + ' The browser renders'));
        await Promise.all(english.map(({page}) => page.waitForFunction(
            value => document.body.innerText.includes(value), marker)));
        samples.push(performance.now() - start);
        const revision = await english[0].page.evaluate(() => gramlot.data.getItem('_gramlot.gallery.liveRevision'));
        await Promise.all(italian.map(async ({page}) => {
            await page.waitForFunction(r => gramlot.data.getItem('_gramlot.gallery.liveRevision') === r, revision);
            await page.getByText('Il browser visualizza').first().waitFor();
            assert.equal(await page.getByText(marker).count(), 0);
        }));
    }
    const summary = 'Summary-' + randomUUID();
    await replace('.json', text => JSON.stringify({...JSON.parse(text),description:summary}));
    await Promise.all(english.map(({page}) => page.getByText(summary,{exact:true}).waitFor()));
    for (const view of views) assert.equal(view.count(), 0, 'Editorial edits must preserve the frame');
    samples.sort((a,b) => a-b);
    const p95 = samples[Math.ceil(runs * .95)-1];
    console.log({runs, sessions:views.length, median:samples[Math.floor(runs/2)], p95, max:samples.at(-1)});
    for (const [host, ext] of [['python','.py'],['javascript','.js']]) {
        const targets = views.filter(view => view.host === host);
        if (!targets.length) continue;
        const marker = 'Example-' + randomUUID();
        const start = performance.now();
        await replace(ext, text => text.replace('Hello, Gramlot!', marker));
        await Promise.all(targets.map(({page}) => page.waitForFunction(
            value => document.body.innerText.includes(value), marker)));
        console.log(host, 'example ms', performance.now()-start);
        for (const view of targets) assert.equal(view.count(), 1);
    }
    for (const view of views) assert.equal(view.count(), view.host === 'rust' ? 0 : 1);
    assert.deepEqual(errors, []);
    assert.ok(p95 < 1000, 'Save-to-visible p95 must stay below one second');
} finally {
    try {
        for (const [file, text] of originals) await replace(file.slice(stem.length), () => text);
    } finally {
        await browser.close();
    }
}
