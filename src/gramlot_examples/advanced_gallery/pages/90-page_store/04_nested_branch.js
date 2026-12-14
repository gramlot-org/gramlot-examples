import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = 'Nested customer branch';

    main(root) {
        const pane = root.contentPane({class: 'stack', padding: '12px', gap: '12px'});
        pane.h2(Page.title);
        pane.p('This frame has a child of its own. The child uses the same publish API and needs no knowledge of the parent chain.');
        pane.a('Open a window from this branch', {
            href: './02_customer_lookup', target: '_blank', rel: 'opener', id: 'open-branch-window',
        });
        pane.iframe({
            src: './02_customer_lookup', title: 'Nested customer page',
            id: 'nested-customer', width: '100%', height: '560px',
        });
    }
}
