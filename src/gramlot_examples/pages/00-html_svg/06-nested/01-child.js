/** A filesystem navigation page for the gallery. */
import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'Nested child page';

    main(root) {
        const main_content = root.main({padding:'24px', class:'gallery-directory-page'});
        main_content.h1(this.constructor.title);
        main_content.p('This is an ordinary page inside a nested directory. Switch between its tab and the directory tab to keep both pages open.');
    }
}
