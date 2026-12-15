// Pass the origins of the Python and JavaScript gallery sites.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {verifyChart} from './chart-behaviors.mjs';
import charts from '../src/gramlot_examples/chart_gallery/catalog.json' with {type:'json'};
import advanced from '../src/gramlot_examples/advanced_gallery/catalog.json' with {type:'json'};

const origins = process.argv.slice(2);
assert.equal(origins.length, 2, 'Pass the Python and JavaScript gallery origins.');
const series = charts.families.find(family => family.key === 'charts-series').examples;
const signals = advanced.families.flatMap(family => family.examples).filter(item => item.key.startsWith('signal-'));
assert.equal(series.length, 4);
assert.equal(signals.length, 2);

async function checkGallery(page, origin, gallery, lessons) {
    await page.goto(new URL('/' + gallery + '/', origin).href);
    const tree = page.locator('gramlot-tree').first();
    for (const lesson of lessons) {
        await page.locator('#index-navigation-search').fill(lesson.title);
        await tree.getByText(lesson.title, {exact:true}).click();
        const example = page.frameLocator('iframe:visible').last();
        if (gallery === 'chart_gallery') {
            await verifyChart(example, lesson.key);
        } else {
            const instrument = lesson.key === 'signal-lab' ? example : example.frameLocator('#instrument');
            await instrument.locator('.lab-result canvas').waitFor();
        }
        await example.getByRole('tab', {name:'Code', exact:true}).click();
        await example.locator('gramlot-code-mirror:visible .cm-content').first().waitFor();
        const tabs = ['Example', 'Explanation', 'Code', 'Python', 'JavaScript'];
        if (lesson.key === 'signal-lab') tabs.push('Logic', 'CSS');
        assert.deepEqual(await example.getByRole('tab', {includeHidden:true}).allTextContents(), tabs, lesson.key);
        await example.getByRole('tab', {name:'Example', exact:true}).click();
    }
}

const browser = await chromium.launch({executablePath:process.env.CHROME});
try {
    for (const origin of origins) {
        const page = await browser.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        await checkGallery(page, origin, 'chart_gallery', series);
        await checkGallery(page, origin, 'advanced_gallery', signals);
        assert.deepEqual(errors, []);
        await page.close();
        console.log('Six gallery lessons passed on', origin);
    }
} finally {
    await browser.close();
}
