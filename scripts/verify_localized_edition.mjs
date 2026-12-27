// Isolated editorial objects for one lesson. No writes to the live feed.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';

const path = 'gallery/00-html_svg/01-html_basics/01-hello_world';
const objects = new Map();
function object(data) {
    const body = JSON.stringify(data);
    const digest = createHash('sha256').update(body).digest('hex');
    objects.set('objects/' + digest + '.json', body);
    return digest;
}
function edition(revision) {
    const key = 'e01';
    const body = object({key, summary:'Summary', summaries:{zh:'摘要'+revision},
        texts:{en:'Lesson', zh:'中文课程'+revision}});
    const index = {mount:'gallery', path, groupKey:'html', tags:['probe'+revision], variants:[key],
        title:'English variant', heading:'English heading', section:'Section', group:'Group',
        overview:'Section overview', intro:'Group overview', hint:'', labels:{
            title:{zh:'你好，Gramlot！'+revision}, heading:{zh:'包含文本和列表的首页'+revision},
            group:{zh:'图形组'+revision}, section:{zh:'基础篇'+revision}, overview:{}, intro:{}, hint:{}}};
    return JSON.stringify({schema:3,status:'approved',revision,source:'a'.repeat(40),
        index:object({e01:{body,index}})});
}

const browser = await chromium.launch({executablePath:process.env.CHROME});
try {
    for (const origin of process.argv.slice(2)) {
        const errors = [];
        let manifest = edition(1);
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
            await page.goto(new URL('/?lang=zh', origin).href);
            return {page,calls};
        }
        async function check({page,calls}, rev, loads, select) {
            const search = page.locator('#gallery-search input');
            const title = '你好，Gramlot！'+rev, heading = '包含文本和列表的首页'+rev;
            const trail = '基础篇'+rev+' › 图形组'+rev;
            const caption = [title,'e01',heading,trail].join(' · ');
            await page.waitForFunction(tag => window.gramlot?.data?.getItem('multiframe.searchIndex')
                ?.getNodes().some(n => n.attr.code === 'e01' && n.attr.tags === tag), 'probe'+rev);
            for (const term of ['概览', title, heading, '图形组'+rev, 'e01', 'probe'+rev]) {
                const expected = term === '概览' ? '概览 · '+trail : caption;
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
                assert.equal(new URL(opened.url()).searchParams.get('lang'),'zh');
                await opened.waitForFunction(rev=>{
                    const data=gramlot.data.getItem('_gramlot.gallery');
                    return data.getItem('liveRevision')===rev && data.getItem('explanation')==='中文课程'+rev &&
                        data.getItem('variantTitle')==='你好，Gramlot！'+rev;
                },rev);
                assert.equal(await opened.locator('.gallery-lesson-header h2').innerText(),heading);
                await opened.getByRole('tab',{name:'说明',exact:true}).click();
                await opened.getByText('中文课程'+rev,{exact:true}).first().waitFor();
                assert.equal(await opened.getByText('中文课程'+(3-rev),{exact:true}).count(),0);
            }
            assert.equal(calls.filter(key => key==='manifest.json').length,loads);
            assert.ok(calls.every(key => key==='manifest.json' || key.startsWith('objects/')));
            console.log(origin,'edition',rev,'manifest reads',loads,select || 'before selection');
        }
        const a = await open();
        await check(a,1,1);
        assert.equal(a.calls.length,2);
        manifest = edition(2);
        const b = await open();
        await check(b,2,1,'probe2');
        await a.page.bringToFront();
        await check(a,1,1,'e01');
        assert.equal(a.calls.length,3);
        await a.page.reload();
        await check(a,2,2,'probe2');
        manifest = edition(1);
        await b.page.bringToFront();
        await check(b,2,1);
        await b.page.reload();
        await check(b,1,2,'probe1');
        assert.deepEqual(errors,[]);
        await a.page.close();
        await b.page.close();
        console.log(origin,'localized edition, late iframe and rollback passed');
    }
} finally { await browser.close(); }
