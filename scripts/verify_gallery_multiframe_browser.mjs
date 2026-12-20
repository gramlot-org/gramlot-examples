/** Check the hosted five-gallery start page and a short lesson in both schemes. */
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {chromium, webkit} from 'playwright';

const [url, output] = process.argv.slice(2);
if (!url) throw new Error('Pass the gallery site root and optionally a screenshot directory');
if (output) await mkdir(output, {recursive: true});

async function checkSurface(frame, scheme, settings = false) {
    const html = frame.locator('html:not([data-gramlot-loading])');
    await html.waitFor({state:'attached'});
    assert.equal(await html.evaluate(() => matchMedia('(prefers-color-scheme: dark)').matches), scheme === 'dark');
    const result = await frame.locator('body').evaluate(body => {
        const styles = getComputedStyle(body);
        const overflow = [];
        function inspect(root) {
            for (const el of root.querySelectorAll('*')) {
                if (!el.clientHeight || !el.clientWidth) continue;
                if (el.shadowRoot) inspect(el.shadowRoot);
                const css = getComputedStyle(el);
                if (css.visibility === 'hidden') continue;
                for (const [axis, size] of [['Y','Height'], ['X','Width']]) {
                    const extra = el['scroll' + size] - el['client' + size];
                    if (css['overflow' + axis] === 'scroll' ||
                        (extra > 1 && (el === document.scrollingElement || css['overflow' + axis] === 'auto'))) {
                        overflow.push([el.localName, el.id, el.className, axis, extra]);
                    }
                }
            }
        }
        inspect(document);
        return {overflow, background: styles.getPropertyValue('--gramlot-color-bg-container').trim(),
            legacy: styles.getPropertyValue('--md-sys-color-surface').trim()};
    });
    assert.ok(result.background);
    assert.equal(result.legacy, '');
    if (settings) {
        // Style can be taller than the window. Only one vertical scroller is needed.
        assert.ok(result.overflow.length <= 1 && result.overflow.every(row => row[3] === 'Y'),
            JSON.stringify(result.overflow));
    } else assert.deepEqual(result.overflow, []);
    return result.background;
}

async function verify(browser, engine, width) {
    const phone = width === 390;
    const viewport = {width, height:844};
    const context = await browser.newContext({viewport, screen:viewport, isMobile:phone, hasTouch:phone, locale:'en-US'});
    const page = await context.newPage();
    // On macOS WebKit exposes the Mac's physical screen even for a mobile viewport.
    // Model the device screen in all frames, leaving Gramlot's own phone check intact.
    if (engine === 'webkit' && phone) await page.addInitScript(size => {
        for (const [key, value] of Object.entries(size)) Object.defineProperty(screen, key, {value});
    }, viewport);
    page.setDefaultTimeout(45000);
    const errors = [];
    const icons = new Set();
    page.on('request', request => {
        const path = new URL(request.url()).pathname;
        if (path.endsWith('.svg')) icons.add(path);
    });
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()); });
    const capture = async name => {
        if (output) await page.screenshot({path:join(output, engine + '-' + width + '-' + name + '.png')});
    };
    const settings = page.getByRole('button', {name:'Settings', exact:true});
    const base = page.frameLocator('#multiframe-frame_1-iframe');
    const intro = base.frameLocator('#index-index');
    const tree = base.getByRole('tree');
    const tabs = page.getByRole('switch', {name:'Tabs'});
    const galleryTab = page.getByRole('tab', {name:'Base', exact:true});
    async function choose(scheme) {
        await settings.click();
        await page.emulateMedia({colorScheme:scheme.toLowerCase()});
        const dialog = page.getByRole('dialog', {name:'Settings'});
        for (const name of ['General', 'Style', 'Widgets']) {
            await page.getByRole('tab', {name, exact:true}).click();
            await page.getByRole('tabpanel', {name, exact:true}).waitFor();
            await checkSurface(page, scheme.toLowerCase(), true);
            if (output) await dialog.screenshot({path:join(output, engine + '-' + width + '-' + scheme + '-' + name + '.png')});
        }
        await page.getByRole('tab', {name:'General', exact:true}).click();
        await dialog.getByRole('button',{name:'Close window'}).click();
        await dialog.waitFor({state:'hidden'});
    }
    try {
        await page.goto(url);
        await page.getByRole('button', {name:'Base', exact:true}).click();
        await intro.getByRole('heading', {name:'Base component reference'}).waitFor();
        assert.equal(await base.locator('body').evaluate(() => Math.min(screen.width, screen.height) < 600), phone);
        assert.equal(await page.getByRole('toolbar').count(), 1);
        assert.equal(await base.getByRole('toolbar').count(), 0);
        assert.equal(await base.getByRole('heading').count(), 0);
        assert.equal(await galleryTab.isVisible(), false);
        await tree.waitFor({state:phone ? 'hidden' : 'visible', timeout:5000});
        await settings.click();
        await tabs.waitFor();
        assert.equal(await page.getByRole('combobox', {name:'Theme', exact:true}).count(), 0);
        await tabs.click();
        await galleryTab.waitFor();
        await tabs.click();
        await galleryTab.waitFor({state:'hidden'});
        await page.getByRole('button',{name:'Close window'}).click();
        const colors = new Set();
        for (const scheme of ['Light','Dark']) {
            await choose(scheme);
            for (const surface of [page, base, intro]) {
                colors.add(await checkSurface(surface, scheme.toLowerCase()));
            }
            await capture(scheme + '-Base');
        }
        assert.equal(colors.size, 2);
        if (!phone) await base.getByRole('button', {name:'Close left region'}).click();
        await base.getByRole('button', {name:'Open left region'}).click();
        const search = base.getByRole('searchbox');
        await search.fill('Hello, Gramlot!');
        const leaf = base.getByText('Hello, Gramlot!', {exact:true});
        await leaf.waitFor();
        await capture('Navigation');
        await leaf.click();
        const lesson = base.frameLocator('iframe[title="Hello, Gramlot!"]');
        const example = lesson.getByRole('tab', {name:'Example', exact:true});
        await example.waitFor();
        const banner = lesson.getByRole('banner');
        await banner.getByRole('button', {name:'Inspector'}).waitFor();
        assert.equal(await banner.getByRole('heading', {name:'Hello, Gramlot!', exact:true}).count(), 1);
        const direct = await page.context().newPage();
        try {
            const src = await base.locator('iframe[title="Hello, Gramlot!"]').evaluate(frame => frame.src);
            await direct.goto(src);
            await direct.getByRole('banner').getByRole('heading', {name:'Hello, Gramlot!', exact:true}).waitFor();
        } finally { await direct.close(); }
        await tree.waitFor({state:phone ? 'hidden' : 'visible', timeout:5000});
        await base.getByRole('tab', {name:'Hello, Gramlot!'}).waitFor();
        for (const scheme of ['Dark','Light']) {
            if (scheme === 'Light') await choose(scheme);
            for (const surface of [page, base, lesson]) await checkSurface(surface, scheme.toLowerCase());
            await capture(scheme + '-Lesson');
        }
        for (const name of ['Description','Code','Example']) {
            await lesson.getByRole('tab', {name, exact:true}).click();
            await lesson.getByRole('tab', {name, exact:true, selected:true}).waitFor();
        }
        for (const icon of ['play', 'home', 'chart', 'code', 'layers', 'search', 'settings']) {
            assert.ok(icons.has('/themes/gramlot-index/phosphor/' + icon + '.svg'), icon);
        }
        assert.deepEqual(errors, []);
        console.log(engine, width, 'passed');
    } catch (error) {
        await capture('failure');
        console.error(engine, width, errors, error.message);
        throw error;
    } finally { await page.context().close(); }
}

for (const engine of [chromium, webkit]) {
    const browser = await engine.launch();
    try {
        for (const width of [1280,390]) await verify(browser, engine.name(), width);
    } finally { await browser.close(); }
}
