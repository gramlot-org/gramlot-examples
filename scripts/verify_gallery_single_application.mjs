/** Run against each hosted gallery origin. All nested pages must use the root PageStore. */
import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const origins = process.argv.slice(2);
assert.ok(origins.length, 'Pass the gallery site roots');
const browser = await chromium.launch({executablePath:process.env.CHROME});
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
        for (const name of ['Base', 'Charts', 'Advanced']) {
            if (name !== 'Base') {
                await page.locator('#gallery-sections').click();
                await page.getByText(name,{exact:true}).filter({visible:true}).first().click();
            }
            const section = page.frameLocator('iframe[title="' + name + '"]');
            await section.getByRole('searchbox').waitFor();
        }
        const advanced = page.frameLocator('iframe[title="Advanced"]');
        const title = 'Two-way binding with a Bag';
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
        await page.locator('#gallery-sections').click();
        await page.getByText('Base',{exact:true}).filter({visible:true}).first().click();
        const base = page.frameLocator('iframe[title="Base"]');
        const rpcTitle = 'Recalculating when a value changes';
        await base.getByRole('searchbox').fill(rpcTitle);
        await base.getByText(rpcTitle, {exact:true}).click();
        const rpc = base.frameLocator('iframe[title="' + rpcTitle + '"]');
        const units = rpc.locator('#quantity input');
        await units.click();
        await units.press('ControlOrMeta+a');
        await units.pressSequentially('12');
        await units.blur();
        await rpc.locator('#status').filter({hasText:'Answered 96 for 12'}).waitFor();
        assert.equal(Number(await rpc.locator('#total').textContent()), 96);
        assert.deepEqual(sockets, ['/gramlot/store']);
        assert.deepEqual(errors, []);
        for (const frame of page.frames()) {
            assert.equal(await frame.getByText('PageStore channel failed', {exact:true}).count(), 0);
        }
        console.log(origin, 'one WebSocket, quantity 2 to 4, total 25 to 50, RPC 12 to 96');
        await page.close();
    }
} finally {
    await browser.close();
}
