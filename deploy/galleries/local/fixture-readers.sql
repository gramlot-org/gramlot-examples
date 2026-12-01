-- These credentials belong exclusively to the isolated synthetic fixture.
DO $$
DECLARE
    reader text;
BEGIN
    FOREACH reader IN ARRAY ARRAY['gramlot_python_reader','gramlot_node_reader','gramlot_rust_reader']
    LOOP
        EXECUTE format('CREATE ROLE %I LOGIN PASSWORD %L', reader, 'synthetic-local-test');
        EXECUTE format('GRANT USAGE ON SCHEMA invc TO %I', reader);
        EXECUTE format('GRANT SELECT ON ALL TABLES IN SCHEMA invc TO %I', reader);
        EXECUTE format('ALTER ROLE %I SET default_transaction_read_only = on', reader);
    END LOOP;
END $$;

CREATE SCHEMA IF NOT EXISTS _asql_;
CREATE TABLE IF NOT EXISTS _asql_._asql_cached_fetch (
 id text PRIMARY KEY,owner text,name text,tablename text,sqlschema text,sqltable text,
 rowcount bigint,created timestamptz,"user" text,sort_sqltable text,sort_order_by text,search_seed text
);
GRANT USAGE,CREATE ON SCHEMA _asql_ TO gramlot_python_reader,gramlot_node_reader,gramlot_rust_reader;
GRANT SELECT,INSERT,UPDATE,DELETE ON _asql_._asql_cached_fetch TO gramlot_python_reader,gramlot_node_reader,gramlot_rust_reader;
