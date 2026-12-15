#!/usr/bin/env node
/**
 * The site of the new galleries, on each host of gramlot-js-server. The Python counterpart is site.py.
 *
 * The site has one application for each gallery of `GALLERIES` and one for the start page. The start page is
 * at the site root. Each gallery has its name in the URL and serves its pages folder of the package
 * `@gramlot/gramlot-examples`. The application class of a gallery adds its own storage mount. The mounts
 * share the site icon settings directory outside the package.
 *
 * The command `gramlot-gallery` of the package starts the site. The default host is Node.js:
 *
 *     npx gramlot-gallery --port 8790
 *     bunx --bun gramlot-gallery --server bun --port 8790
 *
 * The command needs the package `@gramlot/gramlot-js-server`.
 *
 * With `--remote-edit` the Code panel of a lesson saves the JavaScript file of the lesson in the package.
 */
import {realpathSync} from 'node:fs';
import {parseArgs} from 'node:util';
import {fileURLToPath} from 'node:url';
import {homedir} from 'node:os';
import {join} from 'node:path';

import {readFile} from 'node:fs/promises';
import {catalogNavigation} from './gallery/catalog-navigation.js';
import {mobileApplication} from './mobile.js';
import {galleryApplicationClass} from './gallery/gallery-application.js';

const EXAMPLES = fileURLToPath(new URL('.', import.meta.url));
const START = join(EXAMPLES, 'start');
// The galleries of the site: the code of the application and its pages folder in the package.
export const GALLERIES = {tutorial_gallery: 'tutorial_gallery/pages', gallery: 'pages', chart_gallery: 'chart_gallery/pages',
    asqueel_gallery: 'asqueel_gallery/pages', advanced_gallery: 'advanced_gallery/pages', examples_gallery: 'examples_gallery/pages',
    documentation_gallery: 'documentation_gallery/pages'};
// The hosts of gramlot-js-server: the name of the module and the name of its adapter class.
export const ADAPTERS = {node: 'Application', bun: 'Application'};

/**
 * Return the applications of the site on `server`.
 *
 * Each item has the keys of a declaration of `siteApplications`. `createSite` and `startSite` of the
 * modules `node` and `bun` take the same list. A gallery has no `mount`: its mount is its `code`.
 * `remoteEdit` true lets the index page of a gallery save the JavaScript file of a lesson: use it only
 * on a local server.
 *
 * The hosts of gramlot-js-server have no WebSocket channel: the lessons with a PageStore do not start.
 */
export async function applications(server, remoteEdit = false) {
    const adapter = (await import(`@gramlot/gramlot-js-server/${server}`))[ADAPTERS[server]];
    const gallery = galleryApplicationClass(adapter);
    const mobile = mobileApplication(server);
    const navigation = new Map();
    const db = process.env.PGDATABASE
        ? await (await import('@gramlot/gramlot-js-server/gallery/base/asqueel')).openInvoiceDatabase() : null;

    class CatalogGallery extends gallery {
        async initialize() {
            await super.initialize();
            if (db) this.invoices = await import('./base/report_data.js');
            const catalog = join(this.pagesRoot, '..', 'catalog.json');
            const {families} = JSON.parse(await readFile(catalog, 'utf8'));
            const lessons = [];
            for (const family of families) {
                for (const example of family.examples) {
                    const path = family.folder + '/' + example.folder;
                    if (this.gramlotServer.supportsPage(await this.gramlotServer.resolvePage(path))) lessons.push(path);
                }
            }
            this.hostedNavigation = catalogNavigation(catalog, lessons);
            navigation.set(this.code, this.hostedNavigation);
            return this;
        }

        async shutdown() {
            await super.shutdown();
            if (db && this.code === 'asqueel_gallery') await db.close();
        }
    }

    class Start extends adapter {
        galleryNavigation = navigation;
        showMobile = mobile !== null;
    }

    const galleries = Object.entries(GALLERIES).map(([code, folder]) => {
        const catalog = ['asqueel_gallery', 'chart_gallery'].includes(code);
        return {code, pages: join(EXAMPLES, folder), appClass: catalog ? CatalogGallery : gallery, remoteEdit,
            ...(catalog && db ? {db} : {})};
    });
    if (mobile) galleries.push(mobile);
    const directory = process.env.GRAMLOT_SITE_ICON_DIRECTORY ?? join(process.env.XDG_STATE_HOME ??
        join(homedir(), '.local', 'state'), 'gramlot', 'newgallery', 'icons');
    return [...galleries, {code:'start', mount:'', pages:START, appClass:Start}]
        .map(mount => ({...mount,siteIconDirectory:directory}));
}

export async function main() {
    const {values: options} = parseArgs({options: {
        server: {type: 'string', default: 'node'}, host: {type: 'string', default: '127.0.0.1'},
        port: {type: 'string', default: '8790'}, 'remote-edit': {type: 'boolean', default: false}}});
    if (!Object.hasOwn(ADAPTERS, options.server)) throw new TypeError(`Unknown server: ${options.server}`);
    const {startSite} = await import(`@gramlot/gramlot-js-server/${options.server}`);
    const mounts = await applications(options.server, options['remote-edit']);
    const app = await startSite(mounts,
        {hostname: options.host, port: Number(options.port)});
    console.log(`New galleries (${options.server}): ${app.url}/`);
    for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, async () => {
        await app.close();
        process.exit(0);
    });
}

// The command of the package is a link to this file: compare the real path.
if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
