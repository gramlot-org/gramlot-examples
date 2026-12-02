import {galleryRow} from './gallery-navigation.mjs';
/** Check readable source tabs in delivered galleries: node scripts/verify_gallery_browser.mjs <URL> [...]. */
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chromium} from 'playwright';

const urls = process.argv.slice(2);
if (!urls.length) throw new Error('Pass at least one gallery URL');
const {families} = JSON.parse(readFileSync(new URL('../src/gramlot_examples/catalog.json', import.meta.url)));
const keys = families.flatMap(family => family.examples.filter(example => example.presentation !== 'tool').map(example => example.key));
const browser = await chromium.launch({headless: true});
try {
    for (const url of urls) {
        const page = await browser.newPage({viewport: {width: 1280, height: 800}});
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        await page.goto(url);
        await page.waitForFunction(() => window.gramlot?.state === 'started');
        for (const key of keys) {
            await galleryRow(page, key);
            await (await galleryRow(page, key)).click();
            const frame = await page.locator(`#frame-${key}`).elementHandle();
            await (await frame.contentFrame()).waitForFunction(() => window.gramlot?.state === 'started');
            await page.locator(`#preview-${key}`).getByRole('tab', {name:'Code', exact:true}).click();
            const primary = page.locator(`#code-${key}`);
            await primary.locator('.cm-content').waitFor();
            const mode = await primary.evaluate(editor => editor.parameters.language);
            const language = {'gramlot-py':'Python', 'gramlot-js':'JavaScript', 'gramlot-rs':'Rust'}[mode];
            assert.ok(language, `${key}: unknown source language ${mode}`);
            const languages = page.locator(`#code-tabs-${key}`);
            assert.equal(await languages.getByRole('tab', {name:language, exact:true, selected:true}).count(), 1);
            const bounds = await primary.boundingBox();
            assert.ok(bounds.height > 100 && bounds.width > 100, `${key}: source must have usable visible area`);
            const files = page.locator(`#code-files-${key}`).getByRole('tab');
            if (await files.count() > 1) {
                assert.equal(await files.first().getAttribute('aria-selected'), 'true');
                const content = await primary.evaluate(editor => editor.parameters.value);
                await files.nth(1).click();
                assert.equal(await primary.isVisible(), false);
                const secondary = page.locator(`#code-files-${key}`).getByRole('tabpanel').filter({visible:true});
                assert.match(await secondary.textContent(), /\S/);
                await files.nth(1).press('Home');
                assert.equal(await primary.isVisible(), true);
                assert.equal(await primary.evaluate(editor => editor.parameters.value), content);
                assert.equal(await files.first().getAttribute('aria-selected'), 'true');
            }
            assert.equal(await frame.evaluate(element => element === document.getElementById(element.id)), true);
        }
        assert.deepEqual(errors, []);
        console.log(`PASS ${url}: ${keys.length} readable primary sources, source tabs, keyboard and preserved previews`);
        await page.close();
    }
} finally {
    await browser.close();
}
