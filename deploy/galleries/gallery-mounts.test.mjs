/** The one application of the hosted Node galleries: the counterpart of test_gallery_mounts.py.
 *
 * Run: node --test deploy/galleries/gallery-mounts.test.mjs (needs @gramlot/gramlot-js-server). */
import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {mkdir, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {
    DOCUMENTATION_GALLERY, GalleriesApplication, TUTORIAL_GALLERY, installGalleryWorkspace, mergeGalleries,
    siteCatalogs, wireInvoiceDatabase,
} from './serve-node.mjs';

const {stage} = await import(new URL('./gallery.mjs', import.meta.resolve('@gramlot/gramlot-js-server/node')));
const examples = join(import.meta.dirname, '../../src/gramlot_examples');

async function temporary(body) {
    const folder = await mkdtemp(join(tmpdir(), 'gramlot-galleries-test-'));
    try { await body(folder); } finally { await rm(folder, {recursive: true, force: true}); }
}

test('one pages folder holds every gallery and the tab page', () => temporary(async root => {
    const staged = {};
    for (const [key, catalogs] of [
        [TUTORIAL_GALLERY, await siteCatalogs(TUTORIAL_GALLERY)],
        [DOCUMENTATION_GALLERY, [[join(examples, 'documentation_gallery/catalog.json'), join(examples, 'documentation_gallery/pages')]]],
    ]) {
        await mkdir(join(root, key));
        staged[key] = await stage(join(root, key), catalogs, `/${key}`);
    }
    await installGalleryWorkspace(join(root, TUTORIAL_GALLERY), TUTORIAL_GALLERY);
    const assets = await mergeGalleries(root, staged);
    // /<gallery>/ opens the folder page <gallery>/<gallery>.js.
    assert.match(readFileSync(join(root, 'tutorial_gallery/tutorial_gallery.js'), 'utf8'), /initialGallery = "tutorial_gallery"/);
    assert.ok(existsSync(join(root, 'tutorial_gallery/tutorial_gallery_aux.js')));
    assert.ok(existsSync(join(root, 'tutorial_gallery/catalogue.js')));
    assert.ok(existsSync(join(root, 'documentation_gallery/documentation_gallery.js')));
    assert.ok(existsSync(join(root, 'documentation_gallery/documentation_gallery_aux.js')));
    for (const key of Object.keys(staged)) {
        assert.deepEqual(readdirSync(join(root, key)).filter(name => name.startsWith('index')), []);
    }
    assert.ok(existsSync(join(root, 'index.js')) && existsSync(join(root, 'index_aux.js')));
    assert.ok(Object.hasOwn(assets, '/documentation_gallery/gallery/dist/gallery.js'));
    assert.ok(Object.hasOwn(assets, '/tutorial_gallery/gallery/dist/frame.js'));
    // The collection files stay at the site root; every other asset is below its gallery.
    const collections = Object.keys(assets).filter(url => url.startsWith('/gramlot/collections/'));
    assert.ok(collections.length > 0);
    assert.ok(Object.keys(assets).every(url => collections.includes(url) || Object.hasOwn(staged, url.split('/')[1])));
}));

test('a gallery without its final slash is redirected', () => temporary(async root => {
    await mkdir(join(root, 'advanced_gallery'));
    await writeFile(join(root, 'advanced_gallery/advanced_gallery.js'), '');
    const application = new GalleriesApplication(root, {});
    const reply = await application.fetch(new Request('http://localhost/advanced_gallery?x=1'));
    assert.equal(reply.status, 301);
    assert.equal(reply.headers.get('location'), '/advanced_gallery/?x=1');
}));

test('the database lessons of a gallery get the invoices database', async () => {
    const classes = new Map();
    const application = {gramlotServer: {async resolvePage(path) {
        if (!classes.has(path)) classes.set(path, class Page {});
        return classes.get(path);
    }}};
    const database = {selectors: {}, queries: {}};
    await wireInvoiceDatabase(application, 'advanced_gallery', database);
    assert.equal(classes.get('/advanced_gallery/pages/87-db-selection/01-customer_list').prototype.database, database.selectors);
    assert.equal(classes.get('/advanced_gallery/pages/89-invoice-relations/02-model_tree').prototype.database, database.queries);
    assert.ok([...classes.keys()].every(path => path.startsWith('/advanced_gallery/pages/')));
});
