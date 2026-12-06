/**
 * The site of the new galleries, on each host of gramlot-js-server. The Python counterpart is site.py.
 *
 * The site has one application for each gallery of `GALLERIES` and one for the start page. The start page is
 * at the site root. Each gallery has its name in the URL and serves its pages folder of the package
 * `@gramlot/gramlot-examples`. The application class of a gallery adds its own storage mount. The site
 * writes no file: each application reads the files of the repository.
 *
 * Run it from the folder of the repository. The default host is Node.js:
 *
 *     node deploy/new_gallery/site.mjs --port 8790
 *     bun deploy/new_gallery/site.mjs --server bun --port 8790
 *
 * With `--remote-edit` the Code panel of a lesson saves the JavaScript file of the lesson in the repository.
 */
import {parseArgs} from 'node:util';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';

import {galleryApplicationClass} from '@gramlot/gramlot-examples/gallery/gallery-application.js';

const EXAMPLES = fileURLToPath(new URL('../../src/gramlot_examples', import.meta.url));
const START = fileURLToPath(new URL('./start', import.meta.url));
// The galleries of the site: the code of the application and its pages folder in the package.
export const GALLERIES = {tutorial_gallery: 'tutorial_gallery/pages', gallery: 'pages', chart_gallery: 'chart_gallery/pages',
    advanced_gallery: 'advanced_gallery/pages', documentation_gallery: 'documentation_gallery/pages'};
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
    const galleries = Object.entries(GALLERIES).map(([code, folder]) =>
        ({code, pages: join(EXAMPLES, folder), appClass: gallery, remoteEdit}));
    return [...galleries, {code: 'start', mount: '', pages: START, appClass: adapter}];
}

async function main() {
    const {values: options} = parseArgs({options: {
        server: {type: 'string', default: 'node'}, host: {type: 'string', default: '127.0.0.1'},
        port: {type: 'string', default: '8790'}, 'remote-edit': {type: 'boolean', default: false}}});
    if (!Object.hasOwn(ADAPTERS, options.server)) throw new TypeError(`Unknown server: ${options.server}`);
    const {startSite} = await import(`@gramlot/gramlot-js-server/${options.server}`);
    const app = await startSite(await applications(options.server, options['remote-edit']),
        {hostname: options.host, port: Number(options.port)});
    console.log(`New galleries (${options.server}): ${app.url}/`);
    for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, async () => { await app.close(); process.exit(0); });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
