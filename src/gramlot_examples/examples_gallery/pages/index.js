import {GalleryIndexPage} from '@gramlot/gramlot-examples/gallery';
import {navigation} from '../../gallery/guide.js';

export class Page extends GalleryIndexPage {
    static title = 'Examples';
    static indexUrl = null;
    static navigationSelection = 'overview';
    static navigation = navigation('examples_gallery');

    get navigation() {
        return this.application?.galleryNavigation?.get('examples_gallery') ?? super.navigation;
    }
}
