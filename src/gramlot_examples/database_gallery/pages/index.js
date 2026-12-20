import {GalleryIndexPage} from '@gramlot/gramlot-examples/gallery';
import {navigation} from '../../gallery/guide.js';

export class Page extends GalleryIndexPage {
    static title = 'Database';
    static indexUrl = null;
    static navigationSelection = 'overview';
    static navigation = navigation('database_gallery');

    get navigation() {
        return this.application?.galleryNavigation?.get('database_gallery') ?? super.navigation;
    }
}
