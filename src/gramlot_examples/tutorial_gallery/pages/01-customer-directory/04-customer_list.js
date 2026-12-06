import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const directory = root.contentPane({datapath: 'directory'});
        const grid = directory.grid({storepath: '.customers', rowMode: 'values', height: '12rem',
            selectionMode: 'single', selectedRowData: '^.selected'});
        const columns = grid.struct();
        columns.column({field: 'name', name: 'Customer', width: '11rem'});
        columns.column({field: 'shipping', name: 'Shipping city', width: '10rem'});

        const details = directory.formlet({datapath: '.selected', col_min_width: '12rem'});
        details.div('^.name', {lbl: 'Customer'});
        details.div('^.shipping', {lbl: 'Shipping city'});
        details.div('^.billing', {lbl: 'Billing city'});
    }
}
