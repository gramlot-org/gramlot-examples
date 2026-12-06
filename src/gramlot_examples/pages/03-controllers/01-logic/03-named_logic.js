import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {

    main(root) {
        const pane = root.div({class: 'example-page stack', datapath: 'cart'});
        const form = pane.form({class: 'card stack'});
        form.html_label('Price', {for: 'price'});
        form.input({type: 'number', value: '^.price', live: true, id: 'price'});

        const result = pane.section({class: 'card stack'});
        const facts = result.formlet({columns: 2, col_min_width: '12rem'});
        for (const [label, key] of [["Final price (func='finalPrice')", 'final'], ["Changes seen (func='countChange')", 'changes'],
            ['Last reason', 'reason']]) {
            facts.div(`^.${key}`, {lbl: label, id: key});
        }

        pane.dataFormula({result_path: '.final', func: 'finalPrice', price: '^.price', threshold: 100, _init: true});
        pane.dataController({func: 'countChange', price: '^.price'});
    }
}
