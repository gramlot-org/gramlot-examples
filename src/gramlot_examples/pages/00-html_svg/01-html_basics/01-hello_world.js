import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        root.h1('Hello, Gramlot!');
        root.p('This heading and paragraph come from a Source tree.');
    }
}
