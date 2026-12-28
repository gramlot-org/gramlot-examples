import {Bag} from '@gramlot/gramlot';

const storageKey = code => 'gramlot.invoice-picker.' + code;

gramlot.addProxy('logic', {
    loadInvoice(node, {code}) {
        const sample = ['existing', 'locked'].includes(code) ? [['P04', 2]] : [];
        const saved = this.page.src.renderer.destination.ownerDocument.defaultView.sessionStorage.getItem(storageKey(code));
        const items = saved === null ? sample : JSON.parse(saved);
        const rows = new Bag();
        items.forEach(([product_id, quantity], i) => {
            const product = node.GET('.products').getNode(product_id);
            rows.setItem('line'+i, new Bag({product_id, quantity, description:product.getAttr('description')}));
        });
        this.priceLines(node, {rows, catalog:node.GET('.products')});
        node.SET('.rows', rows);
        node.formState.accept();
    },

    priceLines(node, {rows, catalog}) {
        for (const line of rows.getNodes()) {
            const row = line.staticValue;
            const product = catalog.getNode(row.getItem('product_id'));
            if (row.getItem('quantity') == null) row.setItem('quantity', 1);
            for (const field of ['unit_price', 'vat_rate']) {
                if (row.getItem(field) == null) row.setItem(field, product.getAttr(field));
            }
        }
    },

    async saveInvoice(node) {
        if (!await node.formState.validate()) return;
        const items = node.GET('.rows').getNodes().map(({staticValue:row}) =>
            [row.getItem('product_id'), row.getItem('quantity')]);
        this.page.src.renderer.destination.ownerDocument.defaultView.sessionStorage.setItem(storageKey(node.getAttr('invoiceCode')), JSON.stringify(items));
        node.formState.accept();
    },

    discardInvoice(node) {
        node.formState.restore();
    },
});
