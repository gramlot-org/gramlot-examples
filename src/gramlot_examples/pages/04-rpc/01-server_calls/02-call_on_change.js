import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {

    main(root) {
        const pane = root.div({class: 'example-page stack', datapath: 'quote'});

        const form = pane.form({class: 'card stack'});
        form.html_label('Quantity', {for: 'quantity'});
        form.input({type: 'number', min: 0, value: '^.quantity', live: true, id: 'quantity'});

        const result = pane.section({class: 'card stack'});
        result.h2('Quote');
        const facts = result.formlet({columns: 2, col_min_width: '12rem'});
        for (const [label, key] of [['Total', 'total'], ['Status', 'status']]) {
            facts.div(`^.${key}`, {lbl: label, id: key});
        }

        pane.dataRpc({method: 'quote', result_path: '.total', quantity: '^.quantity', _delay: 500, _init: true,
            _onCalling: "this.SET('.status', 'Asking the server for ' + quantity)",
            _onResult: "this.SET('.status', 'Answered ' + result + ' for ' + quantity)"});
    }

    quote({quantity}) {
        quantity ??= 0;
        return quantity * (quantity >= 10 ? 8 : 10);
    }
}
Page.registerEndpoint('quote');
