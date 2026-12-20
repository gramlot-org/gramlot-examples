import {galleryPageClass} from '@gramlot/gramlot-examples/gallery';
import {AsqueelPage} from '@gramlot/gramlot-js-server/db/asqueel';
import {Bag, treeStore} from '@gramlot/gramlot/page';

export class Page extends galleryPageClass(AsqueelPage) {
    main(root) {
        const pane = root.main({class: 'example-page'});
        treeStore(pane, {datapath: 'records', method: 'invoice_tree',
            treeAttributes: {id: 'customer-invoices-tree', labelAttribute: 'caption'}});
    }

    async invoice_tree({path = '', attributes}) {
        const levels = path ? path.split('.') : [];
        const prefixes = ['c_', 'i_', 'r_'];
        if (levels.length > prefixes.length ||
            levels.some((key, index) => !key.startsWith(prefixes[index]) || key.length === 2)) {
            throw new Error('Invalid invoice tree path');
        }
        const db = this.db;
        const nodes = new Bag();
        if (!levels.length) {
            const customers = await db.table('invc.invoice').query({
                columns: '$customer_id AS id,@customer_id.account_name AS account_name', distinct: true,
                order_by: '@customer_id.account_name,$customer_id', limit: 25,
            }).fetch();
            for (const customer of customers) {
                nodes.setItem('c_' + customer.id, null, {
                    caption: customer.account_name, node_kind: 'customer',
                    mode: 'M', _resolver_name: 'relManyResolver',
                    _from_fld: 'invc.customer.id', _target_fld: 'invc.invoice.customer_id',
                    _relation_value: customer.id, _many_order_by: '$date,$inv_number,$id',
                });
            }
            return nodes;
        }

        const customer = levels[0].slice(2);
        if (levels.length === 1) {
            const invoices = await db.table('invc.invoice').query({
                columns: '$id,$inv_number', where: '$customer_id=:customer', sqlparams: {customer},
                order_by: '$date,$inv_number,$id',
            }).fetch();
            for (const invoice of invoices) {
                nodes.setItem('i_' + invoice.id, null, {
                    caption: invoice.inv_number, node_kind: 'invoice',
                    mode: 'M', _resolver_name: 'relManyResolver',
                    _from_fld: 'invc.invoice.id', _target_fld: 'invc.invoice_row.invoice_id',
                    _relation_value: invoice.id, _many_order_by: '$id',
                });
            }
            return nodes;
        }

        const lines = db.table('invc.invoice_row');
        const belongsToInvoice = '$invoice_id=:invoice AND @invoice_id.customer_id=:customer';
        const ancestry = {customer, invoice: levels[1].slice(2)};
        if (levels.length === 2) {
            const rows = await lines.query({columns: '$id,$quantity,$product_id', where: belongsToInvoice,
                order_by: '$id', sqlparams: ancestry}).fetch();
            for (const [index, row] of rows.entries()) {
                const label = 'Line ' + (index + 1);
                nodes.setItem('r_' + row.id, null, {
                    caption: row.quantity == null ? label : label + ' · Quantity ' + row.quantity, node_kind: 'line',
                    product_id: row.product_id, mode: 'O', _resolver_name: 'relOneResolver',
                    _from_fld: 'invc.invoice_row.product_id', _target_fld: 'invc.product.id',
                    _auto_relation_value: 'product_id',
                });
            }
            return nodes;
        }

        const product = await lines.query({
            columns: '$product_id,@product_id.code AS code,@product_id.description AS description',
            where: belongsToInvoice + ' AND $id=:line', sqlparams: {...ancestry, line: levels[2].slice(2)},
        }).fetchRecord(true);
        if (product?.product_id) {
            if (attributes?._relation_value !== undefined && attributes._relation_value !== product.product_id) return nodes;
            nodes.setItem('p_' + product.product_id, null, {
                caption: [product.code, product.description].filter(Boolean).join(' · ') || product.product_id, node_kind: 'product',
            });
        }
        return nodes;
    }
}

Page.registerEndpoint('invoice_tree');
