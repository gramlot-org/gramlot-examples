import {fileURLToPath} from 'node:url';

import {GalleryIndexPage, catalogNavigation} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryIndexPage {
    static title = 'Asqueel';
    static navigation = catalogNavigation(fileURLToPath(new URL('../catalog.json', import.meta.url)));

    get navigation() {
        return this.application ? this.application.galleryNavigation.get('asqueel_gallery') : super.navigation;
    }
}
