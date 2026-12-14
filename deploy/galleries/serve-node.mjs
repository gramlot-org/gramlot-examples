/**
 * Serve the hosted galleries with one application (owner decision, 2026-12-10). The Python
 * counterpart is galleries.py with serve-mobile.py.
 *
 * The pages folder of the application holds the tab page as index.js and each gallery in the folder
 * of its name: /<gallery>/ opens the folder page <gallery>/<gallery>.js, and /<gallery> answers 301 to
 * /<gallery>/. Each gallery is staged with the prefix /<gallery>. The protocol URLs are at the site
 * root: /gramlot/rpc, /gramlot/collections/, /themes/.
 *
 * Usage: node serve-node.mjs [--host HOST] [--port PORT] [--serverless-download URL]
 */
import {mobileRegistration, sharedRoot, stageMobile} from './serve-mobile.mjs';
import {appendFile, copyFile, mkdir, mkdtemp, readFile, rename, rm, stat, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseArgs} from 'node:util';
import {Application, startServer} from '@gramlot/gramlot-js-server/node';

// stage is the gallery staging of @gramlot/gramlot-js-server, in gallery.mjs beside node.mjs.
const {stage} = await import(new URL('./gallery.mjs', import.meta.resolve('@gramlot/gramlot-js-server/node')));
const {collections} = await import('@gramlot/gramlot-examples/gallery/collections.js');
const examples = dirname(fileURLToPath(import.meta.resolve('@gramlot/gramlot-examples')));
const workspaceModule = import.meta.resolve('@gramlot/gramlot-examples/gallery/workspace.js');
export const TAB_PAGE = join(sharedRoot, 'tab_page');
export const GALLERY = 'gallery';
export const TUTORIAL_GALLERY = 'tutorial_gallery';
export const ADVANCED_GALLERY = 'advanced_gallery';
export const ASQUEEL_GALLERY = 'asqueel_gallery';
export const CHART_GALLERY = 'chart_gallery';
export const DOCUMENTATION_GALLERY = 'documentation_gallery';
const COLLECTIONS_URL = '/gramlot/collections/';

/** Read the catalogue and page roots in the site's shared order. */
export async function siteCatalogs(gallery) {
    const pairs = JSON.parse(await readFile(join(examples, gallery, 'catalogs.json'), 'utf8'));
    return pairs.map(([catalog, pages]) => [join(examples, catalog), join(examples, pages)]);
}

/** The application of all the galleries. Python `GalleriesMixin` and `GalleriesApplication`.
 *
 * /<gallery> answers 301 to /<gallery>/ when <gallery>/<gallery>.js is a folder page: the pages of a
 * gallery link each other with relative URLs. */
export class GalleriesApplication extends Application {
    async fetch(request) {
        const url = new URL(request.url);
        const name = url.pathname.replace(/^\//, '');
        if (name && !name.includes('/') && await isFile(join(this.gramlotServer.pagesDir, name, `${name}.js`))) {
            return new Response(null, {status: 301, headers: {Location: `${url.pathname}/${url.search}`}});
        }
        return super.fetch(request);
    }
}

async function isFile(path) {
    try { return (await stat(path)).isFile(); } catch (error) {
        if (['ENOENT', 'ENOTDIR'].includes(error.code)) return false;
        throw error;
    }
}

/** Put the staged galleries in the pages folder root; return the assets of the application.
 *
 * staged maps each gallery to the assets that its staging returned. The staging writes root/<gallery>
 * with the prefix /<gallery>. The index files of the gallery become the folder page <gallery>.js and
 * its companion. The tab page is the index page of root: the workspace page, with the logic of
 * tab_page/index.js. */
export async function mergeGalleries(root, staged) {
    const assets = {};
    for (const [key, galleryAssets] of Object.entries(staged)) {
        const folder = join(root, key);
        for (const suffix of ['.js', '_aux.js']) {
            const index = join(folder, `index${suffix}`);
            if (await isFile(index)) await rename(index, join(folder, `${key}${suffix}`));
        }
        // The collection files are protocol URLs: the application serves them once, at the site root.
        for (const [url, asset] of Object.entries(galleryAssets)) {
            assets[url.startsWith(COLLECTIONS_URL) ? url : `/${key}${url}`] = asset;
        }
    }
    await writeFile(join(root, 'index.js'), `export {GalleryWorkspace as Page} from ${JSON.stringify(workspaceModule)};\n`);
    await copyFile(join(TAB_PAGE, 'index.js'), join(root, 'index_aux.js'));
    return assets;
}

/** Keep the public entry URL and stage its catalogue as a retained child page. */
export async function installGalleryWorkspace(folder, key) {
    const index = join(folder, 'index.js');
    const catalogue = join(folder, 'catalogue.js');
    await rename(index, catalogue);
    await appendFile(catalogue, `\nimport {GALLERIES} from ${JSON.stringify(workspaceModule)};
Page.workspaceGallery = ${JSON.stringify(key)};
Page.galleryModules = ${JSON.stringify(key === GALLERY ? [mobileRegistration] : [])};
Page.title = GALLERIES[Page.workspaceGallery].title;
`);
    await rename(join(folder, 'index_aux.js'), join(folder, 'catalogue_aux.js'));
    await writeFile(index, `import {GalleryWorkspace} from ${JSON.stringify(workspaceModule)};
export class Page extends GalleryWorkspace {
    static initialGallery = ${JSON.stringify(key)};
}
`);
    await copyFile(join(TAB_PAGE, 'index.js'), join(folder, 'index_aux.js'));
}

/** The database lessons of a gallery and the service that each one reads. */
const INVOICE_PAGES = [
    ['81-asqueel/01-state_customers', 'selectors'],
    ['81-asqueel/02-checkbox_customers', 'selectors'],
    ['82-grid-database/02-invoice_rows', 'queries'],
    ['87-db-selection/01-customer_list', 'selectors'],
    ['88-db-record/01-customer_record', 'selectors'],
    ['89-invoice-relations/01-invoice_relations', 'selectors'],
    ['89-invoice-relations/02-model_tree', 'queries'],
    ['89-invoice-relations/03-customer_invoices', 'queries'],
];

/** Give the invoices database to the database lessons of the gallery key. */
export async function wireInvoiceDatabase(application, key, database) {
    for (const [route, service] of INVOICE_PAGES) {
        const Page = await application.gramlotServer.resolvePage(`/${key}/pages/${route}`);
        Page.prototype.database = database[service];
    }
}

/** Stage every gallery in a new pages folder; return the folder and the assets of the application. */
export async function stageGalleries({serverlessDownloadUrl = null} = {}) {
    const pages = await mkdtemp(join(tmpdir(), 'gramlot-galleries-'));
    try {
        const keys = [TUTORIAL_GALLERY, GALLERY, CHART_GALLERY, ADVANCED_GALLERY, ASQUEEL_GALLERY, DOCUMENTATION_GALLERY];
        for (const key of keys) await mkdir(join(pages, key));
        const prefix = key => `/${key}`;
        const galleryAssets = await stage(join(pages, GALLERY), [], prefix(GALLERY), serverlessDownloadUrl);
        const module = await stageMobile(join(pages, GALLERY, 'mobile-application'));
        for (const [path, asset] of Object.entries(module)) galleryAssets[`/mobile-application${path}`] = asset;
        const staged = {
            [GALLERY]: galleryAssets,
            [TUTORIAL_GALLERY]: await stage(join(pages, TUTORIAL_GALLERY), await siteCatalogs(TUTORIAL_GALLERY), prefix(TUTORIAL_GALLERY)),
            [ADVANCED_GALLERY]: await stage(join(pages, ADVANCED_GALLERY), await siteCatalogs(ADVANCED_GALLERY), prefix(ADVANCED_GALLERY)),
            [ASQUEEL_GALLERY]: await stage(join(pages, ASQUEEL_GALLERY), await siteCatalogs(ASQUEEL_GALLERY), prefix(ASQUEEL_GALLERY)),
            [CHART_GALLERY]: await stage(join(pages, CHART_GALLERY), await siteCatalogs(CHART_GALLERY), prefix(CHART_GALLERY)),
        };
        for (const key of [GALLERY, TUTORIAL_GALLERY, ADVANCED_GALLERY, CHART_GALLERY, ASQUEEL_GALLERY]) {
            await installGalleryWorkspace(join(pages, key), key);
        }
        staged[DOCUMENTATION_GALLERY] = await stage(join(pages, DOCUMENTATION_GALLERY),
            [[join(examples, 'documentation_gallery/catalog.json'), join(examples, 'documentation_gallery/pages')]],
            prefix(DOCUMENTATION_GALLERY));
        return {pages, assets: await mergeGalleries(pages, staged)};
    } catch (error) {
        await rm(pages, {recursive: true, force: true});
        throw error;
    }
}

async function main() {
    const {values} = parseArgs({options: {
        host: {type: 'string', default: '127.0.0.1'},
        port: {type: 'string', default: '8080'},
        'serverless-download': {type: 'string'},
    }});
    // The invoices database of the Advanced and Asqueel lessons (Node PostgreSQL access in README.md).
    const {openInvoiceSelectors} = await import('@gramlot/gramlot-js-server/gallery/base/asqueel');
    const {pages, assets} = await stageGalleries({serverlessDownloadUrl: values['serverless-download'] ?? null});
    const database = await openInvoiceSelectors();
    let app;
    try {
        app = await startServer({appClass: GalleriesApplication, pages, assets, collections,
            hostname: values.host, port: Number(values.port)});
        for (const key of [ADVANCED_GALLERY, ASQUEEL_GALLERY]) await wireInvoiceDatabase(app.application, key, database);
    } catch (error) {
        try { if (app) await app.close(); } finally { await database.close(); await rm(pages, {recursive: true, force: true}); }
        throw error;
    }
    console.log(`Gramlot galleries (node): ${app.url}/`);
    for (const signal of ['SIGINT', 'SIGTERM']) {
        process.once(signal, async () => {
            try { await app.close(); } finally { await database.close(); await rm(pages, {recursive: true, force: true}); }
            process.exit(0);
        });
    }
}

// The tests import this module: start the server only when node runs this file.
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main();
