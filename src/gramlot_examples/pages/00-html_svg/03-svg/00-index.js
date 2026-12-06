import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'SVG drawing';

    main(root) {
        root.h1(this.constructor.title);
        root.p('Declare SVG shapes in the same Source tree.');
    }
}
