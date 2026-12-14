/** A filesystem navigation page for the gallery. */
import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'Nested directory';

    main(root) {
        const main_content = root.main({padding:'24px', class:'gallery-directory-page'});
        main_content.h1(this.constructor.title);
        main_content.p('This directory has its own index page. Expand its arrow to load the child page; selecting this label opens the directory page independently.');
    }
}
