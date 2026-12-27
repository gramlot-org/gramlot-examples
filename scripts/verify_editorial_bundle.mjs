// Only the isolated runner fixture can switch a real manifest.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile, writeFile, rename} from 'node:fs/promises';
import {join} from 'node:path';
import {chromium, request} from 'playwright';
import {runInNewContext} from 'node:vm';
import {guide, lessons} from '../src/gramlot_examples/gallery/guide.js';

const [mode, folder, ...origins] = process.argv.slice(2);
const preview = mode === '--preview';
const mock = mode === '--mock';
assert.ok(preview || mock || mode === '--read-only');
assert.ok(origins.length);
if (preview) {
    assert.equal(process.env.RUNNER_ENVIRONMENT,'github-hosted');
    assert.ok(origins.every(origin=>/^http:\/\/127\.0\.0\.1:\d+$/.test(origin)));
}
const root='/gallery-live/';
const hash = data=>createHash('sha256').update(data).digest('hex');
const name = digest=>'objects/'+digest+'.json';
const changes = new Map();
const raw = async path=>changes.get(path) ?? readFile(join(folder,path));
const read = async path=>JSON.parse(await raw(path));
const baseline = await read('manifest.json');
assert.equal(hash(await raw(name(baseline.index))),baseline.index);
assert.equal(baseline.schema,3);
assert.ok((await raw(name(baseline.index))).length <= 800 * 1024);
const entries = await read(name(baseline.index));
const config = JSON.parse(await readFile(new URL('../src/gramlot_examples/resources/localization/config.json',import.meta.url)));
const languages = [config.sourceLanguage, ...config.languages];
assert.deepEqual(Object.keys(entries).sort(),[...lessons.keys()].sort());
let validate;
runInNewContext(await readFile(new URL('../src/gramlot_examples/gallery/editorial.js',import.meta.url),'utf8'),
    {gramlot:{addProxy:(_,proxy)=>{validate=proxy.approvedLesson;}}});
for(const [id,{body,index}] of Object.entries(entries)){
    const bytes=await raw(name(body));
    assert.equal(hash(bytes),body);
    assert.equal(index.path,lessons.get(id).path);
    const lesson=JSON.parse(bytes);
    for(const lang of languages) assert.ok(lesson.texts[lang]?.trim(),id+' text '+lang);
    for(const lang of config.languages) {
        assert.ok(lesson.summaries[lang]?.trim(),id+' summary '+lang);
        assert.ok(index.labels.title[lang]?.trim(),id+' title '+lang);
    }
    assert.deepEqual(Object.keys(lesson).sort(),['key','summaries','summary','texts']);
    assert.ok(validate({...lesson,index,schema:2,status:'approved',revision:baseline.revision},id),id);
}
for(const section of guide) for(const group of section.groups) for(const page of group.pages){
    for(const id of page.variants){
        assert.equal(entries[id].index.mount,section.mount);
        assert.equal(entries[id].index.groupKey,group.key);
        assert.deepEqual(entries[id].index.variants,page.variants);
    }
}
const key = 'e03';
const selection = 'html.'+key;
const lessonPath = entries[key].index.path;
const errors = [];

async function project(path,value) {
    assert.ok(mock || preview);
    const bytes=Buffer.from(JSON.stringify(value)+'\n');
    path ??= name(hash(bytes));
    if (mock) changes.set(path,bytes);
    else {
        const target = join(folder,path);
        await writeFile(target+'.next',bytes);
        await rename(target+'.next',target);
    }
    return hash(bytes);
}

async function guard(origin) {
    const api=await request.newContext({baseURL:origin});
    try {
        const res=await api.get(root+'manifest.json',{headers:{'If-Modified-Since':'Sun, 01 Jan 2040 00:00:00 GMT'}});
        assert.equal(res.status(),200);
        assert.match(res.headers()['cache-control'],/no-store/);
        assert.deepEqual(await res.json(),baseline);
        for (const sha of [baseline.index,entries[key].body]) {
            const object=await api.get(root+name(sha));
            assert.equal(object.status(),200);
            assert.match(object.headers()['content-type'],/application\/json/);
            assert.match(object.headers()['cache-control'],/immutable/);
            assert.equal(hash(await object.body()),sha);
        }
        for(const path of ['manifest.json.next','SHA256SUMS','objects/bad.json',name('0'.repeat(64))]){
            const bad=await api.get(root+path);
            assert.equal(bad.status(),404);
            assert.doesNotMatch(bad.headers()['cache-control']??'',/immutable/);
        }
        if(preview) for(const path of ['manifest.json',name(baseline.index)]) {
            for(const method of ['POST','PUT','DELETE'])
                assert.ok([403,405].includes((await api.fetch(root+path,{method})).status()));
        }
    } finally {await api.dispose();}
}

const browser=await chromium.launch();
async function open(origin,locale,previous) {
    const page=previous?.page ?? await browser.newPage({locale,viewport:{width:1440,height:940}});
    page.setDefaultTimeout(20000);
    page.on('pageerror',error=>errors.push(error.message));
    const requests=[];
    page.on('request',req=>{
        if(req.url().startsWith(origin+root)) requests.push(req.url().slice(origin.length+root.length));
    });
    if(mock && !previous) await page.route('**/gallery-live/**',async route=>{
        const path=new URL(route.request().url()).pathname.slice(root.length);
        if (!/^(manifest|objects\/[a-f0-9]{64})\.json$/.test(path)) return route.abort();
        const body=await raw(path).catch(()=>null);
        await route.fulfill({status:body?200:404,contentType:'application/json',body:body||''});
    });
    if(previous) {
        previous.detach();
        await page.reload();
    } else await page.goto(origin);
    await page.frameLocator('iframe[src*="/gallery/"]').first().locator('#index-navigation-search').waitFor({state:'attached'});
    const frame=page.frames().find(f=>new URL(f.url()).pathname==='/gallery/');
    await frame.waitForFunction(path=>window.gramlot?.data?.getItem('index.navigation')?.getNode(path),selection);
    await frame.evaluate(path=>gramlot.data.setItem('index.navigationSelection',path),selection);
    await frame.frameLocator('iframe[src*="'+lessonPath+'"]').first().locator('.gallery-lesson-header').waitFor();
    const lesson=page.frames().find(f=>f.url().includes(lessonPath));
    await lesson.waitForFunction(()=>window.gramlot?.data?.getItem('_gramlot.gallery.editorialBundle')===true);
    await lesson.getByRole('tab',{name:/^(Description|Descrizione)$/}).click();
    const navigation=f=>{if([page.mainFrame(),frame,lesson].includes(f)) errors.push('navigation');};
    page.on('framenavigated',navigation);
    const check=async (revision,row)=>{
        const lang=locale.slice(0,2);
        const {index}=row;
        const texts=(await read(name(row.body))).texts;
        const expected={revision,selection,text:texts[lang]??texts.en,heading:index.labels.heading[lang]??index.heading,
            title:index.labels.title[lang]??index.title,tag:index.tags[0]};
        await Promise.all([
            lesson.waitForFunction(({revision,text,heading})=>
                gramlot.data.getItem('_gramlot.gallery.liveRevision')===revision &&
                gramlot.data.getItem('_gramlot.gallery.explanation')===text &&
                document.querySelector('.gallery-lesson-header h2')?.innerText===heading,expected),
            frame.waitForFunction(({selection,heading,title,tag})=>{
                const item=gramlot.data.getItem('index.navigation').getNode(selection);
                return item.attr.title===heading && JSON.parse(item.attr.variants)[0].title===title &&
                    item.attr.tags.includes(tag);
            },expected),
            page.waitForFunction(({title,heading,tag})=>gramlot.data.getItem('multiframe.searchIndex')
                .getNodes().some(n=>n.attr.tags?.includes(tag)&&n.getValue().includes(title)&&n.attr.description===heading),expected)
        ]);
        assert.equal(await frame.evaluate(()=>gramlot.data.getItem('index.navigationSelection')),selection);
        assert.equal(await lesson.evaluate(()=>gramlot.data.getItem('_gramlot.gallery.panel')),'explanation');
        assert.equal(requests.filter(path=>path==='manifest.json').length,1);
        assert.equal(requests.filter(path=>path===name(row.body)).length,1);
        assert.ok(requests.every(path=>path==='manifest.json'||path.startsWith('objects/')));
        if(index.tags.includes('bundletest')){
            await lesson.getByText(expected.text,{exact:true}).first().waitFor();
            const search=page.locator('#gallery-search input').first();
            await search.fill('bundletest');
            await page.getByRole('option').filter({hasText:expected.title}).first().waitFor();
            await search.press('Escape');
            await search.fill('');
        }
    };
    const later=async (revision,body)=>{
        await frame.evaluate(()=>gramlot.data.setItem('index.navigationSelection','html.e01'));
        const path=entries.e01.index.path;
        const late=frame.frameLocator('iframe[src*="'+path+'"]').first();
        await late.locator('.gallery-lesson-header').waitFor();
        const opened=page.frames().find(f=>f.url().includes(path));
        const {texts}=await read(name(body));
        await opened.waitForFunction(({revision,text})=>
            window.gramlot?.data?.getItem('_gramlot.gallery.liveRevision')===revision &&
            gramlot.data.getItem('_gramlot.gallery.explanation')===text,
            {revision,text:texts[locale.slice(0,2)]??texts.en});
        assert.equal(requests.filter(path=>path==='manifest.json').length,1);
    };
    return {page,check,requests,later,detach:()=>page.off('framenavigated',navigation)};
}

async function scenario(origin,locale) {
    if(!mock) await guard(origin);
    const n=baseline.revision;
    const original=entries[key];
    let a=await open(origin,locale);
    await a.check(n,original);
    if (!mock && !preview) return;
    const next=structuredClone(entries);
    const row=next[key];
    const body=await read(name(row.body));
    body.texts.en='Editorial probe';
    body.texts.it='Prova editoriale';
    row.body=await project(null,body);
    Object.assign(row.index,{heading:'New heading',title:'New variant',tags:['bundletest']});
    row.index.labels.heading={it:'Nuovo titolo'};
    row.index.labels.title={it:'Nuova variante'};
    const second=await read(name(entries.e01.body));
    second.texts.en='Second lesson probe';
    second.texts.it='Prova seconda lezione';
    next.e01.body=await project(null,second);
    const index=await project(null,next);
    const unchanged=async (view,revision,expected)=>{
        const before=view.requests.length;
        await view.page.bringToFront();
        await view.page.waitForTimeout(1250);
        await view.check(revision,expected);
        assert.equal(view.requests.length,before,'Unexpected background request');
    };
    await project('manifest.json',{...baseline,revision:n+1,index});
    const b=await open(origin,locale);
    await b.check(n+1,row);
    await unchanged(a,n,original);
    await a.later(n,entries.e01.body);
    a=await open(origin,locale,a);
    await a.check(n+1,row);
    await project('manifest.json',{...baseline,revision:n+2});
    const c=await open(origin,locale);
    await c.check(n+2,original);
    await unchanged(b,n+1,row);
    await b.later(n+1,next.e01.body);
    await unchanged(a,n+1,row);
    a=await open(origin,locale,a);
    await a.check(n+2,original);
    await a.later(n+2,entries.e01.body);
    for(const view of [a,b,c]) await view.page.close();
    console.log('Pinned e03, focus, new tab, explicit reload and rollback passed',origin,locale);
    await project('manifest.json',baseline);
}

try {
    for(const [i,origin] of origins.entries()) await scenario(origin,i%2?'it-IT':'en-US');
    assert.deepEqual(errors,[]);
    console.log('Approved bundle',Object.keys(entries).length,'lessons');
} finally {await browser.close();}
