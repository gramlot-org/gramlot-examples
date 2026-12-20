import {GalleryIndexPage} from '@gramlot/gramlot-examples/gallery';
import {navigation} from '../gallery/guide.js';

export class Page extends GalleryIndexPage {
    static title = 'Base';
    static indexUrl = null;
    static navigationSelection = 'overview';
    static navigation = navigation('gallery');

    get navigation() {
        return this.application?.galleryNavigation?.get('gallery') ?? super.navigation;
    }
}
