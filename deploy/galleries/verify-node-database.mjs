// Run inside the Node gallery container with its normal PostgreSQL environment.
import assert from 'node:assert/strict';
import {openNodePostgres} from '@asqueel/asqueel-js/adapters/postgres';
import {openInvoiceDatabase} from '@gramlot/gramlot-js-server/gallery/base/asqueel';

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

const db = await openInvoiceDatabase();
try {
    const states = await db.query('invc.state', ['code','name'], [], ['code'], 1).fetch();
    assert.equal(states.length, 1);
    const customers = await db.query('invc.customer', ['id','account_name'], [], ['id'], 1).fetch();
    assert.equal(customers.length, 1);
    const rows = await db.table('invc.invoice_row').query({
        columns: '@invoice_id.@customer_id.account_name AS customer_name, @product_id.code AS product_code',
        limit: 1,
    }).fetch();
    assert.equal(rows.length, 1);
    assert.ok(rows[0].customer_name && rows[0].product_code);
} finally {
    await db.close();
}
console.log('PASS PostgreSQL reader, selectors and joined invoice rows', process.versions.bun ? 'Bun ' + process.versions.bun : 'Node ' + process.version);
