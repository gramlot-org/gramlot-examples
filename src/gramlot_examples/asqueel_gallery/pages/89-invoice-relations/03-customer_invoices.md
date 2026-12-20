# Browse customer invoices

The tree lists up to 25 customers with invoices, sorted by name. Each customer appears once, even if they have several invoices. Open a customer, then one of their invoices. Expand a line to see its product. Compare two invoices to see which lines belong to each one. The tree reads records from PostgreSQL as you open its branches.

Open **Code → Logic** to follow two kinds of relationship. A customer can have many invoices and an invoice can have many lines. For both, `relManyResolver` uses the parent ID. A line refers to one product. Here `relOneResolver` reads `product_id` when you open the line. For example, “Line 2 · Quantity 79” means 79 units of the product shown underneath.

This read-only tree displays one relation per row. The server checks the full path before returning a product. Products are leaves.
