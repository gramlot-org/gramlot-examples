// Run against the Python, JavaScript and Rust gallery origins, in that order.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {chromium} from 'playwright';
import {visitLessons} from './gallery-tree-walk.mjs';

const languages = ['Python', 'JavaScript', 'Rust'];
const origins = process.argv.slice(2);
assert.equal(origins.length, languages.length, 'Pass the Python, JavaScript and Rust origins.');
const root = new URL('../src/gramlot_examples/', import.meta.url);
const json = async path => JSON.parse(await readFile(new URL(path, root), 'utf8'));
async function expectedLessons(gallery, count) {
    const expected = [];
    for (const family of (await json(gallery + '/catalog.json')).families) expected.push(...family.examples);
    assert.equal(expected.length, count);
    assert.equal(new Set(expected.map(lesson => lesson.key)).size, count);
    return expected;
}

const catalogues = {
    tutorial_gallery: await expectedLessons('tutorial_gallery', 4),
    advanced_gallery: await expectedLessons('advanced_gallery', 11),
};
const displayedOrder = new Map();
const browser = await chromium.launch({executablePath: process.env.CHROME});
try {
    for (const [index, origin] of origins.entries()) {
        const language = languages[index];
        const page = await browser.newPage({viewport: {width: 1440, height: 900}});
        try {
            await page.goto(new URL('/', origin).href);
            await page.frameLocator('#catalogue-tutorial_gallery').getByRole('searchbox').waitFor();
            for (const [key, expected] of Object.entries(catalogues)) {
                await page.locator('#workspace-' + key + ' button').click();
                const catalogue = page.frameLocator('#catalogue-' + key);
                const tree = catalogue.locator('#gallery-navigation-tree');
                const lessons = [];
                await visitLessons(tree, async (key, row) => {
                    const title = await row.locator(':scope > .row > .caption').innerText();
                    lessons.push({key, title});
                    await row.locator(':scope > .row').click();
                    const preview = catalogue.locator('#preview-single');
                    const pythonOnly = expected.find(lesson => lesson.key === key)?.requires?.includes('python');
                    const sourceOnly = pythonOnly && language !== 'Python';
                    if (sourceOnly) {
                        await preview.getByRole('tab', {name:'Example', exact:true}).click();
                        await preview.frameLocator('#frame-single').getByText('Open this lesson in the Python gallery', {exact:false}).waitFor();
                    }
                    await preview.getByRole('tab', {name: 'Code', exact: true}).click();
                    const code = preview.locator('#code-tabs-single');
                    const tabs = key === 'options-pane' ? ['Python', 'JavaScript', 'Logic'] : pythonOnly ? ['Python'] : languages;
                    await code.getByRole('tab', {name: tabs.includes(language) ? language : 'Python', selected: true, exact: true, includeHidden:true}).waitFor({state:'attached'});
                    assert.deepEqual(await code.getByRole('tablist', {includeHidden:true}).first().getByRole('tab', {includeHidden:true}).allTextContents(), tabs, language + ' / ' + key);
                    const editor = code.locator('#code-' + key + (sourceOnly ? '' : ' .cm-content'));
                    await editor.waitFor();
                    const text = (await editor.textContent()).trim();
                    assert.ok(text, language + ' / ' + key);
                    if (pythonOnly) assert.match(text, /import psutil/);
                });
                assert.deepEqual(Object.fromEntries(lessons.map(item => [item.key, item.title])),
                    Object.fromEntries(expected.map(item => [item.key, item.title])), language + ' lessons');
                if (key === 'tutorial_gallery') assert.deepEqual(lessons.map(item => item.key), expected.map(item => item.key));
                if (!displayedOrder.has(key)) displayedOrder.set(key, lessons);
                else assert.deepEqual(lessons, displayedOrder.get(key), language + ' displayed order');
                console.log(language + ' ' + key + ' — ' + lessons.length + ' lessons, same displayed order and available Code selected.');
            }
        } finally {
            await page.close();
        }
    }
} finally {
    await browser.close();
}
