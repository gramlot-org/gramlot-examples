import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'Labels and boxes';

    main(root) {
        root.h1(this.constructor.title);
        root.p('Use labels and boxes with native HTML elements.');
    }
}
