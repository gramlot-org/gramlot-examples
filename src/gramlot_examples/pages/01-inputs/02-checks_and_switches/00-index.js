/** Introduction to a gallery lesson group. */
import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = "Checkboxes and switches";

    main(root) {
        const main_content = root.main({class:"example-page stack", padding:"24px"});
        main_content.h1(this.constructor.title);
        main_content.p("Use Boolean fields to compare two presentations of one preference. Use checkBoxText when several choices may be true at once. Hierarchical choices shows what happens when a checked branch loads its children.");
    }
}
