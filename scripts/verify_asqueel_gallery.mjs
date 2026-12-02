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
            await page.goto(new URL('/advanced_gallery/', origin).href);
            const catalogue = page.frameLocator('#catalogue-advanced_gallery');
            const lesson = 'asqueel-relations-01';
            await catalogue.getByRole('searchbox').fill('Follow invoice relations');
            await catalogue.locator('[role=treeitem][data-path$="' + lesson + '"] > .row').click();
            const example = catalogue.frameLocator('#frame-single');
            const count = example.locator('#invoice-relations-count');
            await count.filter({hasText:/Invoice lines shown: 0$/}).waitFor();
            const customer = example.getByRole('combobox', {name:'Customer', exact:true});
            await customer.click();
            await customer.press('ArrowDown');
            await example.getByRole('option').filter({hasNotText:/^Clear selection$/i}).first().click();
            await count.filter({hasText:/Invoice lines shown: [1-9]\d*$/}).waitFor();
            const grid = example.locator('#invoice-relations-grid');
            const {rows, product} = await grid.evaluate(element => {
                const data = element.ownerDocument.defaultView.gramlot.data;
                const rows = data.getItem('relations.selection.rows').getNodes();
                return {rows:rows.length, product:rows[0].attr.product_code};
            });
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
