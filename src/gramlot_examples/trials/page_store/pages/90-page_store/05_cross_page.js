import {Page as BasePage} from '@gramlot/gramlot/page';

export class Page extends BasePage {
    main(root) {
        const pane = root.contentPane({class: 'stack', padding: '24px', gap: '16px'});
        pane.a('Open sender window', {
            href: './02_customer_lookup', target: '_blank', rel: 'opener', id: 'open-sender',
        });
        pane.h2('Recipient page');
        pane.iframe({
            src: './02_customer_lookup', id: 'recipient-page',
            title: 'Recipient customer page', width: '100%', height: '650px',
        });
    }
}
