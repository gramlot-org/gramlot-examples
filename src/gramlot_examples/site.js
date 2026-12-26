#!/usr/bin/env node
/**
 * The site of the new galleries, on each host of gramlot-js-server. The Python counterpart is site.py.
 *
 * The start page and every gallery share one application at the site root.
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
import {join, sep} from 'node:path';

import {readFile} from 'node:fs/promises';
import {guide, navigation as guideNavigation} from './gallery/guide.js';
import {mobileApplication} from './mobile.js';
import {galleryLocalizer, sourceLanguage} from './gallery/localized.js';
import {GramlotFileServer} from '@gramlot/gramlot/server';
import {collections} from './gallery/collections.js';
import {LessonFolder, galleryApplicationClass} from './gallery/gallery-application.js';

const EXAMPLES = fileURLToPath(new URL('.', import.meta.url));
const START = join(EXAMPLES, 'start');
const aliasDefaults = await readFile(join(EXAMPLES, 'gallery/alias-defaults.js'), 'utf8');
const lessonAliases = new Map(Object.entries(JSON.parse(await readFile(join(EXAMPLES, 'lesson-aliases.json'), 'utf8'))));
// The galleries of the site: the public folder name and its pages folder in the package.
export const GALLERIES = {database_gallery:'database_gallery/pages', tutorial_gallery: 'tutorial_gallery/pages', gallery: 'pages', chart_gallery: 'chart_gallery/pages',
    asqueel_gallery: 'asqueel_gallery/pages', advanced_gallery: 'advanced_gallery/pages', examples_gallery: 'examples_gallery/pages',
    documentation_gallery: 'documentation_gallery/pages'};
// The hosts of gramlot-js-server: the name of the module and the name of its adapter class.
export const ADAPTERS = {node: 'Application', bun: 'Application'};

/** The additional file roots have no applications, channels or registered pages. */
class GalleryServer extends GramlotFileServer {
    static sourceLanguage = sourceLanguage;
    static localizer = galleryLocalizer;
    folders = new Map(Object.entries(GALLERIES).map(([code, folder]) =>
        [code, new GramlotFileServer(join(EXAMPLES, folder))]));

    async openPage(path, options) {
        const target = lessonAliases.get(path.replace(/^\/+|\/+$/g, ''));
        if (!target) return super.openPage(path, options);
        const page = await super.openPage('/' + target, options);
        if (target === 'gallery/07-tools/02-visual_source') return page;
        const script = `<script nonce="${page.nonce}">${aliasDefaults}</script>`;
        return {...page, html:page.html.replace('</head>', () => script + '</head>')};
    }

    async locatePage(path) {
        const route = path.replace(/^\/+|\/+$/g, '');
        const [code, ...local] = (lessonAliases.get(route) ?? route).split('/');
        if (this.folders.has(code)) return this.folders.get(code).locatePage(local.join('/'));
        return super.locatePage(path);
    }

    async *iterPageClasses() {
        yield* super.iterPageClasses();
        for (const folder of this.folders.values()) yield* folder.iterPageClasses();
    }

    async companionFile(path) {
        const [code, ...local] = path.replace(/^\/+/, '').split('/');
        if (this.folders.has(code)) return this.folders.get(code).companionFile('/' + local.join('/'));
        return super.companionFile(path);
    }

    async url(filename) {
        for (const [code, folder] of this.folders) {
            if (filename.startsWith(folder.pagesDir + sep)) return '/' + code + await folder.url(filename);
        }
        return super.url(filename);
    }
}

export async function applications(server, remoteEdit = false) {
    if (process.env.GRAMLOT_EDITORIAL_KEYS && (remoteEdit || process.env.GRAMLOT_LIVE_CODE ||
        process.env.GRAMLOT_LIVE_DIR || process.env.GRAMLOT_LIVE_LESSONS)) {
        throw new Error('Editorial mode cannot enable source editing or preview files');
    }
    const adapter = (await import(`@gramlot/gramlot-js-server/${server}`))[ADAPTERS[server]];
    const gallery = galleryApplicationClass(adapter);
    const mobile = mobileApplication(server);
    const navigation = new Map();
    const byUrl = new Map();
    const db = process.env.PGDATABASE
        ? await (await import('@gramlot/gramlot-js-server/gallery/base/asqueel')).openInvoiceDatabase() : null;

    class Galleries extends gallery {
        galleryNavigation = navigation;
        galleryTitles = byUrl;
        showMobile = mobile !== null;

        addStorageMount() {
            this.sections = Object.entries(GALLERIES).map(([code, folder]) =>
                new LessonFolder(this, code, join(EXAMPLES, folder)));
        }

        lessonGallery(filename) {
            return this.sections.find(section => filename.startsWith(section.pagesRoot + sep));
        }

        async initialize() {
            await super.initialize();
            if (db) this.invoices = await import('./base/report_data.js');
            const unavailable = new Set();
            for (const code of ['chart_gallery', 'asqueel_gallery']) {
                const catalog = join(EXAMPLES, GALLERIES[code], '..', 'catalog.json');
                const {families} = JSON.parse(await readFile(catalog, 'utf8'));
                for (const family of families) {
                    for (const example of family.examples) {
                        const path = family.folder + '/' + example.folder;
                        const page = await this.gramlotServer.resolvePage(code + '/' + path);
                        if (!this.gramlotServer.supportsPage(page)) unavailable.add(code + "/" + path);
                    }
                }
            }
            for (const {mount:code} of guide) {
                navigation.set(code, guideNavigation(code, unavailable, byUrl));
            }
            return this;
        }

        async shutdown() {
            await super.shutdown();
            if (db) await db.close();
        }
    }

    const directory = process.env.GRAMLOT_SITE_ICON_DIRECTORY ?? join(process.env.XDG_STATE_HOME ??
        join(homedir(), '.local', 'state'), 'gramlot', 'newgallery', 'icons');
    const mounts = [{code: 'galleries', mount: '', pages: START, appClass: Galleries, remoteEdit,
        server: new GalleryServer(START, {collections, reload: remoteEdit || process.env.GRAMLOT_LIVE_CODE === '1',
            siteIconDirectory: directory}),
        ...(db ? {db} : {})}];
    if (process.env.GRAMLOT_LIVE_DIR) {
        const keys = (process.env.GRAMLOT_LIVE_LESSONS ?? '').split(',').filter(key => /^[a-zA-Z0-9_-]+$/.test(key));
        mounts[0].assets = Object.fromEntries(keys.map(key => [`/gallery-live/${key}.json`,
            {file:join(process.env.GRAMLOT_LIVE_DIR, key + '.json'), type:'application/json'}]));
    }
    if (mobile) mounts.push(mobile);
    return mounts;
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
