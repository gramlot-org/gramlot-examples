// Pass the origins of the Python and JavaScript gallery sites.
import assert from 'node:assert/strict';
import {chromium, webkit} from 'playwright';

const origins = process.argv.slice(2);
assert.equal(origins.length, 2, 'Pass Python and JavaScript gallery origins');
for (const engine of [chromium, webkit]) {
    const browser = await engine.launch();
    try {
        for (const origin of origins) {
            const page = await browser.newPage({viewport:{width:1280, height:850}, colorScheme:'light'});
            page.setDefaultTimeout(10000);
            const errors = [];
            page.on('pageerror', error => errors.push(error.message));
            await page.goto(new URL('/', origin).href);
            await page.getByRole('button', {name:'Advanced', exact:true}).click();
            const gallery = page.frameLocator('iframe[src*="advanced_gallery"]');
            await gallery.getByRole('treeitem', {name:'OptionsPane'}).click();
            const lesson = gallery.frameLocator('iframe[src*="01_options_pane"]');
            const gear = lesson.getByRole('button', {name:'Settings', exact:true});
            const details = lesson.getByRole('button', {name:'Details', exact:true});
            assert.ok((await gear.boundingBox()).x < (await details.boundingBox()).x);
            await gear.click();
            const nav = lesson.getByRole('navigation', {name:'Settings'});
            const region = name => lesson.getByRole('region', {name, exact:true});
            const field = name => region(name).locator('input').first();
            await field('General').fill('Morgan');
            assert.ok((await nav.boundingBox()).x < (await region('General').boundingBox()).x);
            await nav.getByRole('treeitem', {name:'General'}).focus();
            await page.keyboard.press('ArrowDown');
            assert.equal(await nav.locator('[role=treeitem]:focus-visible').count(), 1);
            await page.keyboard.press('ArrowRight');
            await page.keyboard.press('ArrowRight');
            await page.keyboard.press('Enter');
            await field('Proxy').fill('proxy.example.org');
            await nav.getByText('General', {exact:true}).click();
            assert.equal(await field('General').inputValue(), 'Morgan');
            await nav.getByText('LLM', {exact:true}).click();
            await field('LLM').fill('Demo');
            await nav.getByText('Repository', {exact:true}).click();
            await field('Repository').fill('release');
            await nav.getByText('Appearance', {exact:true}).click();
            const scheme = region('Appearance').locator('#index-theme');
            for (const mode of ['Light', 'Dark']) {
                await scheme.locator('input').fill(mode);
                await scheme.getByRole('option', {name:mode, exact:true}).click();
                await lesson.locator('html[data-theme="' + mode.toLowerCase() + '"]').waitFor();
            }
            await page.setViewportSize({width:580, height:850});
            const deadline = Date.now() + 5000;
            while ((await nav.boundingBox()).y >= (await region('Appearance').boundingBox()).y) {
                assert.ok(Date.now() < deadline, 'Navigation must move above the editor');
                await page.waitForTimeout(50);
            }
            await page.setViewportSize({width:1280, height:850});
            await gear.click();
            await details.click();
            await lesson.getByRole('group',{name:'Proxy host'}).getByText('proxy.example.org', {exact:true}).waitFor();
            await lesson.getByText('Morgan', {exact:true}).waitFor();
            await lesson.getByRole('tab', {name:'Explanation'}).click();
            await lesson.getByText('How selection works', {exact:true}).waitFor();
            await lesson.getByRole('tab', {name:'Code', exact:true}).click();
            for (const language of ['Python', 'JavaScript', 'Logic']) {
                await lesson.getByRole('tab', {name:language, exact:true}).click();
                await lesson.locator('.cm-content:visible').getByText(language === 'Logic' ? 'IndexLogic' : 'OptionsPane').first().waitFor();
            }
            assert.deepEqual(errors, []);
            await page.close();
            console.log(engine.name(), origin, 'passed');
        }
    } finally { await browser.close(); }
}
