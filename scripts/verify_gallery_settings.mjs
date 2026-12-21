// Exercise the actual gear on each host. Pass Python and JS origins, in order.
import assert from 'node:assert/strict';
import {checkAppearance} from './check_settings_tree.mjs';
import {chromium} from 'playwright';
import {join} from 'node:path';

const hosts = process.argv.slice(2);
assert.ok(hosts.length === 1 || hosts.length === 2, 'Pass the Python origin, optionally followed by JavaScript');
const browser = await chromium.launch({executablePath:process.env.CHROME});
async function check(page,lang,entry,scope,save = true) {
    const errors = [];
    const record = e=>errors.push(e.message);
    page.on('pageerror', record);
    page.setDefaultTimeout(10000);
    try {
        const gear = scope.getByRole('button',{name:'Settings',exact:true});
        await gear.click();
        const nav = scope.getByRole('navigation',{name:'Settings',exact:true});
        await nav.getByText('Appearance',{exact:true}).waitFor();
        const labels = await nav.locator('[role=treeitem]').evaluateAll(nodes =>
            nodes.map(node=>node.dataset.path).filter(path=>!path.includes('.')));
        assert.deepEqual(labels.map(t=>t.trim()),['gallery','appearance']);
        const touch = scope.locator('#gallery-touch-mode input');
        const original = await touch.inputValue();
        const desired = original==='Off'?'Automatic':'Off';
        await touch.fill(desired);
        await scope.getByRole('option',{name:desired,exact:true}).click();
        await scope.locator('#gallery-touch-mode').waitFor();
        const children = await checkAppearance(page,scope,nav);
        console.log(lang,entry,labels.join('|'),children.join('|'));
        if (save && process.env.PREVIEW) await page.screenshot({path:join(process.env.PREVIEW,lang+'-'+entry+'.png'),animations:'disabled'});
        await nav.getByRole('treeitem',{name:'Gallery',exact:true}).click();
        await scope.locator('#gallery-touch-mode').waitFor();
        assert.equal(await touch.inputValue(),desired);
        await gear.click();
        await nav.waitFor({state:'hidden'});
        await gear.click();
        await nav.waitFor();
        assert.equal(await touch.inputValue(),desired);
        await touch.fill(original);
        await scope.getByRole('option',{name:original,exact:true}).click();
        await gear.click();
        await nav.waitFor({state:'hidden'});
        assert.deepEqual(errors,[]);
    } catch (error) {
        console.error(lang,entry,error.message.slice(0,320),errors.slice(0,2));
        if (save && process.env.PREVIEW) await page.screenshot({path:join(process.env.PREVIEW,lang+'-'+entry+'-error.png')});
        process.exitCode = 1;
    } finally { page.off('pageerror',record); }
}
async function host(origin,lang) {
    const page = await browser.newPage({viewport:{width:1250,height:800},ignoreHTTPSErrors:true});
    page.setDefaultTimeout(9500);
    try {
        await page.goto(origin);
        await page.locator('#gallery-sections').waitFor();
        assert.equal(await page.locator('#multiframe-showTabs').count(), 0);
        assert.equal(await page.getByRole('tab').count(), 0);
        await page.locator('gramlot-stack-container iframe[title="Base"]').waitFor();
        assert.equal(await page.locator('gramlot-tab-container iframe').count(), 0);
        await check(page,lang,'home',page);
        const galleries = {Base:'gallery',Charts:'chart_gallery',Advanced:'advanced_gallery',
            Examples:'examples_gallery',Database:'database_gallery',Asqueel:'asqueel_gallery'};
        const available = [];
        for (const [title,path] of Object.entries(galleries)) {
            const frame = 'iframe[title="'+title+'"]';
            if (!await page.locator(frame).count()) continue;
            available.push([title,path]);
            if (title!=='Base') {
                await page.locator('#gallery-sections').click();
                await page.getByText(title,{exact:true}).filter({visible:true}).first().click();
            }
            const embedded = page.frameLocator(frame);
            await embedded.getByRole('treeitem').first().waitFor({state:'attached'});
            await embedded.locator('#index-settings-button').waitFor({state:'attached'});
            assert.equal(await embedded.locator('#index-settings-button').isVisible(), false, title);
            assert.equal(await embedded.getByRole('toolbar',{name:'Gallery tools'}).count(), 0, title);
            const gear = page.getByRole('button',{name:'Settings',exact:true});
            const nav = page.getByRole('navigation',{name:'Settings',exact:true});
            await gear.click();
            await nav.getByText('Appearance',{exact:true}).waitFor();
            await gear.click();
            await nav.waitFor({state:'hidden'});
            console.log(lang,title,'only the main toolbar opens Settings');
        }
        for (const [title,path] of available) {
            await page.goto(new URL('/'+path+'/',origin).href);
            await check(page,lang,title==='Base'?'direct':'direct-'+title,page,title==='Base');
        }
    } finally { await page.close(); }
}
try {
    await Promise.all(hosts.map((url,i)=>host(url,['py','js'][i])));
} finally { await browser.close(); }
