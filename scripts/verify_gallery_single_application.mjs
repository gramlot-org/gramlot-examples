/** Run against each hosted gallery origin. All nested pages must use the root PageStore. */
import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const origins = process.argv.slice(2);
assert.ok(origins.length, 'Pass the gallery site roots');
const browser = await chromium.launch();
try {
    for (const origin of origins) {
        const page = await browser.newPage({viewport: {width: 1280, height: 900}});
        const sockets = [], errors = [];
        page.on('websocket', socket => {
            sockets.push(new URL(socket.url()).pathname);
            socket.on('socketerror', message => errors.push(message));
        });
        page.on('pageerror', error => errors.push(error.message));
        page.setDefaultTimeout(15000);
        await page.goto(origin);
        for (const name of ['Tutorial', 'Base', 'Advanced']) {
            await page.getByRole('button', {name, exact:true}).click();
            const section = page.frameLocator('iframe[title="' + name + '"]');
            await section.getByRole('searchbox').waitFor();
        }
        const advanced = page.frameLocator('iframe[title="Advanced"]');
        const title = 'Bidirectional Bag binding';
        await advanced.getByRole('searchbox').fill(title);
        await advanced.getByText(title, {exact:true}).click();
        const lesson = advanced.frameLocator('iframe[title="' + title + '"]');
        await lesson.locator('#total').filter({hasText:'25'}).waitFor();
        const quantity = lesson.locator('#quantity input');
        await quantity.click();
        await quantity.press('ControlOrMeta+a');
        await quantity.pressSequentially('4');
        await quantity.blur();
        await lesson.locator('#total').filter({hasText:'50'}).waitFor();
        assert.equal(await lesson.locator('#mirror-quantity input').inputValue(), '4');
        assert.equal(Number(await lesson.locator('#total').textContent()), 50);
        assert.deepEqual(sockets, ['/gramlot/store']);
        assert.deepEqual(errors, []);
        for (const frame of page.frames()) {
            assert.equal(await frame.getByText('PageStore channel failed', {exact:true}).count(), 0);
        }
        console.log(origin, 'one WebSocket, quantity 2 to 4, total 25 to 50');
        await page.close();
    }
} finally {
    await browser.close();
}
