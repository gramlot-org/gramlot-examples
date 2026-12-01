// Run inside the Node gallery container with its normal PostgreSQL environment.
import assert from 'node:assert/strict';
import {openNodePostgres} from '@asqueel/asqueel-js/adapters/postgres';
import {openInvoiceSelectors} from '@gramlot/gramlot-js-server/gallery/base/asqueel';

const adapter = await openNodePostgres({});
try {
    const [session] = await adapter.query(`
        SELECT current_database() AS database, current_user AS login,
               current_setting('transaction_read_only') AS read_only
    `);
    assert.deepEqual(session, {database: 'test_invoice_pg_xl', login: 'gramlot_node_reader', read_only: 'on'});

    for (const table of ['invc_state', 'invc_customer', 'invc_product', 'invc_invoice', 'invc_invoice_row']) {
        const [rights] = await adapter.query(`
            SELECT has_table_privilege($1, 'SELECT') AS can_read,
                   has_table_privilege($1, 'DELETE,TRUNCATE') OR
                   has_any_column_privilege($1, 'INSERT,UPDATE') AS can_write
        `, ['invc.' + table]);
        assert.deepEqual(rights, {can_read: true, can_write: false}, table);
    }
} finally {
    await adapter.close();
}

const {selectors, queries, close} = await openInvoiceSelectors();
try {
    const states = await selectors.select({dbtable: 'states', _querystring: '', limit: 1});
    assert.equal(states.rows.length, 1);
    const customers = await selectors.select({dbtable: 'customers', _querystring: '', limit: 1});
    assert.equal(customers.rows.length, 1);
    const rows = await queries.table('invc.invoice_row').query({
        columns: '@invoice_id.@customer_id.account_name AS customer_name, @product_id.code AS product_code',
        limit: 1,
    }).fetch();
    assert.equal(rows.length, 1);
    assert.ok(rows[0].customer_name && rows[0].product_code);
} finally {
    await close();
}
console.log('PASS Node PostgreSQL reader, selectors and joined invoice rows');
