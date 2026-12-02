// Compare the actual Base navigation, including all lazy branches, on three running servers.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {chromium} from 'playwright';
import {verifySieveSearch} from './gallery-navigation.mjs';
import {visitLessons} from './gallery-tree-walk.mjs';

const origins = process.argv.slice(2);
assert.equal(origins.length, 3, 'Pass the Python, JavaScript and Rust origins.');
const url = new URL('../src/gramlot_examples/catalog.json', import.meta.url);
const {families} = JSON.parse(await readFile(url, 'utf8'));
const expectedKeys = families.flatMap(family => family.examples.map(lesson => lesson.key)).sort();
const browser = await chromium.launch({executablePath: process.env.CHROME});
try {
    const lists = await Promise.all(origins.map(async origin => {
        const page = await browser.newPage();
        try {
            await page.goto(new URL('/gallery/', origin).href);
            const catalogue = page.frameLocator('#catalogue-gallery');
            const tree = catalogue.locator('#gallery-navigation-tree');
            const rootRows = tree.locator('[role=tree] > ul > [role=treeitem]');
            await rootRows.first().waitFor();
            const roots = await rootRows.evaluateAll(rows => rows.map(row => row.dataset.path));
            assert.deepEqual(roots.filter(key => key !== 'features').sort(), families.map(family => family.key).sort(),
                origin + ' should expose each Base family directly');
            await verifySieveSearch(catalogue);
            const lessons = [];
            await visitLessons(tree, async (key, row) => {
                const title = await row.locator(':scope > .row > .caption').innerText();
                lessons.push({key, title});
            });
            const indent = await tree.locator('[role=treeitem] > ul[role=group]').first()
                .evaluate(group => getComputedStyle(group).paddingInlineStart);
            assert.equal(indent, '8px', origin + ' Base branch indentation');
            assert.deepEqual(lessons.map(lesson => lesson.key).sort(), expectedKeys, origin);
            return lessons;
        } finally {
            await page.close();
        }
    }));
    assert.deepEqual(lists[1], lists[0], 'Node and Python Base order and titles');
    assert.deepEqual(lists[2], lists[0], 'Rust and Python Base order and titles');
    console.log(expectedKeys.length + ' Base lessons in the same order on all three servers.');
} finally {
    await browser.close();
}
