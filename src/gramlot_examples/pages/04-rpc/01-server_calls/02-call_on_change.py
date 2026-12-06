from gramlot_examples.gallery import GalleryPage
from gramlot import endpoint


class Page(GalleryPage):
    def main(self, root):
        pane = root.div(class_="example-page stack", datapath="quote")

        form = pane.form(class_="card stack")
        form.html_label("Quantity", for_="quantity")
        form.input(type="number", min=0, value="^.quantity", live=True, id="quantity")

        result = pane.section(class_="card stack")
        result.h2("Quote")
        facts = result.formlet(columns=2, col_min_width="12rem")
        for label, key in (("Total", "total"), ("Status", "status")):
            facts.div(f"^.{key}", lbl=label, id=key)

        pane.dataRpc("quote", result_path=".total", quantity="^.quantity", _delay=500, _init=True,
                     _onCalling="this.SET('.status', 'Asking the server for ' + quantity)",
                     _onResult="this.SET('.status', 'Answered ' + result + ' for ' + quantity)")

    @endpoint
    def quote(self, quantity, **kwargs):
        if quantity is None:
            quantity = 0
        return quantity * (8 if quantity >= 10 else 10)
