import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {chromium} from 'playwright';
import {verifyChart} from './chart-behaviors.mjs';

const origins = process.argv.slice(2);
const languages = ['Python', 'JavaScript', 'Rust'];
assert.equal(origins.length, languages.length,
    'Pass the Python, JavaScript and Rust gallery origins, in that order.');
const examples = new URL('../src/gramlot_examples/', import.meta.url);
const runtimeSignatures = new Map();

async function verifyGaugesTheme(page, catalogue, example, language) {
    // Retain the actual field before opening Settings. A reloaded document invalidates this handle.
    const field = await example.locator('#mask input').elementHandle();
    await field.fill('Load {} %');
    await field.press('Tab');
    const readField = input => {
        const style = getComputedStyle(input);
        return [style.color, style.backgroundColor, style.height];
    };
    const readTheme = element => {
        const style = getComputedStyle(element);
        return ['surface', 'border', 'field-height'].map(name => style.getPropertyValue('--gramlot-' + name).trim());
    };
    async function select(fieldName, name) {
        const control = catalogue.locator('#index-' + fieldName);
        if (await control.locator('input').inputValue() === name) return;
        await control.locator('.toggle').click();
        await control.getByRole('option', {name, exact: true}).click();
    }
    const frame = await field.ownerFrame();
    await page.locator('#workspace-settings button').click();
    await select('palette', 'Theme default');
    await select('appearance', 'Base');
    await select('theme', 'Light');
    await frame.waitForFunction(() => document.documentElement.dataset.theme === 'light');
    const before = await field.evaluate(readField);
    await select('appearance', 'Tonal');
    await select('theme', 'Dark');
    await frame.waitForFunction(() => document.documentElement.dataset.theme === 'dark'
        && getComputedStyle(document.documentElement).getPropertyValue('--gramlot-surface').trim() === '#1c1c1e');
    assert.deepEqual(await field.evaluate(readTheme), await catalogue.locator('#index-appearance').evaluate(readTheme));
    assert.notDeepEqual(await field.evaluate(readField), before);
    assert.equal(await field.inputValue(), 'Load {} %');
    assert(await example.locator('#mask input').evaluate((current, original) => current === original, field));
    await page.locator('#workspace-settings button').click();

    // Check the files each document actually requested. Servers can prefix URLs with the gallery mount.
    for (const view of [page, catalogue, example]) {
        const signature = await view.locator('html').evaluate(async element => {
            const win = element.ownerDocument.defaultView;
            const urls = win.performance.getEntriesByType('resource').map(entry => entry.name);
            const fingerprints = [];
            for (const suffix of ['/assets/gramlot.js', '/themes/gramlot-base/theme.css']) {
                const url = urls.find(url => new URL(url).pathname.endsWith(suffix));
                if (!url) throw new Error('Missing loaded asset ' + suffix + ' in ' + win.location.href);
                const response = await win.fetch(url);
                if (!response.ok) throw new Error('Asset returned ' + response.status + ': ' + url);
                const hash = await win.crypto.subtle.digest('SHA-256', await response.arrayBuffer());
                fingerprints.push(Array.from(new Uint8Array(hash), n => n.toString(16).padStart(2, '0')).join(''));
            }
            return fingerprints;
        });
        if (runtimeSignatures.has(language)) assert.deepEqual(signature, runtimeSignatures.get(language));
        runtimeSignatures.set(language, signature);
    }
}
const json = async path => JSON.parse(await readFile(new URL(path, examples), 'utf8'));
const families = [];
for (const [catalog] of await json('chart_gallery/catalogs.json')) {
    families.push(...(await json(catalog)).families);
}

const browser = await chromium.launch({
    executablePath: process.env.CHROME,
    args: ['--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'],
});
try {
    await Promise.all(origins.map(async (origin, index) => {
        const language = languages[index];
        for (const family of families) {
            for (const lesson of family.examples) {
                const page = await browser.newPage({viewport: {width: 1536, height: 960}});
                const errors = [];
                page.on('pageerror', error => errors.push(error.message));
                try {
                    await page.goto(new URL('/chart_gallery/', origin).href);
                    const catalogue = page.frameLocator('#catalogue-chart_gallery');
                    const tree = catalogue.locator('#gallery-navigation-tree');
                    await catalogue.getByRole('searchbox').fill(lesson.title);
                    await tree.getByText(lesson.title, {exact: true}).click();
                    const example = catalogue.frameLocator('#frame-single');
                    if (family.key === 'chart-types') {
                        const tag = lesson.tags.find(tag => tag === 'gauge' || /^chart[A-Z]/.test(tag));
                        const widget = 'gramlot-' + tag.replace(/[A-Z]/g, letter => '-' + letter.toLowerCase());
                        await example.locator(widget).locator('svg, canvas').first().waitFor();
                        if (tag === 'gauge') await verifyGaugesTheme(page, catalogue, example, language);
                    } else {
                        await verifyChart(example, lesson.key);
                    }
                    const preview = catalogue.locator('#preview-single');
                    await preview.getByRole('tab', {name: 'Code', exact: true}).click();
                    const code = preview.locator('#code-tabs-single');
                    await code.getByRole('tab', {name: language, exact: true, selected: true}).waitFor();
                    assert.deepEqual(await code.getByRole('tablist').first().getByRole('tab').allTextContents(), languages);
                    const editor = code.locator('gramlot-code-mirror:visible .cm-content');
                    await editor.waitFor();
                    assert((await editor.textContent()).trim().length > 0);
                    if (lesson === families[0].examples[0]) {
                        const frame = await catalogue.locator('#frame-single').elementHandle();
                        await page.locator('#workspace-gallery button').click();
                        await page.frameLocator('#catalogue-gallery').locator('#gallery-navigation-tree').waitFor();
                        await page.locator('#workspace-chart_gallery button').click();
                        await code.getByRole('tab', {name: language, selected: true}).waitFor();
                        assert(await frame.evaluate(node => node === node.ownerDocument.getElementById(node.id)));
                    }
                    assert.deepEqual(errors, []);
                    console.log(language, lesson.title);
                } catch (error) {
                    throw new Error(language + ' / ' + lesson.title, {cause: error});
                } finally {
                    await page.close();
                }
            }
        }
    }));
    for (const language of languages) {
        assert(runtimeSignatures.has(language), 'Missing Gauges verification for ' + language);
        assert.deepEqual(runtimeSignatures.get(language), runtimeSignatures.get('Python'), language + ' JS and CSS');
    }
} finally {
    await browser.close();
}
