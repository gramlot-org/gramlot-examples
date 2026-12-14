"""Two client copies bound to one server order."""
from decimal import Decimal
from genro_bag import Bag
from gramlot import PageStore as BasePageStore
from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):

    def main(self, root):
        pane = root.main(datapath="view", class_="stack", padding="24px", max_width="720px")
        pane.dataBinder(".order", "order")
        pane.dataBinder(".mirror", "order")
        fields = pane.formlet(col_min_width="14rem")
        fields.numberTextBox(id="quantity", lbl="First client copy", dtype="L", value="^.order.quantity")
        fields.numberTextBox(id="mirror-quantity", lbl="Second client copy", dtype="L", value="^.mirror.quantity")
        results = pane.formlet(columns=3, col_min_width="12rem")
        results.div("^.order.unit_price", lbl="Unit price")
        results.div("^.order.total", lbl="Server total", id="total")
        results.div("^.order.status", lbl="Status", id="status")


class PageStore(BasePageStore):
    def main(self, root):
        self.data.set_item("order", Bag(dict(quantity=2, unit_price=Decimal("12.50"),
                                            total=Decimal("25.00"), status="Ready")))
        root.dataController(func="calculate", quantity="^order.quantity")

    def calculate(self, node, quantity):
        try:
            amount = int(quantity)
            if amount < 0:
                raise ValueError
        except (TypeError, ValueError):
            self.data.set_item("order.status", "Enter a non-negative whole quantity")
            return
        self.data.set_item("order.total", amount * self.data.get_item("order.unit_price"))
        self.data.set_item("order.status", "Calculated on the server")
