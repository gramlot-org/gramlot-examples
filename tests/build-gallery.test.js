import assert from 'node:assert/strict';
import {existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import test from 'node:test';
import {buildGallery, resolveSourceFiles} from '../src/gramlot_examples/index.js';
import {Page as GalleryPage} from '../src/gramlot_examples/gallery/page.js';

const FIXTURE = fileURLToPath(new URL('./fixtures/environment/', import.meta.url));
const PAGES = join(FIXTURE, 'pages');

/** Write one catalogue in a temporary folder, removed after the test. */
function catalog(t, data) {
    const directory = mkdtempSync(join(tmpdir(), 'gramlot-gallery-'));
    t.after(() => rmSync(directory, {recursive: true, force: true}));
    const path = join(directory, 'catalog.json');
    writeFileSync(path, JSON.stringify(data));
    return path;
}
const environment = families => ({environment: 'test', families: families.map(family => ({...family, folder: family.key}))});

test('JavaScript lessons expose their available Python and Rust page sources', () => {
    const {routes} = buildGallery();
    for (const {examples} of GalleryPage.families) {
        for (const lesson of examples) {
            const base = routes[lesson.key].page.slice(0, -3);
            const versions = lesson.otherSources;
            for (const [language, suffix] of [['Python', '.py'], ['Rust', '.rs']]) {
                const path = base + suffix;
                const version = versions.find(item => item.language === language);
                if (existsSync(path)) {
                    assert.equal(version?.files[0].content, readFileSync(path, 'utf8'), lesson.key);
                    const filenames = version.files.map(file => file.name);
                    assert.equal(new Set(filenames).size, filenames.length, lesson.key);
                } else {
                    assert.equal(version, undefined, lesson.key);
                }
            }
            if (['menu-10', 'menu-14'].includes(lesson.key)) {
                // The Logic is one shared entry after the languages, not a file of each language.
                const logic = versions.filter(item => item.shared && item.language === 'Logic');
                assert.equal(logic.length, 1, lesson.key);
                assert.match(logic[0].files[0].content, /export class Logic/);
                assert.match(logic[0].files[0].content, /form\.accept\(\)/);
            }
        }
    }
});

test('common gallery', () => {
    const gallery = buildGallery();
    assert.deepEqual(gallery.families.map(({key}) => key), ['html_svg', 'components', 'uploader', 'binding', 'controllers', 'rpc', 'layout', 'grid', 'charts', 'presentation', 'menus', 'editors', 'tools', 'composition', 'grouplets', 'realtime']);
    assert.equal(Object.keys(gallery.routes).length, 185);
    for (const key of ['rotary-knob', 'star-rating', 'boxes', 'toolbar-icon-catalogue']) {
        assert.ok(gallery.routes[key], key);
    }
    assert.match(gallery.routes['drawing-annotations'].page, /\/06-drawing\.js$/);
    assert.ok(gallery.routes['grid-primary-supplier']);
    assert.ok(gallery.routes['w16']);
    assert.match(gallery.routes["transform-pane"].page, /\/09-transform_pane\.js$/);
    assert.equal(gallery.routes.e01.presentation, 'content');
    assert.equal(gallery.routes['grid-10'].presentation, undefined);
    assert.match(gallery.routes.index.page, /\/page\.js$/);
    assert.match(gallery.routes.b12.data, /foo_data\.tytx$/);
    assert.ok(gallery.assets['/pages/02-binding/01-paths_and_updates/foo_data.tytx']);
    assert.equal(gallery.routes.c03.logic, gallery.routes.c03.page, 'the page module holds the Logic');
    for (const [url, asset] of Object.entries(gallery.assets)) assert.ok(existsSync(asset.file), url);
});

test('media types', () => {
    const {assets} = buildGallery();
    assert.equal(assets['/gallery/dist/gallery.js'].type, 'application/javascript');
    assert.equal(assets['/pages/03-controllers/01-logic/03-named_logic.js'].type, 'text/plain');
    assert.equal(assets['/gallery/gallery.css'].type, 'text/css');
    assert.equal(assets['/trials/menu/theme_preview.js'].type, 'text/javascript');
    assert.ok(assets['/gallery/dist/menu-trial/descriptor.js']);
    assert.equal(assets['/gallery/dist/LICENSE'].type, 'text/plain');
});

test('environment catalogue', () => {
    const gallery = buildGallery({catalogs: [[join(FIXTURE, 'catalog.json'), PAGES]]});
    assert.equal(gallery.families.at(-1).key, 'test_family');
    assert.equal(gallery.families.at(-1).path, join(PAGES, 'test_family'));
    assert.deepEqual(gallery.routes['test-01'], {
        data: null,
        url: 'pages/test_family/01_demo',
        page: join(PAGES, 'test_family', '01_demo.js'),
        stylesheet: join(PAGES, 'test_family', '01_demo.css'),
        logic: join(PAGES, 'test_family', '01_demo.js'),
    });
    const urls = Object.keys(gallery.assets).filter(url => url.startsWith('/pages/test_family/')).sort();
    assert.deepEqual(urls, ['.css', '.js', '.md', '.py'].map(suffix => `/pages/test_family/01_demo${suffix}`));
});

test('logic companion of an environment page', t => {
    const pages = mkdtempSync(join(tmpdir(), 'gramlot-gallery-'));
    t.after(() => rmSync(pages, {recursive: true, force: true}));
    mkdirSync(join(pages, 'aux_family'));
    for (const name of ['README.md', '01_page.js', '01_page.md', '01_page_aux.js']) writeFileSync(join(pages, 'aux_family', name), '');
    const family = {key: 'aux_family', title: 'X', examples: [{key: 'test-01', title: 'X', folder: '01_page'}]};
    const gallery = buildGallery({catalogs: [[catalog(t, environment([family])), pages]]});
    assert.equal(gallery.routes['test-01'].logic, join(pages, 'aux_family', '01_page_aux.js'));
    assert.equal(gallery.assets['/pages/aux_family/01_page_aux.js'].type, 'text/plain');
});

test('chart gallery: a catalogue declaring common replaces the package catalogue', () => {
    const CHARTS = fileURLToPath(new URL('../src/gramlot_examples/chart_gallery/', import.meta.url));
    const gallery = buildGallery({catalogs: [[join(CHARTS, 'catalog.json'), join(CHARTS, 'pages')]]});
    assert.deepEqual(gallery.families.map(({key}) => key), ['chart-types', 'charts-simple', 'charts-3d', 'charts-maps']);
    assert.equal(gallery.routes.e01, undefined);
    assert.equal(gallery.routes['pages/00-index'].page, join(CHARTS, 'pages', '00-index.js'));
    assert.equal(gallery.routes['chart-shares'].url, 'pages/01-simple/01-shares');
    assert.equal(gallery.assets['/catalog.json'].file, join(CHARTS, 'catalog.json'));
    assert.equal(buildGallery().routes['chart-shares'], undefined);
});

test('two common catalogues', t => {
    const common = catalog(t, {common: true, families: []});
    assert.throws(() => buildGallery({catalogs: [[common, PAGES], [common, PAGES]]}), /one common catalogue/);
});

test('catalogue without environment', t => {
    assert.throws(() => buildGallery({catalogs: [[catalog(t, {families: []}), PAGES]]}), /has no environment/);
});

test('key outside the environment', t => {
    const family = {key: 'test_family', title: 'X', examples: [{key: 'e99', title: 'X', folder: '01_demo'}]};
    assert.throws(() => buildGallery({catalogs: [[catalog(t, environment([family])), PAGES]]}), /does not match test-NN/);
});

test('duplicate family', t => {
    const family = {key: 'html_svg', title: 'X', examples: []};
    assert.throws(() => buildGallery({catalogs: [[catalog(t, environment([family])), PAGES]]}), /Duplicate gallery keys: html_svg/);
});

test('duplicate example across catalogues', t => {
    const family = {key: 'other_family', title: 'X', examples: [{key: 'test-01', title: 'X', folder: '01_demo'}]};
    assert.throws(() => buildGallery({catalogs: [[join(FIXTURE, 'catalog.json'), PAGES],
        [catalog(t, environment([family])), PAGES]]}), /Duplicate gallery keys: test-01/);
});

test('missing page', t => {
    const family = {key: 'test_family', title: 'X', examples: [{key: 'test-02', title: 'X', folder: '02_missing'}]};
    assert.throws(() => buildGallery({catalogs: [[catalog(t, environment([family])), PAGES]]}), /Missing page/);
});

test('documentation gallery provides its own runnable examples', () => {
    const docs = fileURLToPath(new URL('../src/gramlot_examples/documentation_gallery/', import.meta.url));
    const gallery = buildGallery({catalogs: [[join(docs, 'catalog.json'), join(docs, 'pages')]]});
    assert.deepEqual(gallery.families.map(({key}) => key), ['documentation-introduction']);
    assert.equal(gallery.routes.e01, undefined);
    for (const key of ['documentation-01-name', 'documentation-02-triangle']) {
        assert.ok(existsSync(gallery.routes[key].page));
        assert.match(gallery.routes[key].url, /^pages\/01-introduction\//);
    }
    assert.ok(existsSync(gallery.routes['documentation-02-triangle'].stylesheet));
});


test('sourceFiles resolves safe helpers and the gallery exposes the matching JavaScript source', () => {
    const docs = fileURLToPath(new URL('../src/gramlot_examples/documentation_gallery/', import.meta.url));
    const catalogPath = join(docs, 'catalog.json');
    const pagePath = join(docs, 'pages');
    const gallery = buildGallery({catalogs: [[catalogPath, pagePath]]});
    assert.equal(gallery.assets['/triangle.js'].type, 'application/javascript');
    assert.equal(gallery.assets['/triangle.js'].file, join(docs, 'triangle.js'));
    class DocumentationGallery extends GalleryPage { static catalogs = [[catalogPath, pagePath]]; }
    const example = DocumentationGallery.families[0].examples.find(item => item.key === 'documentation-03-many');
    assert.deepEqual(example.sourceFiles.map(file => file.name), ['triangle.js']);
    assert.match(example.sourceFiles[0].content, /export function triangle/);
    for (const invalid of [['../package.json'], ['/etc/passwd'], ['triangle.js', 'triangle.js'], [[]], []]) {
        assert.throws(() => resolveSourceFiles(docs, invalid));
    }
});
