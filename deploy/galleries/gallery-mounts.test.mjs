import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {createSite} from '@gramlot/gramlot-js-server/node';
import {applications, GALLERIES} from '../../src/gramlot_examples/site.js';

test('device pages are optional and have their own mount and resources', async t => {
    const {PGDATABASE, GRAMLOT_GALLERY_SHARED} = process.env;
    t.after(() => {
        for (const [key, value] of Object.entries({PGDATABASE, GRAMLOT_GALLERY_SHARED})) {
            if (value === undefined) delete process.env[key];
            else process.env[key] = value;
        }
    });
    delete process.env.PGDATABASE;
    delete process.env.GRAMLOT_GALLERY_SHARED;
    assert.deepEqual((await applications('node')).map(item => item.code), [...Object.keys(GALLERIES), 'start']);
    process.env.GRAMLOT_GALLERY_SHARED = fileURLToPath(new URL('.', import.meta.url));
    const {entries} = JSON.parse(await readFile(new URL('public-module/mobile_application/catalog.json', import.meta.url)));
    const site = await createSite(await applications('node'));
    t.after(() => site.shutdown());
    const get = path => site.fetch(new Request('http://localhost' + path));
    const mount = '/mobile-application/';
    for (const path of ['/', '/gallery/', '/tutorial_gallery/', '/advanced_gallery/', mount]) {
        assert.equal((await get(path)).status, 200, path);
    }
    assert.deepEqual((await (await get(mount + 'catalog.json')).json()).entries, entries);
    for (const {id, requires} of entries) {
        assert.equal((await get(mount + id)).status, requires.length ? 404 : 200, id);
        if (!requires.length) assert.equal((await get(mount + id + '.js')).status, 200, id);
    }
    for (const name of ['index.css', 'index.js', 'device-provider.js', 'barcode-test.png', 'barcode-test-code128.png']) {
        assert.equal((await get(mount + name)).status, 200, name);
    }
    for (const gallery of ['advanced_gallery', 'asqueel_gallery']) {
        assert.equal((await get('/'+gallery+'/81-asqueel/01-state_customers')).status, 404);
    }
});
