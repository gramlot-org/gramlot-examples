import {Bag, PageStore as BasePageStore} from '@gramlot/gramlot/page';
import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const pane = root.main({datapath: 'view', class: 'stack', padding: '24px', max_width: '720px'});
        const fields = pane.formlet({col_min_width: '14rem'});
        fields.textbox({id: 'current-page-id', lbl: 'This page ID', value: this.pageId, readonly: true});
        pane.a('Open a connected copy', {
            href: './02_customer_lookup', target: '_blank', rel: 'opener', id: 'open-connected-copy',
        });
        pane.dataBinder({destination_path: '.customer', server_path: 'customer'});
        fields.textbox({id: 'customer-key', lbl: 'Customer ID', value: '^.requested_pkey', placeholder: '1 or 2'});
        pane.button('Load customer', {
            id: 'load-customer', pkey: '=.requested_pkey',
            action: "gramlot.publish({topic: 'load_customer', server: true}, {pkey});",
        });
        const results = pane.formlet({columns: 3, col_min_width: '12rem'});
        results.div('^.customer?status', {lbl: 'Status', id: 'customer-status'});
        results.div('^.customer?pkey', {lbl: 'Loaded ID', id: 'loaded-key'});
        results.div('^.customer.record.name', {lbl: 'Name', id: 'customer-name'});
        results.div('^.customer.record.email', {lbl: 'Email', id: 'customer-email'});
        results.div('^.customer.error', {lbl: 'Error', id: 'customer-error'});
        results.div('^.customer?sender_page_id', {lbl: 'Published by page', id: 'sender-page-id'});

        pane.dataController({
            subscribe_customer_loaded: true,
            script: `
                this.SET('.notification.record', record);
                this.SET('.notification.pkey', pkey);
                this.SET('.notification.sender', _subscription_metadata.pageId);
            `,
        });
        const events = pane.formlet({columns: 3, col_min_width: '12rem'});
        events.div('^.notification.pkey', {lbl: 'Server event — customer ID', id: 'event-customer-key'});
        events.div('^.notification.record.name', {lbl: 'Server event — name', id: 'event-customer-name'});
        events.div('^.notification.sender', {lbl: 'Server event — PageStore ID', id: 'event-store-id'});

        const remote = pane.details({id: 'cross-page-controls'});
        remote.summary('Publish to another page');
        const recipient = remote.formlet({columns: 1});
        recipient.textbox({lbl: 'Recipient page ID', id: 'target-page-id', value: '^.target_page_id'});
        remote.button('Load on recipient page', {
            id: 'load-on-recipient', pkey: '=.requested_pkey', targetPageId: '^.target_page_id',
            disabled: '==!targetPageId',
            action: `
                this.SET('.delivery', 'Sending');
                gramlot.publish({topic: 'load_customer', server: true, pageId: targetPageId}, {pkey}).then(
                    () => this.SET('.delivery', 'Accepted'),
                    error => this.SET('.delivery', error.code + ': ' + error.message)
                );
            `,
        });
        remote.div('^.delivery', {lbl: 'Publication', id: 'delivery-status'});
    }

}

const customers = new Map([
    ['1', {name: 'Mario Rossi', email: 'mario@example.com'}],
    ['2', {name: 'Anna Bianchi', email: 'anna@example.com'}],
]);

export class PageStore extends BasePageStore {
    main(root) {
        this.data.setItem('customer', new Bag({record: new Bag(), error: ''}), {status: 'unset'});
        root.dataController({func: 'loadCustomer', subscribe_load_customer: true});
    }

    loadCustomer(node, {pkey, _subscription_metadata}) {
        const customer = this.data.getNode('customer');
        const sender = _subscription_metadata.pageId;
        this.data.setItem('customer.error', '');
        customer.setAttr({status: 'loading', sender_page_id: sender});
        if (!customers.has(pkey)) {
            this.data.setItem('customer.error', 'Customer not found');
            customer.setAttr({status: 'error'});
            return;
        }
        const record = new Bag(customers.get(pkey));
        this.data.setItem('customer.record', record);
        customer.setAttr({pkey, status: 'loaded'});
        this.publish('customer_loaded', {pkey, record}, {pageId: sender});
    }
}
