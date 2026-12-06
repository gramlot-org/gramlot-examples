import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const customer = root.formlet({datapath: 'customer', columns: 1, max_width: '26rem'});
        customer.textbox({lbl: 'Customer name', value: '^.name', default: 'Ada', live: true});
        this.address(customer.formlet({datapath: '.shipping', columns: 1}), 'Shipping city');
        this.address(customer.formlet({datapath: '.billing', columns: 1}), 'Billing city');
    }

    address(fields, label) {
        fields.textbox({lbl: label, value: '^.city', live: true});
        fields.div('^.city', {lbl: 'Preview'});
    }
}
