// Run against a gallery host with access to the configured chart libraries.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const hosts = process.argv.slice(2);
if (!hosts.length) throw new Error('Pass the base URL of a running gallery.');
const browser = await chromium.launch({executablePath: process.env.CHROME});
try {
    for (const host of hosts) {
        const page = await browser.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        const base = new URL('/advanced_gallery/10-realtime/', host);
        const get = key => page.evaluate(k => gramlot.data.getItem('lab.' + k), key);
        const set = (key, value) => page.evaluate(([k, v]) => gramlot.data.setItem('lab.' + k, v), [key, value]);
        const ready = scope => scope.locator('.lab-result canvas').waitFor();
        await page.goto(new URL('signal_lab?wrapper=data', base).href);
        await ready(page);

        // A change to Data alone must update the result without touching a control.
        await set('b.params.wave', 'sine');
        await set('b.params.frequency', 3);
        await set('b.params.amplitude', 0.8);
        await set('b.params.phase', 180);
        assert.equal(await get('result.peak'), '0.000');
        await set('b.params.phase', 0);
        assert.equal(await get('result.peak'), '1.600');

        const bar = page.locator('.lab-bar select');
        for (const [count, operation, rate] of [[4, 'product', 512], [3, 'difference', 128],
                                               [1, 'mean', 64], [2, 'sum', 256]]) {
            await bar.nth(0).selectOption(String(count));
            await bar.nth(1).selectOption(operation);
            await bar.nth(2).selectOption(String(rate));
            assert.equal(await page.locator('.lab-sources canvas:visible').count(), count);
            const inputs = await Promise.all([...'abcd'].slice(0, count).map(id => get(id + '.samples')));
            const samples = await get('result.samples');
            assert.equal(samples.length, rate);
            samples.forEach((sample, i) => {
                const mixed = inputs.map(values => values[i]).reduce((a, b) =>
                    operation === 'product' ? a * b : operation === 'difference' ? a - b : a + b);
                assert.equal(sample, operation === 'mean' ? mixed / count : mixed);
            });
        }
        const overlay = page.locator('.lab-sources .u-over').first();
        const cursor = page.locator('.lab-result .u-cursor-x');
        const position = async x => {
            await overlay.hover({position: {x, y: 30}});
            return cursor.evaluate(async el => {
                await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
                return el.style.transform;
            });
        };
        const first = await position(40);
        assert.match(first, /^translate\(\d+px/);
        assert.notEqual(await position(120), first);

        await set('a.params.noise', 0.2);
        const saved = await get('result.samples');
        await page.getByRole('button', {name: 'Save', exact: true}).click();
        await page.reload();
        await ready(page);
        await page.getByRole('button', {name: 'Restore', exact: true}).click();
        assert.deepEqual(await get('result.samples'), saved);
        await set('running', true);
        await page.waitForFunction(() => gramlot.data.getItem('lab.offset') > 0);
        await set('running', false);
        const paused = await get('offset');
        await page.waitForTimeout(250);
        assert.equal(await get('offset'), paused);

        await page.goto(new URL('signal_console?wrapper=data', base).href);
        await ready(page.frameLocator('#instrument'));
        const child = page.frames().find(frame => new URL(frame.url()).pathname.endsWith('/signal_lab'));
        await page.locator('select').first().selectOption('product');
        await page.locator('input[type=range]').first().press('ArrowRight');
        await child.waitForFunction(() => gramlot.data.getItem('lab.a.params.frequency') === 6 &&
            gramlot.data.getItem('lab.mix.operation') === 'product');
        const peak = await child.evaluate(() => gramlot.data.getItem('lab.result.peak'));
        await page.waitForFunction(value => gramlot.data.getItem('lab.readback') === value, peak);
        assert.deepEqual(errors, []);
        await page.close();
        console.log('Signal laboratory and remote passed on', host);
    }
} finally {
    await browser.close();
}
