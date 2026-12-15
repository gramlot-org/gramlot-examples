import {galleryPageClass} from '@gramlot/gramlot-examples/gallery';
import {AsqueelPage} from '@gramlot/gramlot-js-server/db/asqueel';
import {Bag} from '@gramlot/gramlot/page';

export class Page extends galleryPageClass(AsqueelPage) {
    main(root) {
        const pane = root.main({datapath: 'customer', class: 'example-page stack'});
        pane.formlet().dbSelect({value: '^.id', table: 'invc.customer', caption_field: 'account_name', selectedCaption: '.name', lbl: 'Customer',
            placeholder: 'Search customers', id: 'record-customer'});
        const load = pane.button('Load customer', {disabled: '^.id:=!{}'});
        load.dataRpc({method: 'load_customer', customer_id: '=.id', name: '=.name', result_path: '.record',
            _ask: {title: 'Load {name}', msg: 'Read the customer record for {name}?'}});
        const fields = pane.formlet({datapath: '.record', col_min_width: '12rem'});
        fields.div('^.account_name', {lbl: 'Account name', id: 'record-name'});
        fields.div('^.suburb', {lbl: 'Locality', id: 'record-suburb'});
        fields.div('^.state_name', {lbl: 'State', id: 'record-state'});
    }

    async load_customer({customer_id}) {
        if (!customer_id) return new Bag();
        const customer = await this.db.table('invc.customer').query({
            columns: '$id,$account_name,$suburb,$state,@state.name AS state_name',
            where: '$id=:customer_id', sqlparams: {customer_id},
        }).fetchRecord(true);
        return customer ? new Bag(customer) : new Bag();
    }
}

Page.registerEndpoint('load_customer');
