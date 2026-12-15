from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        pane = root.div(class_="example-page stack", datapath="order")

        pane.dataSetter(".customer", "Ada Lovelace")
        pane.dataSetter(".price", 12.5)

        work = pane.div(class_="grid lesson-workbench")
        form = work.formlet(class_="card stack")
        form.textbox(lbl="Customer", value="^.customer", id="customer")
        form.numberTextBox(lbl="Quantity (default 1)", value="^.quantity", default=1, id="quantity")
        form.textbox(lbl="Note (default_value wins over default)", value="^.note", default_value="No note", default="Never used", id="note")
        form.numberTextBox(lbl="Price", value="^.price", attr_currency="EUR", id="price")

        summary = work.groupBox(lbl="The Data")
        facts = summary.formlet(columns=2, col_min_width="12rem")
        for label, pointer, key in (("Customer", "^.customer", "out-customer"),
                                    ("Quantity", "^.quantity", "out-quantity"),
                                    ("Note", "^.note", "out-note"),
                                    ("Price", "^.price", "out-price"),
                                    ("Currency (price?currency)", "^.price?currency", "out-currency"),
                                    ("Shipping city", "^.shipping.city", "out-city")):
            facts.div(pointer, lbl=label, id=key)

        summary.dataSetter(".customer", "Grace Hopper")
        summary.dataSetter(".shipping", {"city": "London", "zone": "EU"})
