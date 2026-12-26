// Test the exact consumer in a browser. Only the isolated fixture can change files.
import assert from 'node:assert/strict';
import {chromium, request} from 'playwright';
import {readFile, writeFile, rename, mkdir, unlink} from 'node:fs/promises';
import {join} from 'node:path';

const [mode, folder, ...origins] = process.argv.slice(2);
const mock = mode === '--mock';
const preview = mode === '--preview';
assert.ok(mock || preview || mode === '--read-only');
assert.ok(origins.length && (mode === '--read-only' || origins.length === 2));
const file = '/gallery-live/e01.json';
const baseline = JSON.parse(await readFile(join(folder, 'e01.json')));
const browser = await chromium.launch({executablePath:process.env.CHROME});
const errors = [];
const payload = new Map();
const views = [];

async function project(origin, data) {
    assert.ok(mock || preview);
    const raw = typeof data === 'string' ? data : JSON.stringify(data);
    payload.set(origin,raw);
    if (!preview) return;
    const directory = join(folder, 'replica' + origins.indexOf(origin));
    await mkdir(directory,{recursive:true});
    const path = join(directory,'e01.json');
    if (!raw) return unlink(path).catch(e=>{if(e.code!=='ENOENT') throw e;});
    await writeFile(path + '.next',raw);
    await rename(path + '.next',path);
}

async function guard(origin) {
    const api = await request.newContext({baseURL:origin});
    try {
        const response = await api.get(file, {headers:{'If-Modified-Since':'Sun, 01 Jan 2040 00:00:00 GMT'}});
        assert.equal(response.status(),200);
        assert.match(response.headers()['cache-control'] ?? '',/no-store/);
        assert.match(response.headers()['content-type'],/application\/json/);
        assert.deepEqual(await response.json(),baseline);
        for (const path of ['/gallery-live/e03.json','/gallery-live/history.json','/gallery-live/e01.json.next']) {
            assert.ok([403,404].includes((await api.get(path)).status()),path);
        }
        if (preview) {
            for (const method of ['POST','PUT','DELETE']) {
                assert.ok([403,405].includes((await api.fetch(file,{method})).status()),method);
            }
        }
    } finally { await api.dispose(); }
}

async function open(origin, locale, old) {
    const page = old?.page ?? await browser.newPage({locale, viewport:{width:1440,height:940}});
    page.setDefaultTimeout(20000);
    page.on('pageerror', error=>errors.push(error.message));
    if (mock && !old) await page.route('**/gallery-live/e01.json',route=>{
        const body = payload.get(origin);
        return route.fulfill({status:body ? 200 : 404,contentType:'application/json',body:body || ''});
    });
    let reads = 0;
    page.on('request',req=>{ if(req.url()===origin+file) reads++; });
    if (old) await page.reload();
    else await page.goto(origin);
    await page.frameLocator('iframe[src*="/gallery/"]').first().locator('#index-navigation-search').waitFor({state:'attached'});
    const frame = page.frames().find(f=>new URL(f.url()).pathname === '/gallery/');
    await frame.waitForFunction(()=>window.gramlot?.data?.getItem('index.navigation')?.getNode('html.e01'));
    await frame.evaluate(()=>gramlot.data.setItem('index.navigationSelection','html.e01'));
    const selector = 'iframe[src*="01-hello_world"]';
    await frame.frameLocator(selector).first().locator('.gallery-lesson-header').waitFor();
    const lesson = page.frames().find(f=>f.url().includes('01-hello_world'));
    await lesson.waitForFunction(()=>window.gramlot?.data?.getItem('_gramlot.gallery.approvedOnly')===true);
    const description=lesson.getByRole('tab',{name:/^(Description|Descrizione)$/});
    await description.click();
    await lesson.waitForFunction(()=>gramlot.data.getItem('_gramlot.gallery.panel')==='explanation');
    let navigations = 0;
    page.on('framenavigated', f=>{if([page.mainFrame(),frame,lesson].includes(f)) navigations++;});
    return {origin,page,frame,lesson,lang:locale.slice(0,2),count:()=>navigations,reads:()=>reads};
}

async function verify(view, row) {
    const {page,frame,lesson,lang,count} = view;
    const title = row.index.labels.title[lang] ?? row.index.title;
    const heading = row.index.labels.heading[lang] ?? row.index.heading;
    const tag = row.index.tags[0];
    const expected = (row.texts[lang] ?? row.texts.en).includes('Editorial probe') ? 'Editorial probe' :
        lang==='it' ? 'Il browser visualizza' : 'The browser renders';
    await Promise.all([
        lesson.waitForFunction(({revision,heading,expected})=>
            gramlot.data.getItem('_gramlot.gallery.liveRevision')===revision &&
            document.body.innerText.includes(expected) &&
            document.querySelector('.gallery-lesson-header h2')?.innerText===heading,
            {revision:row.revision,heading,expected}),
        frame.waitForFunction(({title,heading,tag})=>{
            const item = gramlot.data.getItem('index.navigation').getNode('html.e01');
            return item.attr.title===heading && JSON.parse(item.attr.variants)[0].title===title &&
                item.attr.tags.includes(tag);
        },{title,heading,tag}),
        page.waitForFunction(({heading,title,tag})=>gramlot.data.getItem('multiframe.searchIndex')
            .getNodes().some(n=>n.attr.tags?.includes(tag) && n.getValue().includes(title) && n.getValue().includes(heading)),
            {heading,title,tag})
    ]).catch(async error=>{
        console.error(lang,await lesson.evaluate(()=>['liveRevision','heading','panel'].map(name=>
            gramlot.data.getItem('_gramlot.gallery.'+name)).concat(document.body.innerText.slice(0,350))));
        throw error;
    });
    assert.equal(await frame.evaluate(()=>gramlot.data.getItem('index.navigationSelection')),'html.e01');
    assert.equal(await lesson.evaluate(()=>gramlot.data.getItem('_gramlot.gallery.panel')),'explanation');
    assert.equal(await lesson.evaluate(()=>Boolean(gramlot.data.getItem('_gramlot.gallery.revision'))),false);
    assert.equal(count(),0);
    assert.equal(view.reads(),1);
}

try {
    if (mock || preview) for (const origin of origins) await project(origin,null);
    for (const [i,origin] of origins.entries()) {
        views.push(await open(origin,i%2 ? 'it-IT':'en-US'));
    }
    const check = (row, group=views)=>Promise.all(group.map(view=>verify(view,row)));
    if (preview || mock) {
        for (const {lesson} of views) {
            assert.ok(await lesson.locator('.gallery-lesson-header h2').innerText());
            assert.equal(await lesson.evaluate(()=>gramlot.data.getItem('_gramlot.gallery.liveRevision') ?? null),null);
        }
        for (const origin of origins) await project(origin,baseline);
        for (const [i,v] of views.entries()) views[i]=await open(v.origin,v.lang,v);
    }
    if (!mock) for (const origin of origins) await guard(origin);
    await check(baseline);
    console.log('Baseline and read-only checks passed',origins);
    if (mock || preview) {
        const next = structuredClone(baseline);
        next.revision++;
        next.texts.en = 'Editorial probe\n\n' + next.texts.en;
        Object.assign(next.index,{title:'Editorial variant',heading:'Editorial heading',tags:['editorialcheck']});
        next.index.labels.title = next.index.labels.heading = {};
        const rollback = {...baseline,revision:next.revision+1};
        for (const origin of origins) await project(origin,next);
        const b=await open(origins[0],'en-US');
        await verify(b,next);
        await views[0].page.bringToFront();
        await views[0].page.waitForTimeout(1250);
        await check(baseline);
        for (const [i,v] of views.entries()) views[i]=await open(v.origin,v.lang,v);
        await check(next);
        const search = views[0].page.locator('#gallery-search input').first();
        await search.fill('editorialcheck');
        await views[0].page.getByText('Editorial variant',{exact:false}).first().waitFor();
        await search.press('Escape');
        for (const bad of ['{', {...rollback,status:'draft'}, {...rollback,code:{python:'invalid'}},
                           {...rollback,index:{}}]) {
            await project(origins[0],bad);
            const invalid=await open(origins[0],'en-US');
            assert.equal(await invalid.lesson.evaluate(()=>gramlot.data.getItem('_gramlot.gallery.liveRevision')??null),null);
            assert.equal(invalid.reads(),1);
            await invalid.page.close();
        }
        for (const origin of origins) await project(origin,rollback);
        const c=await open(origins[0],'en-US');
        await verify(c,rollback);
        await check(next);
        for (const [i,v] of views.entries()) views[i]=await open(v.origin,v.lang,v);
        await check(rollback);
        console.log('Pinned e01, invalid input, explicit reload and rollback passed');
    }
    assert.deepEqual(errors,[]);
} finally { await browser.close(); }
