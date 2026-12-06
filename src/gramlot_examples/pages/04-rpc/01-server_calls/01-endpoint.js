import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {

    main(root) {
        const pane = root.div({class: 'example-page stack', datapath: 'invoice'});

        const result = pane.section({class: 'card stack'});
        result.h2('Total with VAT, computed by the server');
        const facts = result.formlet({columns: 2, col_min_width: '12rem'});
        for (const [label, key] of [['Price', 'price'], ['VAT rate (%)', 'rate'], ['Total with VAT', 'gross']]) {
            facts.div(`^.${key}`, {lbl: label, id: key});
        }

        pane.dataRpc({method: 'with_vat', result_path: '.gross', price: '=.price', rate: '=.rate', _init: true});
    }

    // Half up to the cent, as the Python twin: floor(x + 0.5).
    with_vat({price, rate}) { return Math.floor(price * (100 + rate) + 0.5) / 100; }
}
Page.registerEndpoint('with_vat');
