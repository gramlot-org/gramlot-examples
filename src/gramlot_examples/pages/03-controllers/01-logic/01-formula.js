import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {

    main(root) {
        const pane = root.div({class: 'example-page stack', datapath: 'order'});
        const form = pane.formlet({class: "card", col_min_width: "14rem"});
        form.numberTextBox({lbl: "Price", id: "price", dtype: "R", live: true, value: "^.price"});
        form.numberTextBox({lbl: "Quantity", id: "quantity", dtype: "R", live: true, value: "^.quantity"});
        form.numberTextBox({lbl: "VAT rate", id: "vat", dtype: "R", live: true, value: "^.vat"});
        const result = pane.section({class: 'card stack'});
        result.h2('Results');
        const facts = result.formlet({columns: 2, col_min_width: '12rem'});
        for (const [label, key] of [['Total (price × quantity)', 'total'], ['Gross (total × (1 + VAT), = vat)', 'gross'],
            ['Size (_if / _else)', 'size']]) {
            facts.div(`^.${key}`, {lbl: label, id: key});
        }

        pane.dataFormula({result_path: '.total', formula: 'price * quantity', price: '^.price', quantity: '^.quantity', _init: true});
        pane.dataFormula({result_path: '.gross', formula: 'Math.round(total * (1 + vat) * 100) / 100', total: '^.total', vat: '=.vat',
            _init: true});
        pane.dataFormula({result_path: '.size', formula: "'large order'", total: '^.total', _if: 'total > 100', _else: "'small order'",
            _init: true});
    }
}
