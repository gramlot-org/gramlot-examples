import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const pane = root.contentPane({class: 'stack', padding: '24px', gap: '16px'});
        pane.a('Open a connected customer window', {
            href: './02_customer_lookup', target: '_blank', rel: 'opener', id: 'open-family-window',
        });
        pane.h2('Direct iframe');
        pane.iframe({
            src: './02_customer_lookup', title: 'Direct customer page',
            id: 'direct-customer', width: '100%', height: '560px',
        });
        pane.h2('Nested iframe');
        pane.iframe({
            src: './04_nested_branch', title: 'Intermediate page with a customer iframe',
            id: 'customer-branch', width: '100%', height: '700px',
        });
    }
}
