import {galleryPageClass} from '@gramlot/gramlot-examples/gallery';
import {AsqueelPage} from '@gramlot/gramlot-js-server/db/asqueel';
import {Bag} from '@gramlot/gramlot/page';

export class Page extends galleryPageClass(AsqueelPage) {
    main(root) {
        const pane = root.main({datapath: 'relations', class: 'example-page stack'});
        pane.dataSetter({destination_path: '.selection', value: new Bag({rows: new Bag(), count: 0})});
        pane.formlet().dbSelect({value: '^.id', table: 'invc.customer', caption_field: 'account_name', lbl: 'Customer',
            placeholder: 'Search customers', id: 'relations-customer'});
        pane.dataRpc({method: 'load_invoice_relations', customer_id: '^.id', result_path: '.selection', _init: true});
        const frame = pane.frameGrid({storepath: '.selection.rows', rowMode: 'attributes', height: '320px'});
        frame.grid.setAttr({id: 'invoice-relations-grid'});
        const columns = frame.grid.struct();
        columns.column({field: 'invoice_number', name: 'Invoice', width: '120px'});
        columns.column({field: 'invoice_date', name: 'Date', dtype: 'D', width: '110px'});
        columns.column({field: 'product_code', name: 'Product', width: '110px'});
        columns.column({field: 'description', name: 'Description', width: '210px'});
        columns.column({field: 'quantity', name: 'Quantity', dtype: 'L', width: '90px'});
        pane.p('^.selection.count', {id: 'invoice-relations-count', mask: 'Invoice lines shown: {}'});
    }

    async load_invoice_relations({customer_id}) {
        const rows = new Bag();
        if (customer_id) {
            const records = await this.db.table('invc.invoice_row').query({
                columns: '@invoice_id.inv_number AS invoice_number,@invoice_id.date AS invoice_date,' +
                    '@product_id.code AS product_code,@product_id.description AS description,$quantity',
                where: '@invoice_id.customer_id=:customer_id', sqlparams: {customer_id},
                order_by: '@invoice_id.date,@invoice_id.inv_number,$id', limit: 25,
            }).fetch();
            for (const [index, record] of records.entries()) {
                const date = record.invoice_date;
                if (date != null) record.invoice_date = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
                rows.setItem('r' + index, null, record);
            }
        }
        return new Bag({rows, count: rows.length});
    }
}

Page.registerEndpoint('load_invoice_relations');
