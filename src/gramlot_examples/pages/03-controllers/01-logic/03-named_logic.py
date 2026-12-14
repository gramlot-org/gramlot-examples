from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        pane = root.div(class_="example-page stack", datapath="cart")
        pane.numberTextBox(lbl="Price", value="^.price", live=True, id="price")

        facts = pane.formlet(columns=2, col_min_width="12rem")
        for label, key in (("Final price (func='finalPrice')", "final"), ("Changes seen (func='countChange')", "changes"),
                           ("Last reason", "reason")):
            facts.div(f"^.{key}", lbl=label, id=key)

        pane.dataFormula(".final", func="finalPrice", price="^.price", threshold=100, _init=True)
        pane.dataController(func="countChange", price="^.price")
