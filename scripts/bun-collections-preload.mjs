/** Install the same import map before Bun resolves the test modules. */
import {mock} from 'bun:test';
import {createRequire} from 'node:module';
import {GramlotFileServer, collectionAssets} from '@gramlot/gramlot/server';
import {registerCollectionModules} from './register-collection-modules.mjs';

// Route jsdom to its complete npm undici package. Bun's built-in lacks interceptors.decompress.
const jsdomRequire = createRequire(import.meta.resolve('jsdom'));
const undici = jsdomRequire('undici/index.js');
mock.module('undici', () => undici);

const assets = collectionAssets();
await registerCollectionModules(Object.fromEntries(new GramlotFileServer('.').collections.map(({name,module}) => [
    '@gramlot/collections/'+name, assets.find(item => item.url === module).file.href])));
