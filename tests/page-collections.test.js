import test from 'node:test';
import assert from 'node:assert/strict';
import {readdir} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {toTytx} from '@gramlot/gramlot';
import {readAnswer} from '@gramlot/gramlot/documents';
import {GramlotFileServer, Page, PageNotFound} from '@gramlot/gramlot/server';
import {Page as GalleryPage} from '../src/gramlot_examples/gallery/page.js';
import {collections} from '../src/gramlot_examples/gallery/collections.js';
import {buildGallery} from '../src/gramlot_examples/index.js';

const pages=fileURLToPath(new URL('../src/gramlot_examples/pages/',import.meta.url));
/** Open the page `route` of `server` and return its main Source as .tytxl text. */
async function sourceWire(server, route) {
    const opened = await server.openPage(`/${route}`);
    const request = toTytx({id: '1', pageId: opened.pageId, contentType: 'source', name: 'main', params: {}});
    const [response, blocks] = readAnswer(await server.call(request));
    server.closePage(opened.pageId);
    assert.ok(!('error' in response), `${route}: ${JSON.stringify(response)}`);
    return [...blocks[0].toTytxl()].join('');
}

/** The route of each Page class below `root`: one route for each class, in the order of the files. */
async function pageRoutes(server, root, suffix) {
    const files = [];
    const visit = async directory => {
        for (const entry of await readdir(directory, {withFileTypes: true})) {
            if (entry.isDirectory()) await visit(join(directory, entry.name));
            else if (entry.name.endsWith(suffix)) files.push(join(directory, entry.name).slice(root.length));
        }
    };
    await visit(root);
    const routes = [], seen = new Set();
    for (const file of files.sort()) {
        const logical = file.slice(0, -suffix.length);
        if (logical.endsWith('_aux') || logical.split('/').some(part => part.startsWith('_') || part.startsWith('.'))) continue;
        let PageClass;
        try { PageClass = await server.resolvePage(logical); }
        catch (error) { if (error instanceof PageNotFound) continue; throw error; }
        if (typeof PageClass === 'function' && PageClass.prototype instanceof Page && !seen.has(PageClass)) {
            seen.add(PageClass);
            routes.push(logical);
        }
    }
    return routes;
}

test('every JavaScript page builds with environment collection declarations',async()=>{
 const server=new GramlotFileServer(pages,{collections});
 const routes=await pageRoutes(server,pages,'.js');
 for(const route of routes)assert.ok(await sourceWire(server,route));
 assert.ok(routes.length>=118,`Discovered ${routes.length} pages`);
});
test('basic pages see all environment components and metadata descriptors',async()=>{
 const server=new GramlotFileServer(pages,{collections});
 const basic=await server.resolvePage('01-inputs/01-text/01-textbox');
 assert.deepEqual(basic.gramlots,[]);
 assert.deepEqual(server.pageCollections(basic).map(c=>c.name).sort(),server.collections.map(c=>c.name).sort());
 assert.deepEqual(server.pageCollections(await server.resolvePage('00-index')).map(c=>c.name).sort(),server.collections.map(c=>c.name).sort());
 assert.deepEqual(GalleryPage.gramlots,collections);
 // typst is outside the standard set (gramlot-org/gramlot#84): only its lesson declares it.
 assert.ok(!server.collections.some(c=>c.name==='typst'));
 const typst=await server.resolvePage('06-editors/05-typst');
 assert.deepEqual(typst.gramlots.map(c=>c.name),['typst']);
 assert.ok(server.pageCollections(typst).some(c=>c.name==='typst'));
 const codes=await server.resolvePage('06-editors/08-qr_barcodes');
 assert.ok(server.collections.some(c=>c.name==='drawing'));
 assert.ok(!server.collections.some(c=>c.name==='barcodes'));
 assert.deepEqual(codes.gramlots.map(c=>c.name),['barcodes']);
 const gallery=buildGallery();
 for(const collection of gallery.collections)assert.equal(gallery.assets[`/gallery/dist/${collection.name}/descriptor.js`].type,'text/javascript');
});
