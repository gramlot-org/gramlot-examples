import {GalleryIndexPage} from '@gramlot/gramlot-examples/gallery';
import {navigation} from '../../gallery/guide.js';

export class Page extends GalleryIndexPage {
    static title = 'Asqueel';
    static indexUrl = null;
    static navigationSelection = 'overview';
    static navigation = navigation('asqueel_gallery');

    get navigation() {
        return this.application?.galleryNavigation?.get('asqueel_gallery') ?? super.navigation;
    }
}
