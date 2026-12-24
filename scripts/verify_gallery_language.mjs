import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const browser = await chromium.launch({executablePath:process.env.CHROME});
try {
    for (const origin of process.argv.slice(2)) {
        const page = await browser.newPage({locale:'en-US', viewport:{width:1407, height:820}});
        page.setDefaultTimeout(12000);
        try {
            await page.goto(new URL('/', origin).href);
            const bar = page.locator('#multiframe-menubar');
            const gear = bar.locator('#multiframe-settings-button');
            await gear.waitFor();
            for (const position of ['beside', 'below', 'auto', 'tooltip']) {
                await page.evaluate(value => gramlot.data.setItem('multiframe.style.labelPosition', value), position);
                await gear.locator('button[aria-label="Settings"]').waitFor();
                assert.equal(await gear.locator('.menu-caption').textContent(), '', position);
                assert.ok(await gear.locator('.icon').isVisible(), position);
            }
            await gear.click();
            await page.locator('#multiframe-settings').waitFor();
            await gear.click();
            await bar.locator('[aria-label="Language"]').first().click();
            await page.getByText('Italiano', {exact:true}).filter({visible:true}).first().click();
            await page.waitForURL(/lang=it/);
            await bar.locator('#gallery-search input[placeholder="Cerca in tutte le gallerie"]').waitFor();
            assert.equal(await page.locator('html').getAttribute('lang'), 'it');
            await page.goto(new URL('/', origin).href);
            await bar.locator('#gallery-search input[placeholder="Cerca in tutte le gallerie"]').waitFor();
            console.log(origin, 'language selection and icon-only settings passed');
        } finally {
            await page.close();
        }
    }
} finally {
    await browser.close();
}
