import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'HTML basics';

    main(root) {
        root.h1(this.constructor.title);
        root.p('Declare elements, children and style attributes.');
    }
}
