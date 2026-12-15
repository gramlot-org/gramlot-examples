import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {readFileSync} from 'node:fs';

const target = process.argv[2] || '18095';
const origin = target.startsWith('http') ? target : 'http://127.0.0.1:' + target;
const catalog = JSON.parse(readFileSync(new URL('../deploy/galleries/public-module/mobile_application/catalog.json', import.meta.url)));
const mount = '/mobile-application/';
const browser = await chromium.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try {
    const page = await browser.newPage();
    page.setDefaultTimeout(12000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const index = await page.goto(origin + mount);
    assert.equal(index.status(), 200);
    await page.locator('h1').first().waitFor();
    const links = await page.locator('a[href]').evaluateAll(nodes => nodes.map(node => new URL(node.href).pathname));
    for (const entry of catalog.entries) {
        const path = mount + entry.path;
        assert.equal(links.includes(path), !entry.requires.length, path);
        if (entry.requires.length) {
            assert.equal((await page.request.get(origin + path)).status(), 404, path);
            continue;
        }
        const response = await page.goto(origin + path);
        assert.equal(response.status(), 200, path);
        await page.locator('h1').first().waitFor({state:'visible'});
        const back = page.getByRole('link', {name:'All examples'}).first();
        const target = await back.evaluate(link => new URL(link.href).pathname);
        assert.equal((await page.request.get(origin + target)).status(), 200, entry.id);
        assert.deepEqual(errors, [], entry.id);
        console.log(entry.id, 'passed');
        await page.evaluate(() => gramlot.dispose());
    }
} finally {
    await browser.close();
}
