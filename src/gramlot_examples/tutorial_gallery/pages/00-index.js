import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'Tutorial gallery';

    main(root) {
        const welcome = root.main({class: 'gallery-directory-page', padding: '24px'});
        welcome.h1('Build a customer directory');
        welcome.p('Start with Make a name update a greeting. In four short steps you will edit a customer, reuse an address form, reveal a summary and browse a list of customers.');
        welcome.p('Open each lesson in order. Try its controls, read the explanation and use Code to find the binding that made the page react. Each step starts with fresh local data.');
    }
}
