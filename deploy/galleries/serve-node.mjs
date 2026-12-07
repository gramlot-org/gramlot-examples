/**
 * Serve the hosted gallery workspace at / and at each gallery mount. Each mount has its
 * own retained catalogue, lessons and assets. Documentation has a standalone gallery.
 *
 * Usage: node serve-node.mjs [--host HOST] [--port PORT] [--serverless-download URL]
 */
import {mobileMount,mobileRegistration,startMobile} from './serve-mobile.mjs';
import {request as forward, createServer} from 'node:http';
import {appendFile, mkdir, readFile, rename, writeFile} from 'node:fs/promises';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseArgs} from 'node:util';
import {startServer} from '@gramlot/gramlot-js-server/node';
import {openInvoiceSelectors} from '@gramlot/gramlot-js-server/gallery/base/asqueel';

// startGallery is the launcher of the gallery in @gramlot/gramlot-js-server.
const {startGallery} = await import(new URL('./gallery.mjs', import.meta.resolve('@gramlot/gramlot-js-server/node')));
const examples = dirname(fileURLToPath(import.meta.resolve('@gramlot/gramlot-examples')));
const workspaceModule = import.meta.resolve('@gramlot/gramlot-examples/gallery/workspace.js');

const {values} = parseArgs({options: {
    host: {type: 'string', default: '127.0.0.1'},
    port: {type: 'string', default: '8080'},
    'serverless-download': {type: 'string'},
}});

function catalogue(name) {
    return [join(examples, name, 'catalog.json'), join(examples, name, 'pages')];
}

async function startWorkspaceGallery(key, options) {
    const app = await startGallery({...options, mountPath: '/' + key});
    try {
        const cataloguePage = join(app.pages, 'catalogue.js');
        await rename(join(app.pages, 'index.js'), cataloguePage);
        await rename(join(app.pages, 'index_aux.js'), join(app.pages, 'catalogue_aux.js'));
        await appendFile(cataloguePage, `\nimport {GALLERIES} from ${JSON.stringify(workspaceModule)};
Page.workspaceGallery = ${JSON.stringify(key)};
Page.galleryModules = ${JSON.stringify(key === 'gallery' ? [mobileRegistration] : [])};
Page.title = GALLERIES[Page.workspaceGallery].title;
`);
        // startGallery has already imported index.js to discover collection declarations.
        // The native directory-page route gives the workspace its own module identity at /.
        const workspace = join(app.pages, 'index');
        await mkdir(workspace);
        await writeFile(join(workspace, 'index.js'), `import {GalleryWorkspace} from ${JSON.stringify(workspaceModule)};
export class Page extends GalleryWorkspace {
    static initialGallery = ${JSON.stringify(key)};
}
`);
        await writeFile(join(workspace, 'index_aux.js'), `export {WorkspaceLogic as Logic} from "/${key}/gallery/dist/gallery.js";\n`);
        return app;
    } catch (error) {
        await app.close();
        throw error;
    }
}

async function catalogsOf(name) {
    const pairs = JSON.parse(await readFile(join(examples, name, 'catalogs.json'), 'utf8'));
    return pairs.map(([catalog, pages]) => [join(examples, catalog), join(examples, pages)]);
}
async function startDatabaseGallery(name) {
    const database = await openInvoiceSelectors();
    let app;
    try {
        const catalogs = await catalogsOf(name);
        app = await startWorkspaceGallery(name, {websocket: true, catalogs});
        const relations = [
            ['89-invoice-relations/01-invoice_relations', database.selectors],
            ['89-invoice-relations/02-model_tree', database.queries],
            ['89-invoice-relations/03-customer_invoices', database.queries],
        ];
        const pages = [
            ['81-asqueel/01-state_customers', database.selectors],
            ['81-asqueel/02-checkbox_customers', database.selectors],
            ['82-grid-database/02-invoice_rows', database.queries],
            ['87-db-selection/01-customer_list', database.selectors],
            ['88-db-record/01-customer_record', database.selectors],
            ...relations,
        ];
        for (const [route, service] of pages) {
            const Page = await app.gramlotServer.resolvePage('/pages/' + route);
            Page.prototype.database = service;
        }
        return {...app, async close() {
            try { await app.close(); } finally { await database.close(); }
        }};
    } catch (error) {
        try { if (app) await app.close(); } finally { await database.close(); }
        throw error;
    }
}

const galleries = {
    tutorial_gallery: await startWorkspaceGallery('tutorial_gallery', {catalogs: await catalogsOf('tutorial_gallery')}),
    gallery: await startWorkspaceGallery('gallery', {serverlessDownloadUrl: values['serverless-download'] ?? null}),
    chart_gallery: await startWorkspaceGallery('chart_gallery', {catalogs: await catalogsOf('chart_gallery')}),
    advanced_gallery: await startDatabaseGallery('advanced_gallery'),
    asqueel_gallery: await startDatabaseGallery('asqueel_gallery'),
    documentation_gallery: await startGallery({mountPath: '/documentation_gallery',
        catalogs: [catalogue('documentation_gallery')]}),
};
const mobileApp = await startMobile();
const tabPage = await startServer({pages: join(galleries.tutorial_gallery.pages, 'index')});

const server = createServer((incoming, outgoing) => {
    const segment = new URL(incoming.url, 'http://localhost').pathname.split('/')[1];
    const target = new URL(incoming.url.startsWith(mobileMount + '/') ? mobileApp.url : Object.hasOwn(galleries, segment) ? galleries[segment].url : tabPage.url);
    const proxied = forward({hostname: target.hostname, port: target.port, method: incoming.method,
        path: incoming.url, headers: incoming.headers}, answer => {
        outgoing.writeHead(answer.statusCode, answer.headers);
        answer.pipe(outgoing);
    });
    proxied.on('error', error => {
        console.error(error);
        if (!outgoing.headersSent) outgoing.writeHead(502, {'Content-Type': 'text/plain'});
        outgoing.end('Bad gateway');
    });
    incoming.pipe(proxied);
});
server.on('upgrade', (request, socket, head) => {
    const path = new URL(request.url, 'http://localhost').pathname;
    const gallery = ['advanced_gallery','asqueel_gallery'].find(key=>path === '/' + key + '/gramlot/store');
    if (gallery) {
        galleries[gallery].server.emit('upgrade', request, socket, head);
    } else {
        socket.end('HTTP/1.1 404 Not Found\r\nConnection: close\r\nContent-Length: 0\r\n\r\n');
    }
});
await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(Number(values.port), values.host, resolve);
});
console.log(`Gramlot galleries (node): http://${values.host}:${server.address().port}/`);
for (const signal of ['SIGINT', 'SIGTERM']) {
    process.once(signal, async () => {
        server.close();
        await Promise.all([...Object.values(galleries), tabPage, mobileApp].map(app => app.close()));
        process.exit(0);
    });
}
