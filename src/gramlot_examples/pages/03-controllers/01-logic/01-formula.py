from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        pane = root.div(class_="example-page stack", datapath="order")
        form = pane.formlet(class_="card", col_min_width="14rem")
        form.numberTextBox(lbl="Price", id="price", dtype="R", live=True, value="^.price")
        form.numberTextBox(lbl="Quantity", id="quantity", dtype="R", live=True, value="^.quantity")
        form.numberTextBox(lbl="VAT rate", id="vat", dtype="R", live=True, value="^.vat")
        result = pane.section(class_="card stack")
        result.h2("Results")
        facts = result.formlet(columns=2, col_min_width="12rem")
        for label, key in (("Total (price × quantity)", "total"), ("Gross (total × (1 + VAT), = vat)", "gross"),
                           ("Size (_if / _else)", "size")):
            facts.div(f"^.{key}", lbl=label, id=key)

        pane.dataFormula(".total", "price * quantity", price="^.price", quantity="^.quantity", _init=True)
        pane.dataFormula(".gross", "Math.round(total * (1 + vat) * 100) / 100", total="^.total", vat="=.vat",
                         _init=True)
        pane.dataFormula(".size", "'large order'", total="^.total", _if="total > 100", _else="'small order'",
                         _init=True)
