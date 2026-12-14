/** Introduction to a gallery lesson group. */
import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = "Selecting values";

    main(root) {
        const main_content = root.main({class:"example-page stack", padding:"24px"});
        main_content.h1(this.constructor.title);
        main_content.p("For a few visible options, compare a single stored code with individual radio flags in Single choice. For a longer list, use a filtering select to store the selected code. Use a combo box when users may enter a value outside the list.");
    }
}
