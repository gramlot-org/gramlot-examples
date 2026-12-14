/**
 * Serve one folder of JavaScript pages with the core GramlotFileServer: `node scripts/serve_pages.mjs <folder> <port>`.
 *
 * The counterpart of `serve_pages.py` on the same page protocol: the runtime at `runtimeUrl`, the
 * core themes under `/themes/`, the `.js` and `.css` files of `companionFile` (the page
 * modules, whose `Logic` the browser imports, and the requires of the page classes), the pages, and `rpc` (the request envelope,
 * answered by `call`) and `close` as POST.
 * No Content-Security-Policy, as with the default of the adapters: the inline
 * expressions and actions of the pages (for example the click of e10 and e13) need eval.
 */
import {readFile, realpath} from 'node:fs/promises';
import {createServer} from 'node:http';
import {dirname, extname, join, resolve, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {GramlotFileServer, InvalidRequest, PageNotFound, runtimeAsset, collectionAssets} from '@gramlot/gramlot/server';

import {buildGallery} from '../src/gramlot_examples/index.js';

const MEDIA_TYPES = {'.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8'};
const THEMES = dirname(dirname(fileURLToPath(import.meta.resolve('@gramlot/gramlot/themes/gramlot-base/theme.css'))));

/** The file `relative` below `root` when its real path stays there and its type is served, else null. */
async function servedFile(root, relative) {
    try {
        const real = await realpath(join(root, ...relative.split('/').filter(Boolean)));
        return real.startsWith((await realpath(root)) + sep) && MEDIA_TYPES[extname(real)] ? real : null;
    } catch {
        return null;
    }
}

export function servePages(folder, port) {
    const pages = resolve(folder);
    const {assets, collections, families} = buildGallery();
    const pageRoutes = Object.fromEntries(families.flatMap(family => family.examples
        .map(example => [example.key, `${family.folder}/${example.folder}`])));
    const server = new GramlotFileServer(pages, {collections});
    const collectionRoots = collectionAssets().map(({url, file}) => ({
        prefix: url.slice(0, url.lastIndexOf("/") + 1), root: dirname(fileURLToPath(file)),
    }));
    return createServer(async (request, response) => {
        const reply = (status, body, type) => {
            response.writeHead(status, {'Content-Type': type});
            response.end(body);
        };
        const path = request.url.split('?')[0];
        try {
            if (request.method === 'GET') {
                const collection = collectionRoots.find(({prefix}) => path.startsWith(prefix));
                if (collection) {
                    const file = await servedFile(collection.root, path.slice(collection.prefix.length));
                    return file ? reply(200, await readFile(file), MEDIA_TYPES[extname(file)]) : reply(404, 'Not found', 'text/plain');
                }
                if (assets[path]) return reply(200, await readFile(assets[path].file), assets[path].type);
                if (path === server.markdownUrl) return reply(200, await readFile(runtimeAsset('gramlot-markdown.js')), MEDIA_TYPES['.js']);
                if (path === server.runtimeUrl) return reply(200, await readFile(runtimeAsset()), MEDIA_TYPES['.js']);
                if (path.startsWith('/themes/') || /\.(js|css)$/.test(path)) {
                    // The page modules and companions below the pages folder, and the requires of the page classes.
                    const file = path.startsWith('/themes/')
                        ? await servedFile(THEMES, path.slice('/themes/'.length)) : await server.companionFile(decodeURIComponent(path));
                    return file ? reply(200, await readFile(file), MEDIA_TYPES[extname(file)]) : reply(404, 'Not found', 'text/plain');
                }
                const opened = await server.openPage(pageRoutes[path.split('/').at(-1)] ?? path);
                return reply(200, opened.html, 'text/html; charset=utf-8');
            }
            const chunks = [];
            for await (const chunk of request) chunks.push(chunk);
            const body = Buffer.concat(chunks).toString();
            if (path === server.closeUrl) {
                server.closePage(JSON.parse(body).pageId);
                return reply(200, '{}', 'application/json');
            }
            if (path === server.rpcUrl) return reply(200, await server.call(body), 'application/jsonl');
            return reply(404, 'Not found', 'text/plain');
        } catch (error) {
            if (error instanceof PageNotFound) return reply(404, 'Not found', 'text/plain');
            if (error instanceof InvalidRequest) return reply(400, 'Invalid envelope', 'text/plain');
            throw error;
        }
    }).listen(port, '127.0.0.1');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const [folder, port] = process.argv.slice(2);
    const server = servePages(folder, Number(port));
    server.on('listening', () => console.log(`http://127.0.0.1:${server.address().port}`));
}
