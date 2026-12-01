import {Bag} from '@gramlot/gramlot/page';
import {DatabaseSelectors} from '@gramlot/gramlot/db';

export class Page extends DatabaseSelectors {
    main(root) {
        const pane = root.main({datapath: 'customers', class: 'example-page stack'});
        pane.dataSetter({destination_path: '.selection', value: new Bag({rows: new Bag(), count: 0})});
        pane.formlet().dbSelect({value: '^.state', dbtable: 'states', default: 'VIC',
            lbl: 'State', id: 'selection-state'});
        pane.dataRpc({method: 'load_customers', state: '^.state', result_path: '.selection', _init: true});
        const frame = pane.frameGrid({storepath: '.selection.rows', rowMode: 'attributes', height: '320px'});
        frame.grid.setAttr({id: 'customer-list-grid'});
        const columns = frame.grid.struct();
        columns.column({field: 'account_name', name: 'Customer', width: '210px'});
        columns.column({field: 'suburb', name: 'Locality', width: '160px'});
        columns.column({field: 'state', name: 'State', width: '75px'});
        pane.p('^.selection.count', {id: 'customer-list-count', mask: 'Customers shown: {}'});
    }

    async load_customers({state}) {
        const rows = new Bag();
        if (state) {
            const records = await this.database.database.table('invc.customer').query({
                columns: '$id,$account_name,$suburb,$state', where: '$state=:state',
                sqlparams: {state}, order_by: '$account_name,$id', limit: 25,
            }).fetch();
            for (const [index, record] of records.entries()) rows.setItem('r' + index, null, record);
        }
        return new Bag({rows, count: rows.length});
    }
}

Page.registerEndpoint('load_customers');
