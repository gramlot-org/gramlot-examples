import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {

    main(root) {
        const pane = root.div({class: 'example-page stack', datapath: 'order'});

        const work = pane.div({class: 'grid lesson-workbench'});
        const form = work.form({class: 'card stack'});
        form.html_label('Customer', {for: 'customer'});
        form.input({value: '^.customer', id: 'customer'});
        form.html_label('Quantity (default 1)', {for: 'quantity'});
        form.input({type: 'number', value: '^.quantity', default: 1, id: 'quantity'});
        form.html_label('Note (default_value wins over default)', {for: 'note'});
        form.input({value: '^.note', default_value: 'No note', default: 'Never used', id: 'note'});
        form.html_label('Price', {for: 'price'});
        form.input({type: 'number', value: '^.price', attr_currency: 'EUR', id: 'price'});

        const summary = work.section({class: 'card stack'});
        summary.h2('The Data');
        const facts = summary.formlet({columns: 2, col_min_width: '12rem'});
        for (const [label, pointer, key] of [['Customer', '^.customer', 'out-customer'],
            ['Quantity', '^.quantity', 'out-quantity'],
            ['Note', '^.note', 'out-note'],
            ['Price', '^.price', 'out-price'],
            ['Currency (price?currency)', '^.price?currency', 'out-currency'],
            ['Shipping city', '^.shipping.city', 'out-city']]) {
            facts.div(pointer, {lbl: label, id: key});
        }

        pane.dataSetter({destination_path: '.customer', value: 'Ada Lovelace'});
        pane.dataSetter({destination_path: '.price', value: 12.5});
        const later = pane.section({class: 'muted'});
        later.dataSetter({destination_path: '.customer', value: 'Grace Hopper'});
        later.dataSetter({destination_path: '.shipping', value: {city: 'London', zone: 'EU'}});
    }
}
