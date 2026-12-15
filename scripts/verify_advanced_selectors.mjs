/** Read-only browser proof. Pass Python=URL, JavaScript=URL or Rust=URL. */
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {chromium} from 'playwright';
import {expect} from 'playwright/test';

const extensions = {Python: 'py', JavaScript: 'js', Rust: 'rs'};
const source = new URL('../src/gramlot_examples/asqueel_gallery/pages/81-asqueel/', import.meta.url);

async function choose(example, id, query, name) {
    const input = example.locator('#' + id + ' input');
    await input.fill(query);
    const option = example.getByRole('option', name ? {name, exact: true} : {}).first();
    await option.click();
}

async function verify(browser, host, origin) {
    const page = await browser.newPage({viewport: {width: 1440, height: 920}});
    page.setDefaultTimeout(15000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    try {
        await page.goto(new URL('/asqueel_gallery/', origin).href);
        const catalogue = page.frameLocator('#catalogue-asqueel_gallery');
        await catalogue.getByRole('searchbox').fill('State and customer');
        await catalogue.locator('#gallery-navigation-tree').getByText('State and customer', {exact: true}).click();
        const example = catalogue.frameLocator('#frame-base-asqueel-01');
        const data = name => example.locator('html').evaluate((el, name) =>
            el.ownerDocument.defaultView.gramlot.data.getItem('selection.' + name), name);
        await choose(example, 'state', 'VIC', 'Victoria');
        assert.equal(await data('state'), 'VIC');
        assert.equal(await data('state_name'), 'Victoria');
        await example.locator('#customer .toggle').click();
        await example.getByRole('option').first().click();
        const id = await data('customer');
        assert.ok(id);
        assert.equal(await data('customer_state'), 'VIC');
        assert.ok(await data('caption'));
        await choose(example, 'state', 'Queens', 'Queensland');
        await example.getByText('Current value does not fit condition.', {exact: true}).waitFor();
        assert.equal(await data('customer'), id);
        await example.getByRole('checkbox').click();
        await example.getByText('Current value does not fit condition.', {exact: true}).waitFor({state: 'hidden'});
        assert.equal(await data('customer'), id);
        await example.locator('#state-caption .toggle').click();
        await example.getByRole('option', {name: 'Code', exact: true}).click();
        await expect(example.locator('#state input')).toHaveValue('QLD');
        assert.equal(await data('state'), 'QLD');

        const free = example.locator('#suggestion input');
        await free.fill('Locally typed text for this session');
        await free.press('Enter');
        assert.equal(await data('free_name'), 'Locally typed text for this session');
        await free.fill('a');
        await example.getByRole('option').first().click();
        assert.ok(await data('free_name'));
        assert.notEqual(await data('free_name'), 'Locally typed text for this session');
        assert.ok(await data('free_suburb'), 'the selected suggestion copied its locality');

        const preview = catalogue.locator('#preview-base-asqueel-01');
        await preview.getByRole('tab', {name: 'Code', exact: true}).click();
        const code = preview.locator('#code-tabs-base-asqueel-01');
        await code.getByRole('tab', {name: host, selected: true}).waitFor();
        for (const [name, extension] of Object.entries(extensions)) {
            await code.getByRole('tab', {name, exact: true}).click();
            const main = '01-state_customers.' + extension;
            for (const file of name === 'Rust' ? [main, 'database.rs', 'db_select.rs'] : [main]) {
                if (name === 'Rust') await code.getByRole('tab', {name: file, exact: true}).click();
                const text = name === host && file === main
                    ? await code.locator('gramlot-code-mirror:visible').evaluate(async el => {
                        await el.ready;
                        return el.editor.view.state.doc.toString();
                    })
                    : await code.locator('pre:visible code').textContent();
                const path = file === main ? file : '../../../base/' + file;
                assert.equal(text, await readFile(new URL(path, source), 'utf8'));
            }
        }
        assert.deepEqual(errors, []);
        console.log(host, 'native selectors, projections, hard and weak conditions, free text and all three sources with their helper files passed');
    } finally {
        await page.close();
    }
}

const targets = process.argv.slice(2);
assert(targets.length, 'Pass a language=origin pair for each host.');
const browser = await chromium.launch();
try {
    for (const target of targets) {
        const [language, origin] = target.split('=');
        assert(Object.hasOwn(extensions, language));
        await verify(browser, language, origin);
    }
} finally {
    await browser.close();
}
