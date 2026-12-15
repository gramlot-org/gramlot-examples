"""Follow the invoice and product relations of a customer's invoice lines."""
from gramlot_examples.gallery import GalleryPage
from gramlot_py_server.db.asqueel import AsqueelPage
from genro_bag import Bag
from gramlot import endpoint


class Page(GalleryPage, AsqueelPage):
    def main(self, root):
        pane = root.main(datapath="relations", class_="example-page stack")
        pane.dataSetter(".selection", Bag({"rows": Bag(), "count": 0}))
        pane.formlet().dbSelect(value="^.id", table='invc.customer', caption_field='account_name', lbl="Customer",
                                placeholder="Search customers", id="relations-customer")
        pane.dataRpc("load_invoice_relations", customer_id="^.id", result_path=".selection", _init=True)
        frame = pane.frameGrid(storepath=".selection.rows", rowMode="attributes", height="320px")
        frame.grid.set_attr(id="invoice-relations-grid")
        columns = frame.grid.struct()
        columns.column("invoice_number", name="Invoice", width="120px")
        columns.column("invoice_date", name="Date", dtype="D", width="110px")
        columns.column("product_code", name="Product", width="110px")
        columns.column("description", name="Description", width="210px")
        columns.column("quantity", name="Quantity", dtype="L", width="90px")
        pane.p("^.selection.count", id="invoice-relations-count", mask="Invoice lines shown: {}")

    @endpoint
    def load_invoice_relations(self, customer_id=None):
        rows = Bag()
        if customer_id:
            records = self.db.table("invc.invoice_row").query(
                columns=("@invoice_id.inv_number AS invoice_number,@invoice_id.date AS invoice_date,"
                         "@product_id.code AS product_code,@product_id.description AS description,$quantity"),
                where="@invoice_id.customer_id=:customer_id", customer_id=customer_id,
                order_by="@invoice_id.date,@invoice_id.inv_number,$id", limit=25).fetch()
            for index, row in enumerate(records):
                rows.set_item(f"r{index}", None, _attributes=dict(row.items()))
        return Bag({"rows": rows, "count": len(rows)})
