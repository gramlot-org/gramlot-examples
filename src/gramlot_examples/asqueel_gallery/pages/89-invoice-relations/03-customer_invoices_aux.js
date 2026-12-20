import {TreeStore, TreeStoreResolver} from '@gramlot/gramlot';

// A tree row projects one relation of the record. Only named relations expand.
export function relationRequest(attrs) {
    switch (attrs._resolver_name) {
        case 'relManyResolver':
            return {many: true, key: attrs._relation_value};
        case 'relOneResolver':
            // Forward FK values are read at load time. Inverse one-to-one keys are fixed.
            return {many: false, key: attrs._auto_relation_value
                ? attrs[attrs._auto_relation_value] : attrs._relation_value};
        default:
            throw new Error('Unknown invoice relation');
    }
}

class InvoiceTreeStore extends TreeStore {
    async load(path = '', label = null, attributes = {}) {
        const relation = path ? relationRequest(attributes) : null;
        if (relation) attributes._relation_value = relation.key;
        const rows = await super.load(path, label, attributes);
        if (relation && !relation.many && rows.getNodes().length > 1) {
            throw new Error('Expected at most one related record');
        }
        for (const row of rows.getNodes()) {
            if (!row.attr._resolver_name) continue;
            const {key} = relationRequest(row.attr);
            if (key == null || key === '') continue;
            const resolver = new TreeStoreResolver();
            resolver.bind(this, path ? path + '.' + row.label : row.label);
            rows.setResolver(row.label, resolver);
        }
        return rows;
    }
}

export class Logic {
    async treeStoreMount(node, {storeMethod}) {
        const store = new InvoiceTreeStore({gramlot: this.page, method: storeMethod});
        this.page.src.renderer.onDispose(node.parentNode, () => store.dispose());
        const customers = await store.load();
        if (!store.controller.signal.aborted) node.SET('.store', customers);
    }
}
