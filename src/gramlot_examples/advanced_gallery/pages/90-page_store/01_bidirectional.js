import {Bag, createDecimal, PageStore as BasePageStore} from '@gramlot/gramlot/page';
import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const pane = root.main({datapath: 'view', class: 'stack', padding: '24px', max_width: '720px'});
        pane.dataBinder({destination_path: '.order', server_path: 'order'});
        pane.dataBinder({destination_path: '.mirror', server_path: 'order'});
        const fields = pane.formlet({col_min_width: '14rem'});
        fields.numberTextBox({id: 'quantity', lbl: 'First client copy', dtype: 'L', value: '^.order.quantity'});
        fields.numberTextBox({id: 'mirror-quantity', lbl: 'Second client copy', dtype: 'L', value: '^.mirror.quantity'});
        const results = pane.formlet({columns: 3, col_min_width: '12rem'});
        results.div('^.order.unit_price', {lbl: 'Unit price'});
        results.div('^.order.total', {lbl: 'Server total', id: 'total'});
        results.div('^.order.status', {lbl: 'Status', id: 'status'});
    }
}

export class PageStore extends BasePageStore {
    main(root) {
        this.data.setItem('order', new Bag({
            quantity: 2, unit_price: createDecimal('12.50'), total: createDecimal('25.00'), status: 'Ready',
        }));
        root.dataController({func: 'calculate', quantity: '^order.quantity'});
    }

    calculate(node, {quantity}) {
        const amount = String(quantity).trim();
        if (!/^\+?\d+$/.test(amount)) {
            this.data.setItem('order.status', 'Enter a non-negative whole quantity');
            return;
        }
        const price = this.data.getItem('order.unit_price');
        this.data.setItem('order.total', price.times(amount));
        this.data.setItem('order.status', 'Calculated on the server');
    }
}
