// Exercise tab detachment and retained editors in the multipage workspace.
import assert from 'node:assert/strict';
import {chromium, webkit} from 'playwright';

const site = process.argv[2];
if (!site) throw new Error('Pass the URL of the local Python gallery');
const engine = process.env.BROWSER === 'webkit' ? webkit : chromium;
const browser = await engine.launch(engine === chromium && process.env.CHROME
    ? {executablePath: process.env.CHROME} : {});
const page = await browser.newPage({viewport:{width:1360,height:920}});
page.setDefaultTimeout(12000);
const errors = [];
page.on('pageerror', error => errors.push(error.message));

async function visibleGallery(key) {
    const host = page.locator('iframe[src="/' + key + '/catalogue"]');
    await host.waitFor();
    assert.equal(await page.locator('#gallery-workspace iframe:visible').count(), 1);
    assert.equal(await page.locator('#workspace-rail').count(), 1);
    const gallery = host.contentFrame();
    await gallery.locator('#gallery-navigation-tree').waitFor({state:'attached'});
    assert.equal(await gallery.locator('#gallery-rail').count(), 0);
    assert.equal(await page.locator('#workspace-' + key + ' button').getAttribute('aria-checked'), 'true');
    assert.equal(await page.locator('#workspace-rail > [role=menuitemcheckbox][aria-checked=true]').count(), 1);
    return gallery;
}
async function choose(label) {
    await page.getByRole('button', {name:label, exact:true}).click();
}
async function lesson(gallery, group, key) {
    const tree = gallery.locator('#gallery-navigation-tree');
    const branch = tree.locator('[data-path="'+group+'"]');
    if (await branch.getAttribute('aria-expanded') === 'false') {
        await branch.locator(':scope > .row > button').click();
    }
    await tree.locator('[data-path$=".'+key+'"] > .row').click();
    return gallery.frameLocator('#frame-'+key);
}
try {
    await page.addInitScript(() => {
        localStorage.setItem('gramlot.gallery.settings:' + location.pathname + ':multipage', 'true');
    });
    await page.goto(new URL('/',site).href);
    await visibleGallery('tutorial_gallery');
    await choose('Base');
    const base = await visibleGallery('gallery');
    const heading = base.locator('[data-path="html_svg"]');
    const headingRow = heading.locator(':scope > .row');
    assert(await headingRow.locator('.branch-icon').isVisible());
    assert.equal(await heading.getAttribute('aria-expanded'), 'false');
    assert.equal(await headingRow.locator('.caption').evaluate(el => getComputedStyle(el).textAlign), 'start');
    assert.equal(await headingRow.locator('.caption').evaluate(el => getComputedStyle(el).fontVariantCaps), 'all-small-caps');
    await headingRow.locator('.expander').click();
    await heading.getByRole('button', {name:'Collapse HTML and SVG basics', exact:true}).waitFor();
    const basics = heading.locator('[data-path="html_svg.01-html_basics"]');
    const disclosure = basics.locator(':scope > .row > .expander');
    await disclosure.click();
    const hello = basics.getByText('Hello, Gramlot!', {exact:true});
    await hello.waitFor();
    await disclosure.click();
    await hello.waitFor({state:'hidden'});
    await headingRow.click();
    await base.locator('#index-pages iframe[src*="00-html_svg/00-index"]').first().waitFor();
    assert.equal(await heading.getAttribute('aria-expanded'), 'true');
    const pages = base.locator('#index-pages');
    const onlyTab = pages.getByRole('tab', {name:'HTML and SVG basics', exact:true});
    await onlyTab.waitFor();
    assert.equal(await pages.locator('.panel-tools').count(), 0);
    const titleBox = await onlyTab.boundingBox();
    const grabX = titleBox.x + titleBox.width / 2;
    await page.mouse.move(grabX, titleBox.y + titleBox.height / 2);
    await page.mouse.down();
    await page.mouse.move(grabX, titleBox.y + titleBox.height + 75, {steps:8});
    await page.mouse.up();
    await pages.getByRole('dialog', {name:'HTML and SVG basics'}).getByRole('button', {name:'Close window'}).click();
    await onlyTab.waitFor();
    const outer = await page.locator('#workspace-rail').elementHandle();
    const navigations = [];
    page.on('framenavigated', frame => { if (frame === page.mainFrame()) navigations.push(frame.url()); });
    const controls = await page.locator('#workspace-rail > [id]').evaluateAll(items => items.map(el=>el.id));
    assert.deepEqual(controls, ['workspace-navigation','workspace-tutorial_gallery','workspace-gallery','workspace-chart_gallery','workspace-advanced_gallery','workspace-asqueel_gallery','workspace-book','workspace-inspector','workspace-settings','workspace-logout']);
    assert.equal(await page.locator('#workspace-rail gramlot-menu').count(), 0);
    assert.equal(await page.locator('#gallery-workspace > gramlot-content-pane').count(), 5);
    assert(await page.locator('#workspace-logout button').isDisabled());
    const navigation = page.locator('#workspace-navigation button');
    const header = await base.locator('.gallery-toolbar').boundingBox();
    assert((await navigation.boundingBox()).y >= header.y + header.height);
    assert.equal(await base.locator('#gallery-filter').count(), 0);
    await navigation.click();
    await base.getByRole('searchbox').waitFor({state:'hidden'});
    await navigation.click();
    await base.getByRole('searchbox').waitFor();
    const last = await page.locator('#workspace-logout').boundingBox();
    const tools = await page.locator('#workspace-inspector').boundingBox();
    assert(last.y > 850 && tools.y > 730, JSON.stringify({tools, last}));
    const settings = page.locator('#workspace-settings button');
    const gridSection = base.locator('#gallery-navigation-tree [data-path="grid"]');
    await gridSection.locator(':scope > .row > .expander').click();
    await base.locator('#gallery-navigation-tree [data-path="grid"][aria-expanded="true"]').waitFor();
    assert.equal(await heading.getAttribute('aria-expanded'), 'false');
    await gridSection.locator(':scope > .row > .caption').click();
    const overview = base.locator('#index-pages .gallery-directory-markdown:visible');
    await overview.getByRole('heading', {name:'Choosing a grid'}).waitFor();
    assert.equal(await overview.getByRole('link').count(), 0);
    const position = base.locator('#gallery-toolbar-position');
    await settings.click();
    const collapse = base.locator('#gallery-auto-collapse input');
    assert(await collapse.isChecked());
    await collapse.uncheck();
    await settings.click();
    await headingRow.locator('.expander').click();
    assert.equal(await heading.getAttribute('aria-expanded'), 'true');
    assert.equal(await gridSection.getAttribute('aria-expanded'), 'true');
    await settings.click();
    for (const [label, bottom] of [['Bottom', true], ['Automatic', false]]) {
        await position.locator('.toggle').click();
        await position.getByRole('option', {name:label, exact:true}).click();
        await page.waitForFunction(value => window.gramlot.data.getItem('galleryWorkspace.bottom') === value, bottom);
    }
    await settings.click();
    const grid = await lesson(base,'grid','grid-10');
    const original = await grid.locator('#grid-editing-demo').elementHandle();
    const cell = grid.locator('[data-row="r0"] td[data-field="quantity"]');
    await cell.dblclick();
    const input = grid.locator('gramlot-number-text-box input');
    await input.fill('-');
    await choose('Advanced');
    const advanced = await visibleGallery('advanced_gallery');
    const search = advanced.getByRole('searchbox', {name:'Search examples'});
    await search.fill('Echo');
    await advanced.locator('[data-path$=".chat-01"] > .row').waitFor();
    await advanced.getByRole('button', {name:'Clear search'}).click();
    assert.equal(await search.inputValue(), '');
    const section = advanced.locator('[data-path="server-demos"] > .row .caption');
    assert.equal(await section.evaluate(el => getComputedStyle(el).fontVariantCaps), 'all-small-caps');
    const chat = await lesson(advanced,'server-demos','chat-01');
    await chat.locator('textarea').fill('Bozza Avanzati');
    await choose('Chart');
    const chart = await visibleGallery('chart_gallery');
    await chart.frameLocator('iframe[src*="pages/00-index"]').getByRole('link', {name:'Open the gallery'}).click();
    await visibleGallery('gallery');
    assert(await original.evaluate(el=>el.isConnected));
    if (!await input.isVisible()) await cell.dblclick();
    assert.equal(await input.inputValue(), '-');
    await choose('Advanced');
    await visibleGallery('advanced_gallery');
    assert.equal(await chat.locator('textarea').inputValue(), 'Bozza Avanzati');
    await page.locator('#workspace-inspector button').click();
    await advanced.locator('gramlot-tools-inspector section[aria-label="Gramlot inspector"]').waitFor();
    assert(await outer.evaluate(el => el.isConnected));
    assert.deepEqual(navigations, []);
    await page.setViewportSize({width:390, height:844});
    await page.goto(new URL('/chart_gallery/',site).href);
    await visibleGallery('chart_gallery');
    await page.waitForFunction(() => window.gramlot.data.getItem('galleryWorkspace.bottom') === true);
    const bounds = await page.locator('#workspace-rail').boundingBox();
    assert(bounds.y > 700 && bounds.width > 330, JSON.stringify(bounds));
    await choose('Base');
    const mobile = await visibleGallery('gallery');
    await page.locator('#workspace-navigation button').click();
    await mobile.locator('#gallery-navigation-tree .row').first().waitFor();
    await page.locator('#workspace-navigation button').click();
    await mobile.locator('#gallery-navigation-tree .row').first().waitFor({state:'hidden'});
    await page.locator('#workspace-settings button').click();
    await mobile.locator('#gallery-auto-collapse input').waitFor();
    assert.equal(await mobile.locator('#gallery-auto-collapse input').isChecked(), false);
    await page.locator('#workspace-settings button').click();
    await page.locator('#workspace-inspector button').click();
    await mobile.locator('gramlot-tools-inspector[docked] section[aria-label="Gramlot inspector"]').waitFor();
    assert.deepEqual(errors, []);
    console.log('PASS: single rail, four galleries, retained grid and chat drafts, direct entry');
} finally {
    await browser.close();
}
