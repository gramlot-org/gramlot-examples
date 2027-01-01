// Isolated editorial objects for one lesson. No writes to the live feed.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';

import {galleryLocalizer} from '../src/gramlot_examples/gallery/localized.js';

const path = 'gallery/00-html_svg/01-html_basics/01-hello_world';
const objects = new Map();
function object(data) {
    const body = JSON.stringify(data);
    const digest = createHash('sha256').update(body).digest('hex');
    objects.set('objects/' + digest + '.json', body);
    return digest;
}
function edition(revision, lang, labels) {
    const localized = field => ({[lang]:labels[field]+revision});
    const key = 'e01';
    const body = object({key, summary:'Summary', summaries:localized('summary'),
        texts:{en:'Lesson', ...localized('lesson')}});
    const index = {mount:'gallery', path, groupKey:'html', tags:['probe'+revision], variants:[key],
        title:'English variant', heading:'English heading', section:'Section', group:'Group',
        overview:'Section overview', intro:'Group overview', hint:'', labels:{
            title:localized('title'), heading:localized('heading'),
            group:localized('group'), section:localized('section'), overview:{}, intro:{}, hint:{}}};
    return JSON.stringify({schema:3,status:'approved',revision,source:'a'.repeat(40),
        index:object({e01:{body,index}})});
}

const browser = await chromium.launch({executablePath:process.env.CHROME});
try {
    for (const origin of process.argv.slice(2)) for (const lang of ['en','it','zh','es','ar','de','fr','pl','pt']) {
        const lookup = galleryLocalizer(lang);
        const tr = key => lang === 'en' ? key : lookup(key+'::[en]');
        const labels = {title:tr('Hello, Gramlot!'), heading:tr('A first page with text and lists'),
            section:tr('Base'), group:tr('HTML and SVG'), summary:tr('Overview'), lesson:tr('Description')};
        assert.ok(Object.values(labels).every(Boolean),lang);
        const errors = [];
        let manifest = edition(1,lang,labels);
        async function open() {
            const page = await browser.newPage({locale:'en-US',viewport:{width:1440,height:940}});
            page.setDefaultTimeout(12000);
            page.on('pageerror', e => errors.push(e.message));
            const calls = [];
            await page.route('**/gallery-live/**', async route => {
                const resource = new URL(route.request().url()).pathname.slice('/gallery-live/'.length);
                calls.push(resource);
                const body = resource === 'manifest.json' ? manifest : objects.get(resource);
                if (!body) return route.abort();
                await route.fulfill({contentType:'application/json',body});
            });
            await page.goto(new URL('/?lang='+lang, origin).href);
            const search = page.locator('#gallery-search input');
            await search.fill('zzzzxyz-nothing');
            await page.locator('#gallery-search [role=status]:visible').filter({hasText:tr('No results')}).waitFor();
            await search.press('Escape');
            await search.fill('');
            return {page,calls};
        }
        async function check({page,calls}, rev, loads, select) {
            const search = page.locator('#gallery-search input');
            const title = labels.title+rev, heading = labels.heading+rev;
            const trail = labels.section+rev+' › '+labels.group+rev;
            const caption = [title,'e01',heading,trail].join(' · ');
            await page.waitForFunction(tag => window.gramlot?.data?.getItem('multiframe.searchIndex')
                ?.getNodes().some(n => n.attr.code === 'e01' && n.attr.tags === tag), 'probe'+rev);
            for (const term of [labels.summary, title, heading, labels.group+rev, 'e01', 'probe'+rev]) {
                const expected = term === labels.summary ? labels.summary+' · '+trail : caption;
                await search.click();
                await search.fill(term);
                const option = page.locator('[role=option]:visible').filter({hasText:expected});
                await option.first().waitFor();
                assert.equal(await option.count(),1);
                assert.equal((await option.innerText()).trim(),expected);
                if (term !== select) {
                    await search.press('Escape');
                    await search.fill('');
                } else {
                    await option.click();
                    break;
                }
            }
            if (select) {
                const frame = page.frameLocator('iframe[src*="/gallery/"]').first();
                const lesson = frame.frameLocator('iframe[src*="'+path+'"]').first();
                await lesson.locator('.gallery-lesson-header h2').filter({hasText:heading}).waitFor();
                const opened = page.frames().find(f=>new URL(f.url()).pathname==='/'+path);
                assert.equal(new URL(opened.url()).searchParams.get('lang'),lang);
                await opened.waitForFunction(({rev,labels})=>{
                    const data=gramlot.data.getItem('_gramlot.gallery');
                    return data.getItem('liveRevision')===rev && data.getItem('explanation')===labels.lesson+rev &&
                        data.getItem('variantTitle')===labels.title+rev;
                },{rev,labels});
                assert.equal(await opened.locator('.gallery-lesson-header h2').innerText(),heading);
                await opened.getByRole('tab',{name:labels.lesson,exact:true}).click();
                await opened.getByText(labels.lesson+rev,{exact:true}).first().waitFor();
                assert.equal(await opened.getByText(labels.lesson+(3-rev),{exact:true}).count(),0);
            }
            assert.equal(calls.filter(key => key==='manifest.json').length,loads);
            assert.ok(calls.every(key => key==='manifest.json' || key.startsWith('objects/')));
            console.log(origin,lang,'edition',rev,'manifest reads',loads,select || 'before selection');
        }
        const a = await open();
        await check(a,1,1);
        assert.equal(a.calls.length,2);
        manifest = edition(2,lang,labels);
        const b = await open();
        await check(b,2,1,'probe2');
        await a.page.bringToFront();
        await check(a,1,1,'e01');
        assert.equal(a.calls.length,3);
        await a.page.reload();
        await check(a,2,2,'probe2');
        manifest = edition(1,lang,labels);
        await b.page.bringToFront();
        await check(b,2,1);
        await b.page.reload();
        await check(b,1,2,'probe1');
        assert.deepEqual(errors,[]);
        await a.page.close();
        await b.page.close();
        console.log(origin,lang,'localized edition, late iframe and rollback passed');
    }
} finally { await browser.close(); }
