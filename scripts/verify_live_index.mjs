// Only modify the disposable preview copy. Keep both scopes open throughout.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile, writeFile, realpath, rename} from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
import {sep} from 'node:path';

const [directory, ...origins] = process.argv.slice(2);
const root = await realpath(directory);
assert.ok(root.startsWith(await realpath('build') + sep) && origins.length);
const card = root + '/gramlot_examples/pages/00-html_svg/01-html_basics/01-hello_world.json';
const guide = root + '/gramlot_examples/gallery/guide.json';
const originals = new Map();
for (const path of [card, guide]) {
    assert.equal(await realpath(path), path);
    originals.set(path, await readFile(path, 'utf8'));
}
async function replace(path, text) {
    const tmp = path + '.' + randomUUID();
    await writeFile(tmp, text, {flag:'wx'});
    await rename(tmp, path);
}
const browser = await chromium.launch({executablePath:process.env.CHROME});
const errors = [];
async function open(origin, locale) {
    const page = await browser.newPage({locale, viewport:{width:1440,height:940}});
    page.setDefaultTimeout(15000);
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(origin);
    const tree = page.frameLocator('iframe[src*="/gallery/"]').first();
    await tree.locator('#index-navigation-search').waitFor({state:'attached'});
    const frame = page.frames().find(f=>new URL(f.url()).pathname === '/gallery/');
    await frame.waitForFunction(()=>window.gramlot?.data?.getItem('index.navigation')?.getNode('html.e01'));
    await frame.evaluate(()=>gramlot.data.setItem('index.navigationSelection','html.overview'));
    await frame.waitForFunction(()=>gramlot.data.getItem('index.active') === '#gallery-html');
    const before = await frame.evaluate(()=>gramlot.data.getItem('index.navigation.html.e01?title'));
    let navigations = 0;
    page.on('framenavigated', f=> {if (f===frame || f===page.mainFrame()) navigations++;});
    return {page,frame,before,locale,count:()=>navigations};
}
try {
    const views = await Promise.all(origins.flatMap(origin=>['en-US','it-IT'].map(locale=>open(origin,locale))));
    const token = 'live' + randomUUID().replaceAll('-','').slice(0,10);
    const title = 'Variant ' + token;
    const heading = 'Lesson ' + token;
    const tag = 'tag' + token;
    const pages = JSON.parse(originals.get(guide));
    const page = pages.flatMap(s=>s.groups).flatMap(g=>g.pages).find(p=>p.variants.includes('e01'));
    page.title = heading;
    const start = performance.now();
    await replace(guide, JSON.stringify(pages));
    await replace(card, JSON.stringify({...JSON.parse(originals.get(card)), title, tags:[tag]}));
    await Promise.all(views.map(async ({frame,page}) => {
        await Promise.all([
            frame.waitForFunction(({heading,title,tag})=>{
                const item = gramlot.data.getItem('index.navigation').getNode('html.e01');
                return item.attr.title === heading && item.attr.tags.includes(tag) &&
                    JSON.parse(item.attr.variants)[0].title === title && document.body.innerText.includes(heading);
            }, {heading,title,tag}),
            page.waitForFunction(({heading,title,tag})=>gramlot.data.getItem('multiframe.searchIndex')
                .getNodes().some(n=>n.attr.tags===tag && n.getValue().includes(title) && n.getValue().includes(heading)),
                {heading,title,tag})
        ]);
    }));
    console.log('Index and search updated in', Math.round(performance.now()-start), 'ms across', views.length, 'sessions');
    for (const {page,frame,count} of views) {
        assert.equal(await frame.evaluate(()=>gramlot.data.getItem('index.navigationSelection')), 'html.overview');
        assert.equal(count(), 0);
        const search = page.locator('#gallery-search input').first();
        await search.fill(tag);
        await page.getByText(title,{exact:false}).first().waitFor();
        await search.press('Escape');
        const filter = frame.locator('#index-navigation-search');
        await filter.fill(tag);
        const row = frame.locator('[role="treeitem"][data-path="html.e01"]');
        await row.waitFor();
        assert.equal((await row.innerText()).trim(), heading);
        await row.click();
        await frame.waitForFunction(()=>gramlot.data.getItem('index.navigationSelection')==='html.e01');
        await filter.fill('');
        const lesson = frame.frameLocator('iframe[src*="01-hello_world"]').first();
        await lesson.locator('.gallery-lesson-header h2').filter({hasText:heading}).waitFor();
        assert.equal(count(), 0);
    }
    await replace(guide, originals.get(guide));
    await replace(card, originals.get(card));
    for (const {page,frame,before,count} of views) {
        await frame.waitForFunction(previous=>gramlot.data.getItem('index.navigation.html.e01?title')===previous,before);
        await page.waitForFunction(marker=>!gramlot.data.getItem('multiframe.searchIndex').getNodes()
            .some(n=>n.getValue().includes(marker)),token);
        assert.equal(count(),0);
    }
    assert.deepEqual(errors, []);
    console.log('Live index, tag search, selection and restore passed');
} finally {
    try {
        for (const [path, original] of originals) await replace(path,original);
    } finally { await browser.close(); }
}
