import {galleryPageClass} from '@gramlot/gramlot-examples/gallery';
import {DbPage} from '@gramlot/gramlot/db';

export class Page extends galleryPageClass(DbPage) {
    main(root) {
        const pane = root.main({datapath: 'selection'});
        pane.dbSelect({value: '^.state', default: '', table: 'invc.state', caption_field: 'name', lbl: 'State'});
        pane.checkBoxText({
            value: '^.customers', table: 'invc.customer', caption_field: 'account_name', popup: true,
            condition: '$state=:state', condition_state: '^.state', lbl: 'Customers',
        });
        pane.p('^.customers');
    }
}
