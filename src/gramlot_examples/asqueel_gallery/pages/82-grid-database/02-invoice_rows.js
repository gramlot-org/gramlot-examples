import {galleryPageClass} from '@gramlot/gramlot-examples/gallery';
import {AsqueelPage} from '@gramlot/gramlot-js-server/db/asqueel';
import {Bag, createDecimal} from '@gramlot/gramlot/page';

const limits = ['100', '500', '1000', '2000', '5000', '10000', '20000', '50000', '100000'];
const projection = [
    '$id', '@invoice_id.@customer_id.account_name AS customer_name', '@invoice_id.@customer_id.state AS state',
    '@invoice_id.inv_number AS invoice_number', '@invoice_id.date AS invoice_date',
    '@product_id.code AS product_code', '@product_id.description AS description', '$quantity', '$unit_price', '$tot_price',
].join(',');

export class Page extends galleryPageClass(AsqueelPage) {
    main(root) {
        const pane = root.main({datapath: 'invoice_rows', padding: '16px'});
        pane.dataSetter({destination_path: '.selection', value: new Bag({rows: new Bag(), count: 0})});
        pane.dataRpc({
            method: 'load_rows', result_path: '.selection', limit: '^.limit', _init: true, _fired: '^.reload',
            _onCalling: "this.SET('.status', 'Loading from PostgreSQL…')",
            _onResult: "this.SET('.status', 'Loaded')", _onError: "this.SET('.status', 'Load failed: ' + error.message)",
        });
        const frame = pane.frameGrid({
            storepath: '.selection.rows', rowMode: 'attributes', searchOn: true,
            height: 'calc(100vh - 32px)', min_height: '320px',
        });
        this.statusBar(frame);
        const grid = frame.grid;
        grid.setAttr({id: 'invoice-row-db-grid', rowHeaders: true, rowResize: true});
        const columns = grid.struct();
        columns.column({field: 'customer_name', name: 'Customer', width: '210px', white_space: 'pre-wrap'});
        columns.column({field: 'state', name: 'State', width: '65px'});
        columns.column({field: 'invoice_number', name: 'Invoice', width: '115px'});
        columns.column({field: 'invoice_date', name: 'Date', dtype: 'D', width: '110px'});
        columns.column({field: 'product_code', name: 'Product', width: '100px'});
        columns.column({field: 'description', name: 'Description', width: '280px', white_space: 'pre-wrap'});
        columns.column({field: 'quantity', name: 'Quantity', dtype: 'L', width: '90px'});
        columns.column({field: 'unit_price', name: 'Unit price', dtype: 'N', format: '0.00', width: '110px'});
        columns.column({field: 'tot_price', name: 'Total', dtype: 'N', format: '0.00', width: '115px'});
    }

    statusBar(frame) {
        const bar = frame.bottom.menu({presentation: 'bar', aria_label: 'Selection status and loading', padding: '4px 8px'});
        const facts = bar.menuline({group: true, gap: '12px'});
        facts.span('^.status', {id: 'db-grid-status'});
        facts.span('^.selection.requested', {mask: 'Requested: {}', id: 'db-grid-requested'});
        facts.span('^.selection.count', {mask: 'Loaded: {}', id: 'db-grid-count'});
        bar.spacer({flex: 1});
        bar.menuline({group: true}).filteringSelect({value: '^.limit', default: '1000', lbl: 'Max rows', lbl_position: 'L', id: 'db-grid-limit', width: '7rem',
            values: limits.join(",")});
        bar.menuline({caption: 'Reload', action: "this.FIRE('.reload')", tooltip: 'Run the query again and replace the selection'});
    }

    async load_rows({limit}) {
        if (!limits.includes(limit)) throw new Error('Choose one of the declared record limits');
        const records = await this.db.table('invc.invoice_row').query({
            columns: projection, order_by: '$id', limit: Number(limit),
        }).fetch();
        const rows = new Bag();
        for (const [index, record] of records.entries()) {
            // PostgreSQL DATE arrives at local midnight. TYTX represents a calendar date at UTC midnight.
            const date = record.invoice_date;
            if (date != null) record.invoice_date = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
            for (const field of ['unit_price', 'tot_price']) {
                if (record[field] != null) record[field] = createDecimal(record[field]);
            }
            rows.setItem('r' + index, null, record);
        }
        return new Bag({rows, count: records.length, requested: Number(limit)});
    }
}

Page.registerEndpoint('load_rows');
