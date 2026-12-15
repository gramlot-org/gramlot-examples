import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

const MENUS = {dishes: ['Soup', 'Risotto', 'Fish'], drinks: ['Water', 'Lemonade', 'Coffee']};

export class Page extends GalleryPage {

    main(root) {
        const pane = root.div({class: 'example-page stack', datapath: 'kitchen'});

        pane.filteringSelect({lbl: "Table", value: '^.table', id: 'table',
            values: Object.keys(MENUS).map(key => `${key}:${key[0].toUpperCase()+key.slice(1)}`).join(",")});

        const result = pane.groupBox({lbl: 'Menu, loaded by the server when it is read'});
        result.p('^.menu', {id: 'menu'});

        result.button('Read current value', {id: 'read-menu'}).dataController({func: 'readMenu'});
        result.p('^.read_value', {lbl: "Snapshot returned by the explicit read", id: 'read-value'});

        pane.dataRemote({destination_path: '.menu', method: 'load_menu', cacheTime: 5, table: '^.table'});
    }

    load_menu({table}) { return MENUS[table].join(', '); }
}
Page.registerEndpoint('load_menu');
