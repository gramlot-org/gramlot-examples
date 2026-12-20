// Pass the origins of gallery servers with a read-only invoice database.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const origins = process.argv.slice(2);
assert.ok(origins.length, 'Pass at least one gallery origin');
const browser = await chromium.launch({executablePath: process.env.CHROME});

async function check(origin, touch) {
    const page = await browser.newPage({hasTouch:touch, isMobile:touch,
        viewport:touch ? {width:390,height:844} : {width:1280,height:840}});
    page.setDefaultTimeout(7500);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    try {
        await page.goto(new URL('/asqueel_gallery/89-invoice-relations/03-customer_invoices?wrapper=data,gallery', origin).href);
        const rows = page.getByRole('treeitem');
        await rows.first().waitFor();
        const activate = locator => touch ? locator.tap() : locator.click();
        const roots = await rows.count();
        assert.ok(roots >= 2);
        for (let depth = 0; depth < 3; depth++) {
            const count = await rows.count();
            await activate(rows.nth(depth).getByRole('button', {name:/^Expand /}).first());
            await rows.nth(count).waitFor({state:'attached'});
        }
        assert.match(await rows.nth(3).getAttribute('data-path'), /^c_[^.]+\.i_[^.]+\.r_[^.]+\.p_[^.]+$/);
        assert.equal(await rows.nth(3).getAttribute('aria-expanded'), null);
        const expanded = await rows.count();
        await activate(rows.first().getByRole('button', {name:/^Collapse /}).first());
        await rows.nth(expanded - 1).waitFor({state:'hidden'});
        assert.equal(await rows.count(), roots);
        for (const index of [1, 0]) {
            const parent = rows.nth(index);
            const path = await parent.getAttribute('data-path');
            await activate(parent.getByRole('button', {name:/^Expand /}).first());
            await rows.nth(roots).waitFor({state:'attached'});
            assert.ok((await rows.nth(index + 1).getAttribute('data-path')).startsWith(path + '.i_'));
        }
        assert.deepEqual(errors, []);
        console.log(origin, touch ? 'touch' : 'desktop', 'passed');
    } finally {
        if (errors.length) console.error(errors);
        await page.close();
    }
}

try {
    for (const origin of origins) for (const touch of [false,true]) await check(origin, touch);
} finally {
    await browser.close();
}
