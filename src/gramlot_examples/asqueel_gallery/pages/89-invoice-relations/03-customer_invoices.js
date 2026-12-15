import {galleryPageClass} from '@gramlot/gramlot-examples/gallery';
import {AsqueelPage} from '@gramlot/gramlot-js-server/db/asqueel';
import {Bag, treeStore, TreeStoreResolver} from '@gramlot/gramlot/page';

export class Page extends galleryPageClass(AsqueelPage) {
    main(root) {
        const pane = root.main({class: 'example-page'});
        treeStore(pane, {datapath: 'records', method: 'invoice_tree',
            treeAttributes: {id: 'customer-invoices-tree', labelAttribute: 'caption'}});
    }

    async invoice_tree({path = ''}) {
        const levels = path ? path.split('.') : [];
        const prefixes = ['c_', 'i_', 'r_'];
        if (levels.length > prefixes.length ||
            levels.some((key, index) => !key.startsWith(prefixes[index]) || key.length === 2)) {
            throw new Error('Invalid invoice tree path');
        }
        const db = this.db;
        const nodes = new Bag();
        if (!levels.length) {
            const customers = await db.table('invc.customer').query({
                columns: '$id,$account_name', order_by: '$account_name,$id', limit: 25,
            }).fetch();
            for (const customer of customers) {
                nodes.setItem('c_' + customer.id, new TreeStoreResolver(), {
                    caption: customer.account_name, node_kind: 'customer',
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
                nodes.setItem('i_' + invoice.id, new TreeStoreResolver(), {
                    caption: invoice.inv_number, node_kind: 'invoice',
                });
            }
            return nodes;
        }

        const lines = db.table('invc.invoice_row');
        const belongsToInvoice = '$invoice_id=:invoice AND @invoice_id.customer_id=:customer';
        const ancestry = {customer, invoice: levels[1].slice(2)};
        if (levels.length === 2) {
            const rows = await lines.query({columns: '$id,$quantity', where: belongsToInvoice,
                order_by: '$id', sqlparams: ancestry}).fetch();
            for (const [index, row] of rows.entries()) {
                const label = 'Line ' + (index + 1);
                nodes.setItem('r_' + row.id, new TreeStoreResolver(), {
                    caption: row.quantity == null ? label : label + ' · Quantity ' + row.quantity, node_kind: 'line',
                });
            }
            return nodes;
        }

        const product = await lines.query({
            columns: '$product_id,@product_id.code AS code,@product_id.description AS description',
            where: belongsToInvoice + ' AND $id=:line', sqlparams: {...ancestry, line: levels[2].slice(2)},
        }).fetchRecord(true);
        if (product?.product_id) {
            nodes.setItem('p_' + product.product_id, null, {
                caption: [product.code, product.description].filter(Boolean).join(' · ') || product.product_id, node_kind: 'product',
            });
        }
        return nodes;
    }
}

Page.registerEndpoint('invoice_tree');
