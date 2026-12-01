// Exercise the selector and the confirmed record RPC through the Advanced catalogue.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const origins = process.argv.slice(2);
assert.ok(origins.length, 'Pass one or more gallery origins.');
const browser = await chromium.launch({executablePath: process.env.CHROME});
try {
    for (const origin of origins) {
        const page = await browser.newPage();
        try {
            let reads = 0;
            const countRead = payload => {
                if (payload && /"name"\s*:\s*"load_customer"/.test(payload)) reads++;
            };
            page.on('websocket', socket => socket.on('framesent', frame => countRead(frame.payload)));
            page.on('request', request => {
                if (request.method() === 'POST' && new URL(request.url()).pathname.endsWith('/rpc')) {
                    countRead(request.postData());
                }
            });
            await page.goto(new URL('/advanced_gallery/', origin).href);
            const catalogue = page.frameLocator('#catalogue-advanced_gallery');
            await catalogue.getByRole('searchbox').fill('Customer record');
            await catalogue.locator('[role=treeitem][data-path$="base-asqueel-06"] > .row').click();
            const example = catalogue.frameLocator('#frame-base-asqueel-06');
            const selector = example.getByRole('combobox', {name: 'Customer', exact: true});
            const load = example.getByRole('button', {name: 'Load customer'});
            await load.waitFor();
            assert.equal(await load.isEnabled(), false);
            await selector.click();
            await selector.press('ArrowDown');
            const options = example.getByRole('option').filter({hasNotText: /^Clear selection$/i});
            await options.nth(1).waitFor();
            const [first, second] = (await options.allTextContents()).slice(0, 2);
            assert.notEqual(first, second);
            await options.first().click();
            const record = example.locator('#record-name');
            for (const [name, previous, expectedReads] of [[first, '', 0], [second, first, 1]]) {
                if (expectedReads) {
                    await selector.fill(name);
                    await example.getByRole('option', {name, exact: true}).click();
                }
                for (const action of ['Cancel', 'Confirm']) {
                    await load.click();
                    const dialog = example.getByRole('dialog', {name: 'Load ' + name, exact: true});
                    await dialog.getByText('Read the customer record for ' + name + '?', {exact:true}).waitFor();
                    assert.equal(await dialog.getByRole('textbox').count(), 0);
                    assert.equal(reads, expectedReads);
                    await dialog.getByRole('button', {name: action}).click();
                    await dialog.waitFor({state: 'hidden'});
                    if (action === 'Cancel') {
                        assert.equal(reads, expectedReads);
                        assert.equal((await record.textContent()).trim(), previous);
                    }
                }
                await record.filter({hasText: name}).waitFor();
                assert.equal((await record.textContent()).trim(), name);
                assert.equal(reads, expectedReads + 1);
            }
            console.log(origin, 'confirmed customer record passed');
        } finally {
            await page.close();
        }
    }
} finally {
    await browser.close();
}
