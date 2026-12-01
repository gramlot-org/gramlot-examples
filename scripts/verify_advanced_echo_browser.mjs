// Run against each gallery host. Only the provider-independent echo lesson is used.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const hosts = process.argv.slice(2);
if (!hosts.length) throw new Error('Pass the base URL of at least one running gallery.');
const browser = await chromium.launch({executablePath: process.env.CHROME});
try {
    for (const base of hosts) {
        const page = await browser.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        const url = new URL('/advanced_gallery/pages/92-chat/01-echo', base);
        const response = await page.goto(url.href);
        assert.equal(response.status(), 200, url.href);
        const example = page.getByRole('button', {name: 'Source example'});
        const status = page.locator('.gramlot-chat-status');
        await status.waitFor({state:'attached'});
        await status.evaluate(el => {
            window.chatFeedback = [];
            new MutationObserver(() => {
                const value = el.textContent;
                if (value && window.chatFeedback.at(-1) !== value) window.chatFeedback.push(value);
            }).observe(el, {childList:true, subtree:true, characterData:true});
        });
        await example.click();
        const orders = page.locator('article[data-role="assistant"] .order-panel');
        const first = orders.nth(0);
        await first.getByRole('tab', {name: 'Summary'}).click();
        await first.getByText('35.69', {exact: true}).waitFor();
        const feedback = await page.evaluate(() => window.chatFeedback.filter(s => s !== 'Sending to the server…'));
        assert.deepEqual(feedback, ['Processing your 7 character message…', 'Working on it…', 'Finishing…']);
        assert.match(await first.innerText(), /Rows\s+3\s+Total\s+29\.25/);
        await first.getByRole('button', {name: 'Confirm', exact: true}).click();
        await example.click();
        const second = orders.nth(1);
        await second.getByRole('tab', {name: 'Summary'}).click();
        assert.ok(await first.getByRole('button', {name: 'Confirm', exact: true}).isDisabled());
        assert.ok(await second.getByRole('button', {name: 'Confirm', exact: true}).isEnabled());
        await page.getByRole('button', {name: 'New conversation'}).click();
        await orders.first().waitFor({state: 'detached'});
        assert.deepEqual(errors, []);
        console.log(`${url.origin} passed live feedback, interactive orders, independent state and reset.`);
        await page.close();
    }
} finally {
    await browser.close();
}
