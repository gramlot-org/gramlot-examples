"""Load customer invoices, their lines and products as each tree branch opens."""
from gramlot_examples.gallery import GalleryPage
from gramlot_py_server.db.asqueel import AsqueelPage
from genro_bag import Bag
from gramlot import endpoint
from gramlot.page import tree_store
from gramlot.tree_store import TreeStoreResolver


class Page(GalleryPage, AsqueelPage):
    def main(self, root):
        pane = root.main(class_="example-page")
        tree_store(pane, datapath="records", method="invoice_tree",
                   tree_attributes={"id": "customer-invoices-tree", "labelAttribute": "caption"})

    @endpoint
    def invoice_tree(self, path="", label=None, attributes=None):
        if not isinstance(path, str):
            raise ValueError("Invalid invoice tree path")
        levels = path.split(".") if path else []
        prefixes = ("c_", "i_", "r_")
        if len(levels) > len(prefixes) or any(
            not key.startswith(prefix) or len(key) == 2 for key, prefix in zip(levels, prefixes)
        ):
            raise ValueError("Invalid invoice tree path")
        db = self.db
        nodes = Bag()
        if not levels:
            customers = db.table("invc.customer").query(
                columns="$id,$account_name", order_by="$account_name,$id", limit=25).fetch()
            for customer in customers:
                nodes.set_item("c_" + customer["id"], TreeStoreResolver(),
                               caption=customer["account_name"], node_kind="customer")
            return nodes

        customer_id = levels[0][2:]
        if len(levels) == 1:
            invoices = db.table("invc.invoice").query(
                columns="$id,$inv_number", where="$customer_id=:customer", customer=customer_id,
                order_by="$date,$inv_number,$id").fetch()
            for invoice in invoices:
                nodes.set_item("i_" + invoice["id"], TreeStoreResolver(),
                               caption=invoice["inv_number"], node_kind="invoice")
            return nodes

        lines = db.table("invc.invoice_row")
        belongs_to_invoice = "$invoice_id=:invoice AND @invoice_id.customer_id=:customer"
        ancestry = dict(customer=customer_id, invoice=levels[1][2:])
        if len(levels) == 2:
            rows = lines.query(columns="$id,$quantity", where=belongs_to_invoice,
                               order_by="$id", **ancestry).fetch()
            for number, row in enumerate(rows, 1):
                caption = f"Line {number}"
                if row["quantity"] is not None:
                    caption += f" · Quantity {row['quantity']}"
                nodes.set_item("r_" + row["id"], TreeStoreResolver(),
                               caption=caption, node_kind="line")
            return nodes

        product = lines.query(
            columns="$product_id,@product_id.code AS code,@product_id.description AS description",
            where=belongs_to_invoice + " AND $id=:line", line=levels[2][2:],
            **ancestry).fetchRecord(ignoreMissing=True)
        if product and product["product_id"]:
            nodes.set_item("p_" + product["product_id"], None,
                           caption=" · ".join(filter(None, (product["code"], product["description"]))) or product["product_id"], node_kind="product")
        return nodes
