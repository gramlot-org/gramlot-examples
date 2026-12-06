import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'Advanced gallery';

    main(root) {
        const pane = root.main({padding:'24px', class:'gallery-directory-page'});
        pane.h1(this.constructor.title);
        pane.p('What do you need from the server? Choose DB Select for a customer ID, DB Selection for a list, or DB Record to read one customer after confirmation.');
        pane.p('Use the Asqueel lessons to distinguish the model from the data. The model tree shows which relationships exist; the customer tree lets you open an actual invoice and inspect its products.');
        pane.p('For two views that must stay synchronized, open Bidirectional Bag binding. For an operation that should happen once when requested, open Publish a customer request.');
    }
}
