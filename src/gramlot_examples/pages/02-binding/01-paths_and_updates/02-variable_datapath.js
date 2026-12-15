import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {

    main(root) {
        const pane = root.div({class: 'example-page stack'});
        pane.filteringSelect({lbl: "Record", default: "people.ada", id: 'record', value: '^current',
            values: "people.ada:Ada Lovelace,people.alan:Alan Turing,people.grace:Grace Hopper"});

        const card = pane.article({datapath: '^current', class: 'card stack'});
        card.h2('^.name', {id: 'name'});
        card.p('^.field', {id: 'field'});
        card.p('^.born', {id: 'born', class: 'muted'});
        card.textbox({lbl: 'Edit the name of this record', value: '^.name', id: 'name-field'});
        pane.p('^current', {id: 'current', class: 'muted'});

    }
}
