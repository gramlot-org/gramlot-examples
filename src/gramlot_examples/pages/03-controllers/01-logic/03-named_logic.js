import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {

    main(root) {
        const pane = root.div({class: 'example-page stack', datapath: 'cart'});
        pane.numberTextBox({lbl: 'Price', value: '^.price', live: true, id: 'price'});

        const facts = pane.formlet({columns: 2, col_min_width: '12rem'});
        for (const [label, key] of [["Final price (func='finalPrice')", 'final'], ["Changes seen (func='countChange')", 'changes'],
            ['Last reason', 'reason']]) {
            facts.div(`^.${key}`, {lbl: label, id: key});
        }

        pane.dataFormula({result_path: '.final', func: 'finalPrice', price: '^.price', threshold: 100, _init: true});
        pane.dataController({func: 'countChange', price: '^.price'});
    }
}
