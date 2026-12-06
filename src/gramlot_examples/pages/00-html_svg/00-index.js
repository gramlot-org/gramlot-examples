import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'HTML and SVG basics';

    main(root) {
        root.h1(this.constructor.title);
        root.p('Build a page from HTML and SVG, style its elements, add labels and boxes, connect values and attributes to the Data store, and inspect Data and Source.');
    }
}
