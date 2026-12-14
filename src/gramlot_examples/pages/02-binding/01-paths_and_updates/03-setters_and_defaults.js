import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {

    main(root) {
        const pane = root.div({class: 'example-page stack', datapath: 'order'});

        pane.dataSetter({destination_path: '.customer', value: 'Ada Lovelace'});
        pane.dataSetter({destination_path: '.price', value: 12.5});

        const work = pane.div({class: 'grid lesson-workbench'});
        const form = work.formlet({class: 'card stack'});
        form.textbox({lbl: 'Customer', value: '^.customer', id: 'customer'});
        form.numberTextBox({lbl: 'Quantity (default 1)', value: '^.quantity', default: 1, id: 'quantity'});
        form.textbox({lbl: 'Note (default_value wins over default)', value: '^.note', default_value: 'No note', default: 'Never used', id: 'note'});
        form.numberTextBox({lbl: 'Price', value: '^.price', attr_currency: 'EUR', id: 'price'});

        const summary = work.groupBox({lbl: 'The Data'});
        const facts = summary.formlet({columns: 2, col_min_width: '12rem'});
        for (const [label, pointer, key] of [['Customer', '^.customer', 'out-customer'],
            ['Quantity', '^.quantity', 'out-quantity'],
            ['Note', '^.note', 'out-note'],
            ['Price', '^.price', 'out-price'],
            ['Currency (price?currency)', '^.price?currency', 'out-currency'],
            ['Shipping city', '^.shipping.city', 'out-city']]) {
            facts.div(pointer, {lbl: label, id: key});
        }

        summary.dataSetter({destination_path: '.customer', value: 'Grace Hopper'});
        summary.dataSetter({destination_path: '.shipping', value: {city: 'London', zone: 'EU'}});
    }
}
