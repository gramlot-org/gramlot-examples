// Exercise the shared home on desktop and phone, including mounted frame retention.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {guide} from '../src/gramlot_examples/gallery/guide.js';
import {languages,switchSection,verifyIndex,tab} from './hosted-guide.mjs';

const origins = process.argv.slice(2);
assert.equal(origins.length, languages.length);
const browser = await chromium.launch({executablePath:process.env.CHROME});
try {
    for (const [i,origin] of origins.entries()) {
        for (const width of [1280,390]) {
            const mobile = width === 390;
            const page = await browser.newPage({viewport:{width,height:844},hasTouch:mobile,isMobile:mobile});
            page.setDefaultTimeout(12000);
            const errors=[];
            page.on('pageerror',e=>errors.push(e.message));
            try {
                await page.goto(new URL('/', origin).href);
                await page.locator('#gallery-sections').waitFor();
                const frames = page.locator('iframe[id^="multiframe-frame_"]');
                // The image stack mounts the separate Capacitor module on the Python and Node homes.
                const expected = guide.map(section => section.title);
                if (languages[i] === 'Python' || languages[i] === 'JavaScript') expected.push('Mobile application');
                assert.deepEqual(await frames.evaluateAll(ns=>ns.map(n=>n.title)), expected,
                    languages[i] + ' frame order at ' + width + 'px');
                const menu = await page.locator('#gallery-sections').boundingBox();
                const title = page.locator('#gallery-title');
                assert.equal(await title.innerText(), 'Gallery ' + languages[i] + ' –');
                const titleBox = await title.boundingBox();
                assert.ok(menu.x >= titleBox.x + titleBox.width - 1 && menu.x - titleBox.x - titleBox.width < 12);
                await page.locator('#multiframe-settings-button').waitFor();
                const globalSearch = await page.locator('#gallery-search input').boundingBox();
                assert.ok(globalSearch.x>=0 && globalSearch.x+globalSearch.width<=width);
                if (mobile) assert.ok(globalSearch.y>=menu.y+menu.height);
                else assert.ok(Math.abs(globalSearch.y+globalSearch.height/2-menu.y-menu.height/2)<6);
                await verifyToolbar(page, mobile, expected);
                let original;
                for (const section of guide) {
                    const index = await switchSection(page,section.title);
                    await page.locator('#gallery-sections').filter({hasText:section.title}).waitFor();
                    const entries = await verifyIndex(index,section,languages[i]);
                    await index.getByRole('heading',{name:section.title,exact:true}).waitFor();
                    for (const group of new Set(entries.map(e=>e.group))) {
                        await index.getByRole('button',{name:group.title,exact:true}).waitFor();
                    }
                    const {group,page:lesson,variants} = entries[0];
                    const activate = async name=>index.getByRole('button',{name,exact:true})[mobile?'tap':'click']();
                    await activate(group.title);
                    await activate(lesson.title);
                    await tab(index.frameLocator('iframe[title="'+variants[0].title+'"]:visible'),'Example').waitFor();
                    if (section.mount==='gallery') {
                        const search = index.getByRole('searchbox');
                        if (!await search.isVisible()) await index.getByRole('button',{name:'Open left region'}).click();
                        await search.fill('Labels');
                        original = await search.elementHandle();
                    }
                }
                const base = await switchSection(page,'Base');
                assert.equal(await base.getByRole('searchbox').inputValue(),'Labels');
                assert(await original.evaluate(n=>n.isConnected));
                assert.deepEqual(errors,[]);
                console.log(origin,width,'gallery order, overview links and retained search passed');
            } finally {await page.close();}
        }
    }
} finally {await browser.close();}

// A padded icon used to overflow its own 3rem menu even on wide screens.
async function verifyToolbar(page, mobile, sections) {
    const bar = page.locator('#multiframe-menubar');
    const settings = bar.locator('#multiframe-settings-button');
    const search = bar.locator('#gallery-search input');
    const activate = locator => mobile ? locator.tap() : locator.click();
    if (mobile && sections.includes('Mobile application')) {
        await activate(bar.locator('#gallery-sections'));
        await activate(page.getByText('Mobile application', {exact:true}).filter({visible:true}).first());
        await bar.locator('#gallery-sections').filter({hasText:'Mobile application'}).waitFor();
    }
    if (!mobile) await page.setViewportSize({width:1600,height:844});
    const style = await page.addStyleTag({content: '#multiframe-menubar { --gramlot-button-icon-padding: 10px }'});
    try {
        await settings.waitFor();
        assert.equal(await bar.locator('.toolbar-more:visible').count(), 0);
        await activate(settings);
        await page.locator('#multiframe-settings').waitFor();
        await activate(settings);
        await page.locator('#multiframe-settings').waitFor({state:'hidden'});
        const field = await search.boundingBox();
        if (mobile) {
            const frame = await page.locator('iframe:visible').first().boundingBox();
            assert.ok(field.width >= 300 && field.x + field.width <= 390 && field.y + field.height <= frame.y);
        }
        const brand = bar.locator('#gallery-brand');
        const beforeSearch = mobile ? await brand.boundingBox() : null;
        await activate(search);
        await search.fill('Sliders');
        await page.getByRole('option').filter({hasText: /Sliders/i}).first().waitFor();
        await search.press('Escape');
        await search.fill('');
        await search.blur();
        if (mobile) {
            const afterSearch = await brand.boundingBox();
            assert.ok(Math.abs(afterSearch.x - beforeSearch.x) <= 1, 'Search must not scroll the header horizontally');
        }
    } finally {
        await style.evaluate(node => node.remove());
        if (!mobile) await page.setViewportSize({width:1280,height:844});
    }
}
