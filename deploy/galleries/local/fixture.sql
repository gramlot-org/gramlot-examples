-- Deterministic teaching data for the PostgreSQL selectors and invoice grid.
BEGIN;
CREATE SCHEMA invc;
SET LOCAL search_path TO invc;

CREATE TABLE invc_state (
    code text PRIMARY KEY,
    name text NOT NULL
);
CREATE TABLE invc_customer (
    id text PRIMARY KEY,
    account_name text NOT NULL,
    suburb text NOT NULL,
    state text NOT NULL REFERENCES invc_state (code)
);
CREATE TABLE invc_product (
    id text PRIMARY KEY,
    code text NOT NULL UNIQUE,
    description text NOT NULL,
    unit_price numeric(14,2) NOT NULL
);
CREATE TABLE invc_invoice (
    id text PRIMARY KEY,
    inv_number text NOT NULL UNIQUE,
    date date NOT NULL,
    customer_id text NOT NULL REFERENCES invc_customer (id),
    total numeric(14,2)
);
CREATE TABLE invc_invoice_row (
    id text PRIMARY KEY,
    invoice_id text NOT NULL REFERENCES invc_invoice (id),
    product_id text NOT NULL REFERENCES invc_product (id),
    quantity integer NOT NULL,
    unit_price numeric(10,2) NOT NULL,
    tot_price numeric(12,2) NOT NULL
);

INSERT INTO invc_state (code, name) VALUES
    ('ACT', 'Australian Capital Territory'), ('NSW', 'New South Wales'),
    ('NT', 'Northern Territory'), ('QLD', 'Queensland'),
    ('SA', 'South Australia'), ('TAS', 'Tasmania'),
    ('VIC', 'Victoria'), ('WA', 'Western Australia');

-- Each non-Victorian state has a matching customer for the dependent selector.
INSERT INTO invc_customer (id, account_name, suburb, state)
SELECT 'C' || lpad(n::text, 4, '0'), 'Demo Customer ' || lpad(n::text, 4, '0'),
       'Demo District ' || (1 + (n - 1) % 12),
       CASE WHEN n <= 402 THEN 'VIC'
            ELSE (ARRAY['ACT','NSW','NT','QLD','SA','TAS','WA'])[n - 402] END
FROM generate_series(1, 409) AS series(n);

INSERT INTO invc_product (id, code, description, unit_price)
SELECT 'P' || lpad(n::text, 2, '0'), 'SKU-' || lpad(n::text, 2, '0'), 'Demo Product ' || n, 3.75 + (n - 1) * 0.50
FROM generate_series(1, 16) AS series(n);

INSERT INTO invc_invoice (id, inv_number, date, customer_id)
SELECT 'I' || lpad(n::text, 4, '0'), 'INV-' || lpad(n::text, 4, '0'),
       -- Cover every state in both years for the annual sales comparison.
       CASE WHEN n <= 409 THEN DATE '2024-01-01' + ((n - 1) % 366)
            ELSE DATE '2025-01-01' + (n - 410) END,
       'C' || lpad((CASE WHEN n <= 409 THEN n WHEN n <= 593 THEN n - 409 ELSE n - 191 END)::text, 4, '0')
FROM generate_series(1, 600) AS series(n);

-- Two order lines per invoice. Keep IDs sortable in the grid's native order.
INSERT INTO invc_invoice_row (id, invoice_id, product_id, quantity, unit_price, tot_price)
SELECT 'L' || lpad(n::text, 4, '0'),
       'I' || lpad((1 + (n - 1) / 2)::text, 4, '0'), 'P' || lpad(product_no::text, 2, '0'),
       quantity, price, quantity * price
FROM (
    SELECT n, 1 + (n - 1) % 16 AS product_no, 1 + (n - 1) % 4 AS quantity,
           3.75 + ((n - 1) % 16) * 0.50 AS price
    FROM generate_series(1, 1200) AS series(n)
) AS lines;

UPDATE invc_invoice AS invoice
SET total = lines.amount
FROM (SELECT invoice_id, sum(tot_price) AS amount FROM invc_invoice_row GROUP BY invoice_id) AS lines
WHERE invoice.id = lines.invoice_id;

COMMIT;
