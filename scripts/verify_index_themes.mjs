// Run against the combined hosted index with its standard Gallery and Chart routes.
import assert from 'node:assert/strict';
import {chromium, webkit} from 'playwright';

const site = process.argv[2];
if (!site) throw new Error('Usage: node scripts/verify_index_themes.mjs <site URL>');
const engine = process.env.BROWSER === 'webkit' ? webkit : chromium;
const browser = await engine.launch(engine === chromium && process.env.CHROME
    ? {executablePath: process.env.CHROME} : {});
const context = await browser.newContext({viewport: {width: 1530, height: 1010}, colorScheme: 'light'});

const signature = view => view.locator('html').evaluate(html => {
    const style = getComputedStyle(html);
    // Hidden frames may match the phone breakpoint. Compare the profile's invariant spacing token.
    const tokens = ['space-12', 'ink', 'surface', 'action'];
    return [html.dataset.theme ?? 'auto', ...tokens.map(key => style.getPropertyValue('--gramlot-' + key).trim())];
});

async function open(path) {
    const page = await context.newPage();
    await page.goto(new URL(path, site).href);
    await page.waitForFunction(() => window.gramlot?.state === 'started');
    return page;
}

async function setTheme(view, shell, appearance, mode, palette, workspacePage) {
    const settings = workspacePage ? workspacePage.locator('#workspace-settings button') : view.locator('#' + shell + '-settings-button button');
    await settings.click();
    for (const [field, value] of [['appearance', appearance], ['theme', mode], ['palette', palette]]) {
        const control = view.locator('#index-' + field);
        if (await control.locator('input').inputValue() === value) continue;
        await control.locator('.toggle').click();
        await control.getByRole('option', {name: value, exact: true}).click();
    }
    await settings.click();
    const expected = await signature(view);
    assert.equal(expected[0], mode.toLowerCase());
    return expected;
}

async function assertShared(views, expected) {
    const deadline = Date.now() + 10000;
    let actual;
    do {
        actual = await Promise.all(views.map(signature));
        if (actual.every(values => values.every((value, i) => value === expected[i]))) return;
        await new Promise(resolve => setTimeout(resolve, 50));
    } while (Date.now() < deadline);
    for (const [index, view] of views.entries()) {
        const url = await view.locator('html').evaluate(html => html.ownerDocument.URL);
        assert.deepEqual(actual[index], expected, url);
    }
}

try {
    const home = await open('/');
    const galleryTab = await open('/gallery/');
    const chartTab = await open('/chart_gallery/');
    const workspace = await home.locator('#gallery-workspace').count() > 0;
    const route = key => '/' + key + '/' + (workspace ? 'catalogue' : '');
    const view = (page, key) => page.frameLocator('iframe[src="' + route(key) + '"]');
    const gallery = view(home, 'gallery');
    const chart = view(home, 'chart_gallery');
    const choose = async (label, key) => {
        if (workspace) {
            await home.getByRole('button', {name:label, exact:true}).click();
        } else {
            await home.locator('[data-path="' + key + '"] > .row').click();
        }
    };
    if (workspace) await choose('Base', 'gallery');
    const tree = gallery.locator('#gallery-navigation-tree');
    const gridSection = tree.locator('[data-path="grid"]');
    if (await gridSection.getAttribute('aria-expanded') !== 'true') {
        await gridSection.locator(':scope > .row > button').click();
    }
    await tree.locator('[data-path="grid.grid-10"] > .row').click();
    const lesson = gallery.frameLocator('#frame-single');
    const grid = lesson.locator('#grid-editing-demo');
    const cell = grid.locator('[data-row="r0"] td[data-field="quantity"]');
    const input = grid.locator('gramlot-number-text-box input');
    await cell.dblclick();
    await input.fill('-');
    const original = await lesson.locator('html').elementHandle();

    if (workspace) {
        await choose('Advanced', 'advanced_gallery');
        await choose('Chart', 'chart_gallery');
    } else {
        await choose('Chart', 'chart_gallery');
    }
    const chartIntro = chart.frameLocator('iframe[src*="pages/00-index"]').first();
    const views = [home, gallery, lesson, chart, chartIntro, galleryTab, chartTab];
    const independentChart = workspace ? view(chartTab, 'chart_gallery') : chartTab;
    if (workspace) views.push(view(home, 'advanced_gallery'), view(galleryTab, 'gallery'), independentChart);
    await assertShared(views, await setTheme(workspace ? chart : home, workspace ? 'gallery' : 'index',
        'Mimi', 'Dark', 'Sage & green', workspace && home));
    await assertShared(views, await setTheme(chart, 'gallery', 'Joanna', 'Light', 'Warm gray & blue', workspace && home));
    await assertShared(views, await setTheme(independentChart, 'gallery', 'Compact', 'Dark', 'Sage & green', workspace && chartTab));
    await choose('Base', 'gallery');
    const expected = await setTheme(gallery, 'gallery', 'Mela', 'Dark', 'Blue & slate', workspace && home);
    await assertShared(views, expected);
    assert(await original.evaluate(el => el.ownerDocument.defaultView.frameElement.contentDocument === el.ownerDocument));
    if (!await input.isVisible()) await cell.dblclick();
    assert.equal(await input.inputValue(), '-');
    await home.reload();
    await home.waitForFunction(() => window.gramlot?.state === 'started');
    await assertShared([home, gallery], expected);
    console.log('PASS. Gallery and Chart share mode, density and colors across open documents and browser tabs. The grid draft survives.');
} finally {
    await browser.close();
}
