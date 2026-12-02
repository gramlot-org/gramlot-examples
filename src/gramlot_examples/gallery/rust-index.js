// The Rust gallery uses the shared gallery page and its browser Logic.
import {Bag} from '@gramlot/gramlot';
import {GalleryPage} from '@gramlot/gramlot-examples/gallery/gallery-page.js';

export class RustGallery extends GalleryPage {
    static codeLanguage = 'Rust';
    static get families() { return this.catalog.content; }
    static get filters() { return this.catalog.rules; }
    static get navigation() {
        return this.rootNavigation(Bag.fromTytx(this.catalog.directories[JSON.stringify(['', null])]));
    }
    navigation_section({directory,filter = null}) {
        const bag = Bag.fromTytx(this.constructor.catalog.directories[JSON.stringify([directory,filter])]);
        return directory ? bag : this.constructor.rootNavigation(bag);
    }
}
RustGallery.registerEndpoint('navigation_section');
