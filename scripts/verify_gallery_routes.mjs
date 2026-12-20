import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const browser = await chromium.launch({executablePath: process.env.CHROMIUM});
async function check(base, touch) {
    const page = await browser.newPage({hasTouch: touch, isMobile: touch,
        viewport: touch ? {width: 390, height: 844} : {width: 1280, height: 850}});
    page.setDefaultTimeout(15000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const select = (root, role, name) => root.getByRole(role, {name, exact: true})[touch ? 'tap' : 'click']();
    try {
        await page.goto(base + '/');
        await select(page, 'button', 'HTML and SVG');
        await select(page, 'button', 'Labels with lbl');
        const lesson = page.frameLocator('iframe[title="Labels"]:visible');
        const input = lesson.locator('input[type="text"]:visible').first();
        await input.fill('Alice');
        await select(lesson, 'tab', 'Code');
        await lesson.locator('.cm-content:visible').filter({hasText:'First name'}).first().waitFor();
        await select(lesson, 'tab', 'Example');
        assert.equal(await input.inputValue(), 'Alice');
        if (touch) await select(page, 'button', 'Open left region');
        const overview = page.getByRole('treeitem', {name:'Overview', exact:true}).first();
        await overview[touch ? 'tap' : 'click']();
        await page.getByRole('button', {name:'HTML and SVG', exact:true}).waitFor();
        if (!touch) {
            await page.goto(base + '/pages/05-grid/13_editing?ref=audit#grid');
            await page.getByRole('tab', {name:'Code', exact:true}).waitFor();
            const link = new URL(page.url());
            assert.equal(link.searchParams.get('wrapper'), 'data,gallery');
            assert.equal(link.searchParams.get('ref'), 'audit');
            assert.equal(link.hash, '#grid');
        }
        assert.deepEqual(errors, []);
        console.log(base, touch ? 'touch' : 'desktop', 'passed');
    } finally {
        await page.close();
    }
}
try {
    for (const base of process.argv.slice(2)) await Promise.all([check(base, false), check(base, true)]);
} finally {
    await browser.close();
}
