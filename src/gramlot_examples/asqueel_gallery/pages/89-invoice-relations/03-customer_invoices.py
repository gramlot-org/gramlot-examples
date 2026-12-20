"""Load customer invoices, their lines and products as each tree branch opens."""
from gramlot_examples.gallery import GalleryPage
from gramlot_py_server.db.asqueel import AsqueelPage
from genro_bag import Bag
from gramlot import endpoint
from gramlot.page import tree_store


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
            customers = db.table("invc.invoice").query(
                columns="$customer_id AS id,@customer_id.account_name AS account_name", distinct=True,
                order_by="@customer_id.account_name,$customer_id", limit=25).fetch()
            for customer in customers:
                nodes.set_item("c_" + customer["id"], None,
                               caption=customer["account_name"], node_kind="customer",
                               mode="M", _resolver_name="relManyResolver",
                               _from_fld="invc.customer.id", _target_fld="invc.invoice.customer_id",
                               _relation_value=customer["id"], _many_order_by="$date,$inv_number,$id")
            return nodes

        customer_id = levels[0][2:]
        if len(levels) == 1:
            invoices = db.table("invc.invoice").query(
                columns="$id,$inv_number", where="$customer_id=:customer", customer=customer_id,
                order_by="$date,$inv_number,$id").fetch()
            for invoice in invoices:
                nodes.set_item("i_" + invoice["id"], None,
                               caption=invoice["inv_number"], node_kind="invoice",
                               mode="M", _resolver_name="relManyResolver",
                               _from_fld="invc.invoice.id", _target_fld="invc.invoice_row.invoice_id",
                               _relation_value=invoice["id"], _many_order_by="$id")
            return nodes

        lines = db.table("invc.invoice_row")
        belongs_to_invoice = "$invoice_id=:invoice AND @invoice_id.customer_id=:customer"
        ancestry = dict(customer=customer_id, invoice=levels[1][2:])
        if len(levels) == 2:
            rows = lines.query(columns="$id,$quantity,$product_id", where=belongs_to_invoice,
                               order_by="$id", **ancestry).fetch()
            for number, row in enumerate(rows, 1):
                caption = f"Line {number}"
                if row["quantity"] is not None:
                    caption += f" · Quantity {row['quantity']}"
                nodes.set_item("r_" + row["id"], None,
                               caption=caption, node_kind="line", product_id=row["product_id"],
                               mode="O", _resolver_name="relOneResolver",
                               _from_fld="invc.invoice_row.product_id", _target_fld="invc.product.id",
                               _auto_relation_value="product_id")
            return nodes

        product = lines.query(
            columns="$product_id,@product_id.code AS code,@product_id.description AS description",
            where=belongs_to_invoice + " AND $id=:line", line=levels[2][2:],
            **ancestry).fetchRecord(ignoreMissing=True)
        if product and product["product_id"]:
            if attributes and "_relation_value" in attributes and attributes["_relation_value"] != product["product_id"]:
                return nodes
            nodes.set_item("p_" + product["product_id"], None,
                           caption=" · ".join(filter(None, (product["code"], product["description"]))) or product["product_id"], node_kind="product")
        return nodes
