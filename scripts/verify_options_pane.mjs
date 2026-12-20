// Pass the origins of the Python and JavaScript gallery sites.
import assert from 'node:assert/strict';
import {chromium, webkit} from 'playwright';

const origins = process.argv.slice(2);
assert.equal(origins.length, 2, 'Pass Python and JavaScript gallery origins');
for (const engine of process.env.CHROME ? [chromium] : [chromium, webkit]) {
    const browser = await engine.launch({executablePath:process.env.CHROME});
    try {
        for (const origin of origins) {
            const page = await browser.newPage({ignoreHTTPSErrors:true, viewport:{width:1280, height:850}, colorScheme:'light'});
            page.setDefaultTimeout(10000);
            const errors = [];
            page.on('pageerror', error => errors.push(error.message));
            await page.goto(new URL('/advanced_gallery/94-workspace/01_options_pane?wrapper=data,gallery', origin).href);
            const lesson = page;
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
            assert.deepEqual((await region('Appearance').getByRole('tab').allTextContents()).map(s=>s.trim()),
                ['Theme','Style','Widgets']);
            const scheme = region('Appearance').locator('#index-theme');
            for (const mode of ['Light', 'Dark']) {
                await scheme.locator('input').fill(mode);
                await scheme.getByRole('option', {name:mode, exact:true}).click();
                await lesson.locator('html[data-theme="' + mode.toLowerCase() + '"]').waitFor();
            }
            await page.setViewportSize({width:390, height:850});
            const deadline = Date.now() + 5000;
            while ((await nav.boundingBox()).y >= (await region('Appearance').boundingBox()).y) {
                assert.ok(Date.now() < deadline, 'Navigation must move above the editor');
                await page.waitForTimeout(50);
            }
            await page.setViewportSize({width:1280, height:850});
            await gear.click();
            await details.click();
            await lesson.getByRole('group',{name:'Proxy host'}).getByText('proxy.example.org', {exact:true}).waitFor();
            const preview = lesson.getByRole('navigation',{name:'Connection details'});
            assert.deepEqual((await preview.getByRole('treeitem').allTextContents()).map(s=>s.trim()),['Connection','Branch']);
            await preview.getByText('Branch',{exact:true}).click();
            await region('Branch').getByText('release',{exact:true}).waitFor();
            await lesson.getByText('Morgan', {exact:true}).waitFor();
            await lesson.getByRole('tab', {name:'Description'}).click();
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
