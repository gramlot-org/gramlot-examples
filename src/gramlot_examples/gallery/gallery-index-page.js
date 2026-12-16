import {IndexPage} from '@gramlot/gramlot/page';
import {INDEX, lessonUrl} from './lesson-url.js';

/** Catalogue navigation, including requests from a lesson link. */
export class GalleryIndexPage extends IndexPage {
    static sidebarTools = [];
    top = undefined;
    static indexUrl = lessonUrl(INDEX);
    static module_url = import.meta.url;
    static js_requires = 'gallery_index_page';

    behavior(shell) {
        super.behavior(shell);
        shell.dataController({func: 'gramlot.gallery_index.closePhoneDrawer', active: '^.active', _onStart: true});
        shell.dataController({func: 'gramlot.gallery_index.openLesson', subscribe_galleryOpen: true,
            navigation: '=.navigation', tree: shell.value.getNode('frame.left.tree')});
    }
}
