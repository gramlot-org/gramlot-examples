/** The Capacitor module has native page classes and separate browser Logic files. */
import {existsSync, readFileSync} from 'node:fs';
import {resolve, join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {GramlotServer, PageNotFound} from '@gramlot/gramlot/server';
import {registeredModules} from './gallery/modules.js';

const mount = 'mobile-application';

export function mobileApplication() {
    const shared = process.env.GRAMLOT_GALLERY_SHARED;
    if (!shared) return null;
    const root = resolve(shared, 'public-module/mobile_application');
    if (!existsSync(root)) return null;
    const catalog = JSON.parse(readFileSync(join(root, 'catalog.json'), 'utf8'));
    const [{entries}] = registeredModules([{catalog, mount:'/'+mount, integration:'/'+mount+'/device-provider.js'}]);
    const pages = join(root, 'native');
    const assets = {'/catalog.json': {file:join(root, 'catalog.json'), type:'application/json'}};
    for (const name of ['device-provider.js','barcode-test.png','barcode-test-code128.png']) {
        assets['/'+name] = {file:join(root, 'assets', name), type:name.endsWith('.js') ? 'text/javascript' : 'image/png'};
    }
    for (const name of ['index.css', 'index.js', ...entries.map(entry => entry.id+'.js')]) {
        assets['/'+name] = {file:join(root, 'pages', name), type:name.endsWith('.js') ? 'text/javascript' : 'text/css'};
    }
    class MobileServer extends GramlotServer {
        async resolvePage(path) {
            if (path === '/' || path === '/index') return (await import(pathToFileURL(join(pages, 'index.js')))).Page;
            const entry = entries.find(item => '/'+item.id === path);
            if (!entry) throw new PageNotFound('Unknown mobile page');
            return (await import(pathToFileURL(join(pages, entry.id+'.js')))).Page;
        }
        async resolveResources(path) {
            return {css:['/index.css'], js:path === '/' || path === '/index' ? [] : [{url:path+'.js', group:null}]};
        }
    }
    return {code:'mobile_application', mount, pages, assets, server:new MobileServer()};
}
