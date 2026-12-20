import {GalleryIndexPage} from '@gramlot/gramlot-examples/gallery';
import {navigation} from '../../gallery/guide.js';

export class Page extends GalleryIndexPage {
    static title = 'Charts';
    static indexUrl = null;
    static navigationSelection = 'overview';
    static navigation = navigation('chart_gallery');

    get navigation() {
        return this.application?.galleryNavigation?.get('chart_gallery') ?? super.navigation;
    }
}
