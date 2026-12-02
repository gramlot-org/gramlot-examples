import {DatabaseSelectors} from '@gramlot/gramlot/db';

export class Page extends DatabaseSelectors {
    main(root) {
        const pane = root.main({datapath: 'selection'});
        pane.dbSelect({value: '^.state', default: '', dbtable: 'states', lbl: 'State'});
        pane.checkBoxText({
            value: '^.customers', dbtable: 'customers', popup: true,
            condition: '$state=:state', condition_state: '^.state', lbl: 'Customers',
        });
        pane.p('^.customers');
    }
}
