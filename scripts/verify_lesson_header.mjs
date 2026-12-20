// Pass the site root. Check the hosted selector and the standalone page on a phone.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {join} from 'node:path';

const origin = process.argv[2];
const browser = await chromium.launch({executablePath:process.env.CHROME});
const path = '/gallery/02-binding/02-editing/';
const direct = slug => path + slug + '?wrapper=data,gallery';
try {
    for (const width of [1260,390]) {
        const mobile = width === 390;
        const page = await browser.newPage({viewport:{width,height:830},hasTouch:mobile,
            colorScheme:mobile?'light':'dark', reducedMotion:'reduce'});
        page.setDefaultTimeout(12000);
        const errors = [];
        page.on('pageerror',e=>errors.push(e.message));
        const first = direct('01-native_editing');
        await page.goto(new URL(mobile?first:'/',origin).href);
        const base = page.frameLocator('iframe[title="Base"]');
        const title = 'Fields that share a value';
        if (!mobile) {
            await base.getByRole('searchbox').fill(title);
            await base.getByText(title,{exact:true}).click();
        }
        const lesson = mobile?page:base.frameLocator('iframe[title="'+title+'"]');
        const actions = lesson.locator('.gallery-lesson-actions');
        const link = actions.getByRole('button',{name:'Direct link'});
        const html = actions.getByRole('button',{name:'Download HTML'});
        await actions.waitFor();
        const buttons = actions.getByRole('button');
        await link.waitFor();
        assert.equal(await buttons.count(),3);
        for (const button of await buttons.all()) await button.locator('.icon').waitFor();
        const heights = await buttons.evaluateAll(nodes => nodes.map(n=>n.getBoundingClientRect().height));
        assert.equal(new Set(heights).size,1);
        const opened = page.context().waitForEvent('page');
        await link.click();
        const directPage = await opened;
        await directPage.waitForURL(new URL(first,origin).href);
        await directPage.getByRole('heading',{name:'Edit shared Data with native fields'}).waitFor();
        await directPage.close();
        const pending = page.waitForEvent('download');
        await html.click();
        const download = await pending;
        assert.equal(download.suggestedFilename(),'b04.html');
        assert.equal(await download.failure(),null);
        await lesson.getByRole('tab',{name:'Code',exact:true}).click();
        await lesson.getByRole('tab',{name:'Serverless'}).click();
        await lesson.getByRole('link',{name:'Download .grmlt'}).waitFor();
        assert.equal(await actions.locator('#gallery-offline-file').getAttribute('download'),'b04.html');
        const box = await actions.boundingBox();
        assert.ok(box.x>=0 && box.x+box.width<=width);
        await actions.locator('button:disabled').first().waitFor({state:'hidden'});
        if (process.env.PREVIEW) await actions.screenshot({path:join(process.env.PREVIEW,'buttons-'+width+'.png'),animations:'disabled'});
        if (process.env.PREVIEW) await page.screenshot({path:join(process.env.PREVIEW,'header-'+width+'.png'),animations:'disabled'});
        const inspector = actions.getByRole('button',{name:'Inspector',exact:true});
        await inspector.locator('.icon').waitFor();
        await inspector.click();
        await lesson.locator('gramlot-tools-inspector').getByText('Gramlot inspector',{exact:true}).waitFor();
        assert.equal(await lesson.getByRole('tab',{name:'Example',exact:true}).getAttribute('aria-selected'),'true');
        if (!mobile) {
            const variant = base.locator('.gallery-variant-bar input');
            await variant.fill('Booleans');
            await base.getByRole('option',{name:'Booleans and single choices'}).click();
            await lesson.getByRole('heading',{name:'Booleans and single choices'}).waitFor();
            assert.equal(await actions.locator('#gallery-direct-link').getAttribute('href'),direct('02-checkbox_radio'));
            assert.equal(await actions.locator('#gallery-offline-file').getAttribute('download'),'b05.html');
        }
        await page.goto(new URL('/gallery/04-rpc/01-server_calls/02-call_on_change?wrapper=data,gallery',origin).href);
        const rpc = page.locator('.gallery-lesson-actions');
        await rpc.getByRole('button',{name:'Direct link'}).waitFor();
        assert.equal(await rpc.getByRole('button',{name:'Download HTML'}).count(),0);
        assert.deepEqual(errors,[]);
        console.log(width,'passed');
        await page.close();
    }
} finally { await browser.close(); }
