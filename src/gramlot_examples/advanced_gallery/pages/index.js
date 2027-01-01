import {GalleryIndexPage} from '@gramlot/gramlot-examples/gallery';
import {advancedCaption, navigation} from '../../gallery/guide.js';

export class Page extends GalleryIndexPage {
    static title = advancedCaption;
    static indexUrl = null;
    static navigationSelection = 'overview';
    static navigation = navigation('advanced_gallery');

    get navigation() {
        return this.application?.galleryNavigation?.get('advanced_gallery') ?? super.navigation;
    }
}
