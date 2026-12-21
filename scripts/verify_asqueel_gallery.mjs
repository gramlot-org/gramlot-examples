import {lookup, openVariant} from './hosted-guide.mjs';
// Verify the customer-to-invoice path through the hosted gallery and real database selector.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const origins = process.argv.slice(2);
assert.ok(origins.length, 'Pass one or more gallery origins.');
const browser = await chromium.launch({executablePath:process.env.CHROME});
try {
    for (const origin of origins) {
        const page = await browser.newPage({viewport:{width:1440, height:900}});
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        try {
            const key = 'asqueel-relations-01';
            await page.goto(new URL('/'+lookup(key).section.mount+'/', origin).href);
            // The first customer in the unfiltered selector may have no invoices.
            const treeLesson = await openVariant(page, 'asqueel-relations-03');
            const tree = treeLesson.locator('#customer-invoices-tree');
            const root = tree.getByRole('treeitem').first();
            const customerId = (await root.getAttribute('data-path')).slice(2);
            const caption = await root.locator(':scope > .row > .caption').innerText();
            await root.locator(':scope > .row > .expander').click();
            const invoice = root.getByRole('treeitem').first();
            await invoice.locator(':scope > .row > .expander').click();
            await invoice.locator('[data-path*=".r_"]').first().waitFor();

            const example = await openVariant(page, key);
            const count = example.locator('#invoice-relations-count');
            await count.filter({hasText:/Invoice lines shown: 0$/}).waitFor();
            const customer = example.getByRole('combobox', {name:'Customer', exact:true});
            // Captions are not unique. Check the bound key before validating the rows.
            const choices = example.getByRole('option', {name:caption, exact:true});
            await customer.fill(caption);
            await choices.first().waitFor();
            const matches = await choices.count();
            for (let i = 0; i < matches; i++) {
                if (i) {
                    await customer.fill('');
                    await customer.fill(caption);
                }
                await choices.nth(i).click();
                await customer.press('Tab');
                const id = await customer.evaluate(el => el.ownerDocument.defaultView.gramlot.data.getItem('relations.id'));
                if (id === customerId) break;
            }
            await count.filter({hasText:/Invoice lines shown: [1-9]\d*$/}).waitFor();
            const grid = example.locator('#invoice-relations-grid');
            const {rows, product, selected} = await grid.evaluate(element => {
                const data = element.ownerDocument.defaultView.gramlot.data;
                const rows = data.getItem('relations.selection.rows').getNodes();
                return {selected:data.getItem('relations.id'), rows:rows.length, product:rows[0].attr.product_code};
            });
            assert.equal(selected, customerId);
            assert.ok(rows >= 1 && rows <= 25);
            assert.equal((await count.innerText()).trim(), 'Invoice lines shown: ' + rows);
            await grid.getByText(product, {exact:true}).first().waitFor();
            await customer.click();
            await customer.press('ArrowDown');
            await example.getByRole('option', {name:'Clear selection', exact:true}).click();
            await count.filter({hasText:/Invoice lines shown: 0$/}).waitFor();
            assert.deepEqual(errors, []);
            console.log(origin, 'Asqueel customer selection and related invoice grid passed');
        } finally {
            await page.close();
        }
    }
} finally {
    await browser.close();
}
