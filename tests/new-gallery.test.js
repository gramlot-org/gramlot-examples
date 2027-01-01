/** The new galleries in JavaScript: the navigation, the index pages, the site and the save of a lesson.
 * Mirror of tests/test_new_gallery.py. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {Bag, GramlotBuilder, IndexPage, MultiFramePage, toTytx} from '@gramlot/gramlot';
import {answerEnvelope} from '@gramlot/gramlot/documents';
import layout from '@gramlot/gramlot/components/layout';
import tree from '@gramlot/gramlot/components/tree';
import inputs from '@gramlot/gramlot/components/inputs';
import editors from '@gramlot/gramlot/components/editors';
import {Application, createSite} from '@gramlot/gramlot-js-server/node';
import {GalleryIndexPage, GalleryPage, catalogNavigation} from '@gramlot/gramlot-examples/gallery';
import {galleryApplicationClass} from '@gramlot/gramlot-examples/gallery/gallery-application.js';
import {applications} from '../src/gramlot_examples/site.js';

const REPOSITORY = fileURLToPath(new URL('..', import.meta.url));
const EXAMPLES = join(REPOSITORY, 'src/gramlot_examples');
const GALLERY_MODULE = pathToFileURL(join(EXAMPLES, 'gallery/index.js')).href;
const GALLERIES = {tutorial_gallery: ['tutorial_gallery', 'Tutorial'], gallery: ['', 'Base'],
    chart_gallery: ['chart_gallery', 'Charts'], asqueel_gallery: ['asqueel_gallery', 'Asqueel'], advanced_gallery: ['advanced_gallery', 'Advanced::[en/gallery-section]'],
    documentation_gallery: ['documentation_gallery', 'Documentation']};

const moduleOf = path => import(pathToFileURL(path).href);
const builderOf = (page = null) => new GramlotBuilder(null, {page, collections: [layout, tree, inputs, editors]});

/** Every node below `bag`, the nodes of the inner Bags included. */
function nodes(bag, found = []) {
    for (const node of bag.getNodes()) {
        found.push(node);
        if (node.value instanceof Bag) nodes(node.value, found);
    }
    return found;
}

/** Open `url` of `site`; return the text, the page id and the cookie of the owner. */
async function opened(site, url) {
    const response = await site.fetch(new Request(`http://test${url}`));
    const text = await response.text();
    assert.equal(response.status, 200, `${url}: ${text.slice(0, 200)}`);
    const {config} = JSON.parse(text.match(/new PageBootstrap\((.*)\)\.run\(\)/s)[1]);
    return {text, config, wrapper: new URL(url, 'http://test').searchParams.get('wrapper'), pageId: config.pageId, cookie: response.headers.getSetCookie()[0].split(';')[0]};
}

/** Call `name` of the page; return the text of the answer. */
async function call(site, gallery, page, contentType, name, params, language) {
    if (contentType === 'source' && name === 'main' && page.wrapper !== null) params = {...params, wrapper: page.wrapper};
    const response = await site.fetch(new Request(`http://test${page.config.rpcUrl}`, {method: 'POST',
        headers: {'content-type': 'application/json', cookie: page.cookie},
        body: toTytx({id: 'r1', pageId: page.pageId, contentType, name, params, ...(language ? {language} : {})})}));
    assert.equal(response.status, 200);
    return response.text();
}

async function lessonSource(site, gallery, path) {
    // Original deep links remain valid after regrouping.
    const catalog = catalogNavigation(join(EXAMPLES, GALLERIES[gallery][0], 'catalog.json'));
    const url = catalog.getNode(path).attr.url;
    const page = await opened(site, `/${gallery}/${url}`);
    const answer = await call(site, gallery, page, 'source', 'main', {});
    // Only the envelope line reports an error: a lesson can have an attribute value "error".
    assert.ok(!('error' in answerEnvelope(answer)), answer.slice(0, 400));
    return answer;
}

/** The titles of the panes of the answer, in the order of the Source. */
const paneTitles = answer => [...answer.matchAll(/title\W+(Example|Description|Code|Python|JavaScript|Rust|Logic|CSS|Data)\b/g)].map(match => match[1]);

/** The tags of the first level of the Source that `write` writes. */
function tags(write) {
    const builder = builderOf();
    write(builder.root);
    return builder.source.getNodes().map(node => node.nodeTag);
}

/** The path of each lesson of `gallery`, from its catalogue. */
function catalogueLessons(gallery = 'gallery') {
    const catalogue = JSON.parse(readFileSync(join(EXAMPLES, GALLERIES[gallery][0], 'catalog.json'), 'utf8'));
    return catalogue.families.flatMap(family => family.examples.map(example => `${family.folder}/${example.folder}`));
}

/** The gallery, the path and the pages folder of each lesson of the site that is a `GalleryPage`. */
async function galleryPages() {
    const found = [];
    for (const [gallery, [folder]] of Object.entries(GALLERIES)) {
        const pages = join(EXAMPLES, folder, 'pages');
        for (const lesson of catalogueLessons(gallery)) {
            if ((await moduleOf(join(pages, `${lesson}.js`))).Page.prototype.wrapperGallery) found.push([gallery, lesson, pages]);
        }
    }
    return found;
}

/** Each file named `name` below `folder`. */
function filesNamed(folder, name, found = []) {
    for (const entry of readdirSync(folder, {withFileTypes: true})) {
        if (entry.isDirectory()) filesNamed(join(folder, entry.name), name, found);
        else if (entry.name === name) found.push(join(folder, entry.name));
    }
    return found.sort();
}

test('the lessons of the trial are gallery pages', async () => {
    for (const lesson of ['tutorial_gallery/pages/01-customer-directory/01-customer_name.js',
        'tutorial_gallery/pages/01-customer-directory/02-addresses.js',
        'pages/03-controllers/01-logic/03-named_logic.js', 'pages/04-rpc/01-server_calls/01-endpoint.js']) {
        const {Page} = await moduleOf(join(EXAMPLES, lesson));
        assert.ok(Page.prototype instanceof GalleryPage, lesson);
        assert.equal(Page.js_auto_requires, '{page}_aux');
    }
});

test('a lesson with no application writes only its main', async () => {
    const {Page} = await moduleOf(join(EXAMPLES, 'tutorial_gallery/pages/01-customer-directory/01-customer_name.js'));
    const lesson = new Page();
    assert.equal(lesson.application, null);
    assert.deepEqual(tags(root => lesson.main(root)), ['formlet']);

});

test('the introduction of each folder is a gallery page', async () => {
    for (const [folder] of Object.values(GALLERIES)) {
        const introductions = filesNamed(join(EXAMPLES, folder, 'pages'), '00-index.js');
        assert.ok(introductions.length, folder);
        for (const introduction of introductions) {
            assert.ok((await moduleOf(introduction)).Page.prototype instanceof GalleryPage, introduction);
        }
    }
});

test('each lesson of each gallery is a gallery page', async () => {
    const pages = await galleryPages();
    for (const gallery of Object.keys(GALLERIES)) {
        assert.deepEqual(pages.filter(([code]) => code === gallery).map(([, lesson]) => lesson), catalogueLessons(gallery), gallery);
    }
});

test('the site opens each lesson that is a gallery page', async t => {
    const site = await createSite(await applications('node'));
    t.after(() => site.shutdown());
    for (const [gallery, lesson, pages] of await galleryPages()) {
        if (gallery === 'asqueel_gallery' || ['85-chart-reports/sales', '85-chart-reports/australian_timeline',
                '85-chart-reports/australian_geography'].includes(lesson)) {
            assert.equal((await site.fetch(new Request(`http://test/${gallery}/${lesson}`))).status, 404, lesson);
            continue;
        }
        const page = await opened(site, `/${gallery}/${lesson}?wrapper=data,gallery`);
        assert.ok(page.text.includes(`/gramlot/requires/GalleryPage/gallery_page.js`), lesson);
        const answer = await call(site, gallery, page, 'source', 'main', {});
        assert.ok(!('error' in answerEnvelope(answer)), `${lesson}: ${answer.slice(0, 300)}`);
        assert.ok(answer.includes('_gramlot.gallery') && answer.includes('gramlot.dev.openInspector()'), lesson);
        assert.ok(answer.includes('Example') && answer.includes('Code'), lesson);
        // The start data of the lesson come from the storage mount of the gallery.
        if (existsSync(join(pages, `${lesson}_data.tytx`))) assert.ok(answer.includes('dataSetter'), lesson);
    }
});

test('catalogNavigation gives the families, the folders and the lessons to show', () => {
    const lessons = ['03-controllers/01-logic/01-formula', '03-controllers/01-logic/03-named_logic',
        '03-controllers/02-actions/01-button_controller', '04-rpc/01-server_calls/01-endpoint'];
    const navigation = catalogNavigation(join(EXAMPLES, 'catalog.json'), lessons);
    // A branch with only one item is not in the navigation: the lesson of `04-rpc` takes the place of its family.
    assert.deepEqual(navigation.getNodes().map(node => node.label), ['controllers', 'c09']);
    assert.deepEqual({...navigation.getNode('c09').attr}, {title: 'Define and call a server endpoint', url: lessons[3] + "?wrapper=data,gallery"});
    // A family is a branch with no address; a folder of lessons is a branch in it. The first item of a branch
    // is the entry `Overview` with the address of the introduction.
    const family = navigation.getNode('controllers');
    assert.deepEqual({...family.attr}, {title: 'Logic, actions and events'});
    assert.deepEqual(family.getValue().getNodes().map(node => node.label), ['controllers_overview', 'controllers_01_logic', 'c06']);
    assert.deepEqual({...family.getValue().getNode('controllers_overview').attr}, {title: 'Overview', url: '00-index?wrapper=data,gallery#03-controllers/00-index'});
    const folder = navigation.getNode('controllers.controllers_01_logic');
    assert.deepEqual({...folder.attr}, {title: 'Formulas and page logic'});
    assert.deepEqual({...folder.getValue().getNodes()[0].attr}, {title: 'Overview', url: '03-controllers/01-logic/00-index?wrapper=data,gallery'});
    const lesson = navigation.getNode('controllers.controllers_01_logic.c03');
    assert.deepEqual({...lesson.attr}, {title: 'Organize behavior in a Logic class', url: lessons[1] + "?wrapper=data,gallery"});
    // The families follow the order of their groups, then the names of their folders; the items follow the names.
    const everything = catalogNavigation(join(EXAMPLES, 'catalog.json'));
    const labels = everything.getNodes().map(node => node.label);
    assert.deepEqual(labels.slice(0, 3), ['html_svg', 'presentation', 'components']);
    assert.deepEqual(labels.slice(7, 11), ['layout', 'menus', 'grid', 'charts']);
    assert.deepEqual(everything.getNode('grid').getValue().getNodes().slice(0, 3).map(node => node.attr.url),
        ['00-index?wrapper=data,gallery#05-grid/00-index', '05-grid/01_basic?wrapper=data,gallery', '05-grid/02_attributes?wrapper=data,gallery']);
    assert.deepEqual(everything.getNode('rpc').getValue().getNodes().map(node => node.label),
        ['rpc_overview', 'rpc_01_server_calls', 'rpc_02_remote_data', 'c17']);
    const tutorial = catalogNavigation(join(EXAMPLES, 'tutorial_gallery/catalog.json'));
    assert.ok(tutorial.getNode('tutorial-customers').getValue().length > 2);
});

test('the index pages and the start page', async () => {
    for (const [folder, title] of Object.values(GALLERIES)) {
        const {Page} = await moduleOf(join(EXAMPLES, folder, 'pages/index.js'));
        assert.ok(Page.prototype instanceof GalleryIndexPage && Page.prototype instanceof IndexPage);
        assert.equal(Page.title, title);
    }
    // Count teaching pages independently of variants. The entry `Overview` of a branch is not a lesson.
    const lessons = branch => branch.getNodes().reduce((sum, node) =>
        sum + (node.getValue() instanceof Bag ? lessons(node.getValue()) : Number(node.attr.title !== 'Overview')), 0);
    const shown = async folder => lessons((await moduleOf(join(EXAMPLES, folder, 'index.js'))).Page.navigation);
    const counts = [];
    for (const folder of ['tutorial_gallery', 'chart_gallery', 'advanced_gallery', 'documentation_gallery']) counts.push(await shown(`${folder}/pages`));
    assert.deepEqual(counts, [4, 16, 11, 4]);
    assert.equal(await shown('pages'), 83);
    const {Page: Start} = await moduleOf(join(EXAMPLES, 'start/index.js'));
    assert.ok(Start.prototype instanceof MultiFramePage);
    assert.equal(Start.showTabs, false);
    const page = new Start(), builder = builderOf(page);
    page.main(builder.root);
    assert.deepEqual(page.frames.map(frame => [frame.caption, frame.url]), [
        ['Base', '/gallery/'], ['Charts', '/chart_gallery/'], ['Advanced::[en/gallery-section]', '/advanced_gallery/'],
        ['Examples', '/examples_gallery/']]);
    for (const control of ['gallery-touch-mode', 'gallery-softness', 'gallery-tree-inset']) {
        assert.ok(!builder.source.getNodeByAttr('id', control));
    }
    assert.ok(builder.source.getNodeByAttr('id', 'multiframe-theme'));
    assert.equal(Start.title, 'Gallery JavaScript');
    assert.equal(builder.source.getNodeByAttr('class', 'gallery-title').getValue(), 'Gallery JavaScript –');
    const bar = builder.source.getNodeByAttr('id', 'multiframe-menubar');
    assert.deepEqual(bar.getValue().getNodes().map(item => item.attr.id || item.label.split('_')[0]),
        ['gallery-brand', 'gallery-sections', 'spacer', 'gallery-search-group', 'menuline', 'multiframe-settings-button']);
    assert.equal(bar.getValue().getNodes().at(-2).attr.icon, 'globe');
    const gear = bar.getValue().getNodes().at(-1).attr;
    assert.equal(gear.icon, 'settings');
    assert.equal(gear.tooltip, 'Settings');
    assert.ok(!gear.caption);
    const search = builder.source.getNodeByAttr('id', 'gallery-search');
    assert.ok(search.label.startsWith('callbackSelect'));
    assert.equal(search.getAttr('callback'), 'searchGalleries');
    assert.ok(!('values' in search.attr));
    const rows = builder.source.getNodeByAttr('destination_path', '.searchIndex').attr.value.getNodes();
    const keys = rows.map(row => row.attr.key);
    assert.deepEqual(new Set(keys.map(key => key.split('|')[0])), new Set(page.frames.map(frame => frame.code)));
    assert.equal(new Set(keys).size, keys.length);
    assert.ok(!keys.some(key => key.includes('02-visual_source')));
    const first = rows.find(row => row.attr.code === 'e01');
    assert.ok(first.attr.tags.split(' ').includes('heading'));
    assert.equal(first.value, 'Hello, Gramlot!::[en]');
    assert.equal(first.attr.description, 'A first page with text and lists::[en]');
    assert.deepEqual(first.attr.trail, ['Base::[en]', 'HTML and SVG::[en]']);
    for (const {code} of page.frames) {
        const child = builder.source.getNodeByAttr('id', `multiframe-${code}-iframe`);
        assert.equal(child.getAttr('onStarted'), `this.SET('.ready.${code}', true)`);
    }
    const position = builder.source.getNodeByAttr('id', 'multiframe-widget-position');
    assert.equal(position.parentNode.attr.datapath, '_gramlot.settings');
    assert.equal(position.attr.value, '^.lbl_position');
    const text = builder.toTytx();
    assert.ok(text.includes('^.lbl_position') && !text.includes('^_gramlot.settings.touchMode'));
});

test('the index page of a gallery shows its introduction while no lesson is open', async () => {
    assert.equal(GalleryIndexPage.indexUrl, '00-index?wrapper=data,gallery');
    for (const [folder] of Object.values(GALLERIES)) {
        const pages = join(EXAMPLES, folder, 'pages');
        const page = new (await moduleOf(join(pages, 'index.js'))).Page(), builder = builderOf(page);
        page.main(builder.root);
        assert.equal(builder.source.getNodeByAttr('id', 'index-rail'), null);
        assert.ok(builder.source.getNodeByAttr('id', 'index-navigation-search'));
        assert.equal(page.top, undefined);
        const drawer = builder.source.getNodeByAttr('nodeId', 'indexNavigation');
        assert.equal(drawer.attr.drawer, '^.navigationDrawer');
        assert.equal(drawer.attr.drawer_label, 'Navigation');
        if (page.constructor.navigationSelection === 'overview') {
            assert.ok(page.constructor.navigation.getNode('overview').attr.intro);
            assert.ok(builder.toTytx().includes('gramlot.gallery_index.mountGuide'));
            continue;
        }
        const frame = nodes(builder.source).find(node => node.getAttr('id') === 'index-index');
        assert.ok(frame.nodeTag === 'iframe' && frame.getAttr('src') === '00-index?wrapper=data,gallery');
        assert.ok(frame.getAttr('title') === page.constructor.title && frame.getAttr('copy_paths') === '_gramlot.settings');
        // The page of the introduction is in the pages folder of the gallery.
        assert.ok(existsSync(join(pages, '00-index.js')));
    }
});

test('the gallery index has no lesson endpoint', () => {
    assert.equal(GalleryIndexPage.prototype.index_panel, undefined);
    assert.equal(GalleryIndexPage.prototype.lesson_save, undefined);
});

test('the root and mounted Catalog load the same site icon selection', async t => {
    const directory = mkdtempSync(join(tmpdir(), 'gallery-site-icons-'));
    t.after(() => rmSync(directory, {recursive:true, force:true}));
    const selection = {sets:[], names:['bus'], assets:{}};
    writeFileSync(join(directory, 'selection.json'), JSON.stringify(selection));
    const previous = process.env.GRAMLOT_SITE_ICON_DIRECTORY;
    process.env.GRAMLOT_SITE_ICON_DIRECTORY = directory;
    let mounts;
    try {
        mounts = await applications('node');
    } finally {
        if (previous === undefined) delete process.env.GRAMLOT_SITE_ICON_DIRECTORY;
        else process.env.GRAMLOT_SITE_ICON_DIRECTORY = previous;
    }
    const site = await createSite(mounts);
    t.after(() => site.shutdown());
    for (const path of ['/', '/gallery/06-editors/07-gramlot_catalog?wrapper=data,gallery']) {
        const {config} = await opened(site, path);
        assert.deepEqual(config.siteIcons, selection);
    }
});

test('the site serves the start page, the galleries and the lessons', async t => {
    const site = await createSite(await applications('node'));
    t.after(() => site.shutdown());
    assert.deepEqual(site.applications.map(application => application.code).sort(),
        ['galleries']);
    const {Page: Start} = await moduleOf(join(EXAMPLES, 'start/index.js'));
    assert.ok((await opened(site, '/')).text.includes(`<title>${Start.title}</title>`));
    const shell = await opened(site, '/');
    assert.equal(shell.config.sourceLanguage, 'en');
    const localized = await call(site, 'start', shell, 'source', 'main', {}, 'it');
    assert.ok(localized.includes('Impostazioni') && localized.includes('Cerca in tutte le gallerie'));
    const examples = await opened(site, '/examples_gallery/');
    assert.ok(examples.text.includes('/examples_gallery/index_aux.js'));
    const navigation = await call(site, 'examples_gallery', examples, 'source', 'main', {});
    assert.ok(!navigation.includes('02-visual_source') && navigation.includes('/tutorial_gallery/01-customer-directory/'));
    for (const [gallery, [, title]] of Object.entries(GALLERIES)) {
        const application = site.applications[0];
        // The application has its storage mount: its name is the code, its folder is the pages folder.
        assert.ok(application.storage.hasMount(gallery) && application.remoteEdit === false);
        assert.equal(application.storage.mounts.get(gallery), application.sections.find(section => section.code === gallery).pagesRoot);
        const index = await opened(site, `/${gallery}/`);
        assert.equal(index.config.rpcUrl, '/gramlot/rpc');
        assert.ok(index.text.includes(`<title>${title}</title>`), gallery);
        assert.ok(index.text.includes(`/gramlot/requires/GalleryIndexPage/gallery_index_page.js`));
        assert.ok(index.text.includes(`/${gallery}/index_aux.js`));
        // The introduction is a `GalleryPage`.
        assert.ok((await opened(site, `/${gallery}/00-index?wrapper=data,gallery`)).text.includes(`/gramlot/requires/GalleryPage/gallery_page.js`));
    }
    assert.equal((await site.fetch(new Request('http://test/gramlot/requires/GalleryIndexPage/gallery_index_page.js'))).status, 200);
    // A lesson with the presentation `content`: GalleryPage gives it the container.
    let page = await opened(site, '/tutorial_gallery/01-customer-directory/01-customer_name?wrapper=data,gallery');
    assert.ok((await call(site, 'tutorial_gallery', page, 'source', 'main', {})).includes('example-page stack'));
    assert.ok(page.text.includes('/gramlot/requires/GalleryPage/gallery_page.js'));
    assert.ok(!page.text.includes('/gramlot/requires/GalleryPage/gallery_page.css'));
    assert.ok(!page.text.includes('_aux.js'));
    // A lesson with start data and a browser file: the data comes from the storage mount of the gallery.
    const gallery = site.applications[0].sections.find(section => section.code === 'gallery');
    assert.ok(gallery.storage.node('gallery:03-controllers/01-logic/03-named_logic_data.tytx').exists());
    page = await opened(site, '/gallery/03-controllers/01-logic/03-named_logic?wrapper=data,gallery');
    assert.ok(page.text.includes('/gallery/03-controllers/01-logic/03-named_logic_aux.js'));
    const answer = await call(site, 'gallery', page, 'source', 'main', {});
    assert.ok(answer.includes('dataSetter') && answer.includes('price'));
    const browserFile = await site.fetch(new Request('http://test/gallery/03-controllers/01-logic/03-named_logic_aux.js'));
    assert.ok((await browserFile.text()).includes("gramlot.addProxy('logic'"));
    // A lesson that calls the server.
    page = await opened(site, '/gallery/04-rpc/01-server_calls/01-endpoint');
    assert.equal(answerEnvelope(await call(site, 'gallery', page, 'data', 'with_vat', {price: 12.5, rate: 22})).value, 15.25);
});

test('lesson data and frame can be selected independently', async t => {
    const site = await createSite(await applications('node'));
    t.after(() => site.shutdown());
    for (const [suffix, data, frame] of [['', false, false], ['?wrapper=data', true, false],
        ['?wrapper=gallery', false, true], ['?wrapper=data,gallery', true, true]]) {
        const page = await opened(site, '/gallery/03-controllers/01-logic/03-named_logic' + suffix);
        const answer = await call(site, 'gallery', page, 'source', 'main', {});
        assert.ok(answer.includes('price'));
        assert.equal(/destination_path\W+cart\b/.test(answer), data);
        assert.equal(answer.includes('gramlot.dev.openInspector()'), frame);
        assert.equal(answer.includes('gramlot-gallery-frame'), frame);
        if (frame) {
            const editors = answer.match(/codeMirror_/g);
            assert.ok(editors);
            assert.equal(answer.match(/box_height/g)?.length, editors.length);
        }
    }
});

test('the lesson wrapper shows the example, explanation and code', async t => {
    const site = await createSite(await applications('node'));
    t.after(() => site.shutdown());
    // The destination page owns the texts.
    let answer = await lessonSource(site, 'gallery', 'controllers.controllers_01_logic.c03');
    assert.ok(answer.includes('_gramlot.gallery') && !answer.includes('index.lessons'));
    assert.deepEqual(paneTitles(answer), ['Example', 'Description', 'Code', 'Python', 'JavaScript', 'Rust', 'Logic', 'Data']);
    assert.ok(answer.includes('cart') && !answer.includes('iframe'));
    // The tab starts with the title and the description of the card of the lesson.
    const card = JSON.parse(readFileSync(join(EXAMPLES, 'pages/03-controllers/01-logic/03-named_logic.json'), 'utf8'));
    assert.ok(answer.includes(card.title) && answer.includes(card.description));
    // The symbol beside the title opens the inspector on the same page.
    assert.ok(answer.includes('gramlot.dev.openInspector()') && answer.includes('Inspector'));
    assert.match(answer, /selectedPage\W+\^_gramlot\.gallery\.panel/);
    // The browser method of the gallery writes the explanation. A link to a lesson has the address of the lesson.
    assert.ok(answer.includes('gramlot.gallery.showExplanation') && answer.includes('Organize behavior in a Logic class'));
    assert.ok(answer.includes('[c01 · Formula](03-controllers/01-logic/01-formula?wrapper=data,gallery ') && !answer.includes('01-formula.md'));
    assert.ok(answer.split('gramlot-code-mirror').length - 1 === 5 && answer.includes('gramlot-py') && answer.includes('gramlot-rs'));
    assert.ok(answer.includes('gramlot.addProxy('));
    // The application knows the lessons: it gives the address of a lesson to each link to the text of a lesson.
    const application = site.applications[0].sections.find(section => section.code === 'gallery');
    const links = (lesson, text) => application.lessonLinks(lesson, text);
    const lesson = '03-controllers/01-logic/03-named_logic';
    assert.equal(links(lesson, '[a](01-formula.md) [b](02-controller.md#part)'),
        '[a](03-controllers/01-logic/01-formula?wrapper=data,gallery "gallery") [b](03-controllers/01-logic/02-controller?wrapper=data,gallery "gallery")');
    assert.equal(links(lesson, '[a](../../00-html_svg/01-html_basics/01-hello_world.md)'), '[a](00-html_svg/01-html_basics/01-hello_world?wrapper=data,gallery "gallery")');
    assert.equal(links(lesson, '[a](README.md)'), '[a](03-controllers/01-logic/00-index?wrapper=data,gallery "gallery")');
    // The introduction of a folder with no page is its Markdown file `00-index.md`.
    assert.equal(links(lesson, '[a](../00-index.md) [b](../README.md)'), '[a](00-index?wrapper=data,gallery#03-controllers/00-index "gallery") [b](00-index?wrapper=data,gallery#03-controllers/00-index "gallery")');
    // A link to another file, a link out of the pages folder and a link to a site do not change.
    for (const text of ['[a](no_lesson.md)', '[a](../../../catalog.md)', '[a](https://example.org/page.md)', '[a](/page.md)']) {
        assert.equal(links(lesson, text), text);
    }
    // The entry `Overview` of a branch opens the introduction of its folder. The page `00-index.js` is in a frame.
    answer = await lessonSource(site, 'gallery', 'controllers.controllers_01_logic.controllers_01_logic_overview');
    assert.ok(paneTitles(answer).length === 0 && answer.includes('Start with derived values') && !answer.includes('iframe'));
    // A folder with no `00-index.js` shows the text of `00-index.md`, with the address of each lesson.
    answer = await lessonSource(site, 'gallery', 'controllers.controllers_overview');
    assert.ok(paneTitles(answer).length === 0 && !answer.includes('iframe') && answer.includes('_gramlot.gallery.overviews'));
    assert.ok(answer.includes('gramlot.gallery.showExplanation') && answer.includes('Logic, actions and events'));
    // A lesson with a style sheet has the CSS file too.
    answer = await lessonSource(site, 'gallery', 'components.w26');
    assert.deepEqual(paneTitles(answer), ['Example', 'Description', 'Code', 'Python', 'JavaScript', 'Rust', 'Logic', 'CSS', 'Data']);
    // A lesson with no browser file and no style sheet, in the other gallery.
    answer = await lessonSource(site, 'tutorial_gallery', 'tutorial-customers.tutorial-01');
    assert.deepEqual(paneTitles(answer), ['Example', 'Description', 'Code', 'Python', 'JavaScript', 'Rust']);
    assert.ok(answer.includes('_gramlot.gallery'));
});

const INDEX_OF_ONE_LESSON = `import {Bag} from ${JSON.stringify(import.meta.resolve('@gramlot/gramlot'))};
import {GalleryIndexPage} from ${JSON.stringify(GALLERY_MODULE)};

const lessons = new Bag();
lessons.setItem('hello', null, {title: 'Hello', url: 'hello'});
const catalogue = new Bag();
catalogue.setItem('family', lessons, {title: 'Family'});

export class Page extends GalleryIndexPage {
    static navigation = catalogue;
}
`;
const lessonText = text => `import {GalleryPage as BasePage} from ${JSON.stringify(GALLERY_MODULE)};

export class Page extends BasePage {
    main(root) {
        root.div(${JSON.stringify(text)});
    }
}
`;

for (const remoteEdit of [false, true]) {
    test(`remote edit saves the JavaScript file of a lesson: remoteEdit ${remoteEdit}`, async t => {
        // Write a gallery of one lesson in a new folder.
        const folder = realpathSync(mkdtempSync(join(tmpdir(), 'gramlot-new-gallery-')));
        t.after(() => rmSync(folder, {recursive: true, force: true}));
        const pages = join(folder, 'pages');
        mkdirSync(pages);
        const first = lessonText('first text'), second = lessonText('second text');
        writeFileSync(join(pages, 'index.js'), INDEX_OF_ONE_LESSON);
        writeFileSync(join(pages, 'hello.js'), first);
        writeFileSync(join(pages, 'hello.json'), JSON.stringify({title: 'Hello', description: 'One text.'}));
        const site = await createSite([{code: 'gallery', mount: 'gallery', appClass: galleryApplicationClass(Application), pages, remoteEdit}]);
        t.after(() => site.shutdown());
        const revision = text => createHash('sha256').update(text).digest('hex');
        const page = await opened(site, '/gallery/hello?wrapper=data,gallery');
        const save = (content, readRevision) => call(site, 'gallery', page, 'data', 'lesson_save', {lesson: 'hello', content, revision: readRevision});
        const panel = await call(site, 'gallery', page, 'source', 'main', {});
        assert.ok(!panel.includes('"error"') && panel.includes('first text'), panel.slice(0, 400));
        if (!remoteEdit) {
            // The JavaScript file is read-only and the server refuses a save.
            assert.ok(!panel.includes('lesson_save') && !panel.includes('frame_url'));
            assert.match(await save(second, revision(first)), /Remote editing is disabled/);
            assert.equal(readFileSync(join(pages, 'hello.js'), 'utf8'), first);
            return;
        }
        // The JavaScript tab has Save and Revert; the address of the frame has the revision of the file.
        assert.ok(panel.includes('lesson_save') && panel.includes('Revert') && panel.includes('window.location.reload()') && panel.includes(revision(first)));
        assert.match(await call(site, 'gallery', page, 'data', 'lesson_save',
            {lesson: 'other', content: second, revision: revision(first)}), /only save its own file/);
        assert.equal(answerEnvelope(await save(second, revision(first))).value, revision(second));
        assert.equal(readFileSync(join(pages, 'hello.js'), 'utf8'), second);
        // The server imports the page again: the lesson gives the saved text.
        const lesson = await opened(site, '/gallery/hello?wrapper=data,gallery');
        assert.match(await call(site, 'gallery', lesson, 'source', 'main', {}), /second text/);
        // A save with the revision of an older read, and a text with a syntax error, change nothing.
        assert.match(await save(first, revision(first)), /File changed on disk/);
        assert.ok(answerEnvelope(await save('export class Page {', revision(second))).error);
        assert.equal(readFileSync(join(pages, 'hello.js'), 'utf8'), second);
    });
}

test('GalleryPage is a page class with browser logic and framework styles', () => {
    assert.ok(GalleryPage.js_requires === 'gallery_page,editorial,gallery_view' && GalleryPage.css_requires === 'tree-inset');
    assert.equal(GalleryPage.js_auto_requires, '{page}_aux');
    assert.equal(typeof GalleryPage.prototype.wrapperData, 'function');
    assert.equal(typeof GalleryPage.prototype.wrapperGallery, 'function');
});

test('the command of the package starts the site', async () => {
    const site = await import('../src/gramlot_examples/site.js');
    const project = JSON.parse(readFileSync(join(REPOSITORY, 'package.json'), 'utf8'));
    assert.deepEqual(project.bin, {'gramlot-gallery': './src/gramlot_examples/site.js'});
    assert.equal(typeof site.main, 'function');
    // The start page is in the package: the site of an installed package has it.
    assert.ok(existsSync(join(EXAMPLES, 'start/index.js')));
    assert.ok(project.files.includes('src/gramlot_examples/site.js') && project.files.includes('src/gramlot_examples/start/index.js'));
    // The hosts of the site are in an optional package.
    assert.equal(project.peerDependenciesMeta['@gramlot/gramlot-js-server'].optional, true);
});

test('lesson URLs preserve existing parameters and fragments and replace a previous wrapper', async () => {
    const {lessonUrl} = await import('../src/gramlot_examples/gallery/lesson-url.js');
    assert.equal(lessonUrl('a?lang=it%20IT&wrapper=old#b'), 'a?lang=it%20IT&wrapper=data,gallery#b');
});

test('the invoice gallery uses page requirements and shows all sources', async t => {
    const {dbCapabilities} = await import('@gramlot/gramlot/page');
    const mounts = await applications('node');
    for (const mount of mounts) {
        if (mount.code === 'galleries') {
            mount.db = {capabilities: dbCapabilities({base: true, extended: true})};
        }
    }
    const site = await createSite(mounts);
    t.after(() => site.shutdown());
    const geo = () => ({type: 'FeatureCollection', features: []});
    for (const app of site.applications) {
        if (app.code === 'galleries') {
            app.invoices = {codedGeoJSON: geo, stateGeoJSON: geo};
        }
    }
    const found = [];
    for (const [gallery, lesson, pages] of await galleryPages()) {
        if (gallery !== 'asqueel_gallery' && !lesson.startsWith('85-chart-reports/')) continue;
        const card = JSON.parse(readFileSync(join(pages, `${lesson}.json`)));
        assert.equal(card.requires, undefined);
        const page = await opened(site, `/${gallery}/${lesson}?wrapper=data,gallery`);
        const answer = await call(site, gallery, page, 'source', 'main', {});
        assert.ok(!('error' in answerEnvelope(answer)), `${lesson}: ${answer.slice(0, 300)}`);
        for (const source of card.sourceFiles ?? []) assert.ok(answer.includes(source.split('/').at(-1)), source);
        found.push(lesson);
    }
    assert.equal(found.length, 15);
    assert.equal(new Set(found).size, 15);
});
