// Exercise both native trees through the workspace and compare the branches users see.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const origins = process.argv.slice(2);
assert.ok(origins.length, 'Pass at least one gallery origin.');
const top = tree => tree.locator('[role=tree] > ul > [role=treeitem][data-path]');
const children = row => row.locator(':scope > [role=group] > [role=treeitem][data-path]');

async function openTree(catalogue, key, title, id) {
    await catalogue.getByRole('searchbox').fill(title);
    await catalogue.locator('[role=treeitem][data-path$="' + key + '"] > .row').click();
    return catalogue.frameLocator('#frame-single').locator('#' + id);
}

async function rowsAt(level) {
    await level.first().waitFor();
    return level.evaluateAll(items => items.map(item => ({
        path:item.dataset.path,
        caption:item.querySelector(':scope > .row > .caption').textContent,
        badge:item.querySelector(':scope > .row > .badge')?.textContent ?? '',
        branch:item.hasAttribute('aria-expanded'),
    })));
}

async function expand(row) {
    assert.equal(await row.getAttribute('aria-expanded'), 'false');
    await row.locator(':scope > .row > .expander').click();
    return children(row);
}

async function modelBranch(tree) {
    let level = top(tree);
    const snapshots = [await rowsAt(level)];
    for (const suffix of ['invoice_customer_id', 'invoice_row_invoice_id', '@product_id']) {
        const entries = snapshots.at(-1);
        const index = entries.findIndex(item => item.branch && item.path.endsWith(suffix));
        assert.ok(index >= 0, 'Missing model branch ' + suffix);
        level = await expand(level.nth(index));
        snapshots.push(await rowsAt(level));
    }
    assert.ok(snapshots.at(-1).some(item => item.path.endsWith('.description') && !item.branch));
    return snapshots;
}

async function recordBranch(tree) {
    let level = top(tree);
    const snapshots = [await rowsAt(level)];
    assert.equal(snapshots[0].length, 25);
    for (const prefix of ['c_', 'i_', 'r_']) {
        const first = level.first();
        const key = (await first.getAttribute('data-path')).split('.').at(-1);
        assert.ok(key.startsWith(prefix), 'Expected ' + prefix + ' branch');
        level = await expand(first);
        snapshots.push(await rowsAt(level));
    }
    assert.ok(snapshots.at(-1).every(item => item.path.split('.').at(-1).startsWith('p_') && !item.branch));
    return snapshots;
}

const browser = await chromium.launch({executablePath:process.env.CHROME});
try {
    let reference;
    for (const origin of origins) {
        const page = await browser.newPage({viewport:{width:1440, height:900}});
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        try {
            await page.goto(new URL('/advanced_gallery/', origin).href);
            const catalogue = page.frameLocator('#catalogue-advanced_gallery');
            const model = await openTree(catalogue, 'asqueel-relations-02', 'Explore the invoice model', 'invoice-model-tree');
            const schema = await modelBranch(model);
            const modelPage = catalogue.frameLocator('#frame-single');
            const names = modelPage.getByText('Internal names', {exact:true});
            await names.click();
            const customerName = model.locator('[data-path="account_name"] > .row');
            await customerName.getByText('account_name', {exact:true}).waitFor();
            await names.click();
            await customerName.hover();
            await model.getByTitle('Inspect attributes', {exact:true}).click();
            const inspector = modelPage.getByRole('dialog', {name:'Attributes'});
            await inspector.getByRole('rowheader', {name:'fieldpath', exact:true}).waitFor();
            await inspector.getByRole('button', {name:'Close'}).click();
            await customerName.hover();
            await model.getByTitle('Add favorite', {exact:true}).click();
            await model.getByRole('button', {name:'Expand Favorites'}).click();
            await model.locator('[data-favorite-path="account_name"]').waitFor();
            const data = await openTree(catalogue, 'asqueel-relations-03', 'Browse customer invoices', 'customer-invoices-tree');
            const records = await recordBranch(data);
            assert.deepEqual(errors, []);
            if (reference) {
                assert.deepEqual(schema, reference.schema, 'Model paths, captions, badges and order');
                assert.deepEqual(records, reference.records, 'Record paths, captions and order');
            } else {
                reference = {schema, records};
            }
            console.log(origin, 'model and customer invoice trees passed');
        } finally {
            await page.close();
        }
    }
} finally {
    await browser.close();
}
