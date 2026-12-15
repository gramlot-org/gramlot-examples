import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'Asqueel gallery';

    main(root) {
        const pane = root.main({padding:'24px', class:'gallery-directory-page'});
        pane.h1(this.constructor.title);
        pane.p('Explore the invoice model through read-only PostgreSQL queries. Start with a customer and follow the related invoices and products.');
    }
}
