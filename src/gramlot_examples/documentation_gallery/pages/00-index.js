import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const pane = root.main({padding: '24px'});
        pane.h1('Documentation gallery');
        pane.p('Interactive examples accompanying the Gramlot developer manual.');
    }
}
