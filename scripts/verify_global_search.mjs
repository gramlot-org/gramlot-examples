import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {join} from 'node:path';

const browser = await chromium.launch({executablePath:process.env.CHROME});
try {
    for (const width of [1260,390,320]) {
        const page = await browser.newPage({viewport:{width,height:830},hasTouch:width<500});
        page.setDefaultTimeout(7500);
        const errors = [];
        page.on('pageerror', e => { errors.push(e.message); console.log(e.message); });
        await page.goto(process.argv[2]);
        const input = page.locator('.gramlot-index-header gramlot-callback-select input:visible');
        const options = page.getByRole('option');
        await page.frameLocator('iframe[title="Base"]').locator('.gramlot-index-search-field').waitFor({state:'attached'});
        await input.click();
        assert.equal(await page.getByRole('dialog').count(),0);
        const box = await input.boundingBox();
        assert.ok(box.width > 165 && box.x >= 0 && box.x + box.width <= width);
        if (width < 500) {
            const menu = await page.locator('#multiframe-menubar').boundingBox();
            assert.ok(menu.y + menu.height <= box.y && box.width > width * 0.6);
        }
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
        await input.fill('02-editing/01-native_editing');
        await options.filter({hasText:'b04'}).first().waitFor();
        await input.fill('choices b05');
        const match = options.filter({hasText:'Booleans and single choices'});
        await match.waitFor();
        const result = await match.boundingBox();
        assert.ok(result.y >= box.y + box.height - 2 && result.x < box.x + box.width);
        assert.ok(result.x >= 0 && result.x + result.width <= width);
        assert.equal(await options.filter({hasText:'b04'}).count(),0);
        if (process.env.PREVIEW) await page.screenshot({path:join(process.env.PREVIEW,'search-'+width+'.png')});
        if (width < 500) await match.tap();
        else await input.press('Enter');
        await match.waitFor({state:'hidden'});
        const base = page.frameLocator('iframe[title="Base"]');
        await base.frameLocator('iframe[title="Booleans and single choices"]:visible').getByRole('toolbar',{name:'Lesson'}).waitFor();
        await input.click();
        await input.fill('Charts');
        await options.filter({hasText:'Charts'}).first().waitFor();
        await options.filter({hasText:'Charts'}).first().click();
        await page.locator('iframe[title="Charts"]:visible').waitFor();
        assert.deepEqual(errors,[]);
        console.log(width,'passed');
        await page.close();
    }
} finally { await browser.close(); }
