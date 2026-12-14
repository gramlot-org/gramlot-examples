import {fileURLToPath} from 'node:url';

import {GalleryIndexPage, catalogNavigation} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryIndexPage {
    static title = 'Documentation';
    static navigation = catalogNavigation(fileURLToPath(new URL('../catalog.json', import.meta.url)));
}
