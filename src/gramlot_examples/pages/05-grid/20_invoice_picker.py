"""Pick products from a resident catalog and edit an invoice."""
from genro_bag import Bag
from gramlot_examples.gallery import GalleryPage


PRODUCTS = [
    ("P01", "Desk lamp", 45, 22), ("P02", "Desk chair", 120, 10),
    ("P03", "Oak desk", 350, 22), ("P04", "Notebook", 5, 4),
    ("P05", "Pen set", 12, 22), ("P06", "Bookcase", 180, 10),
    ("P07", "Retired shelf", 70, 22),
]


class Page(GalleryPage):
    def main(self, root):
        tabs = root.tabContainer(height="min(670px, 94vh)", width="100%")
        for code, title in (("draft", "New invoice"), ("existing", "Invoice 104"),
                            ("locked", "Read only"), ("repeat", "Allow repeats")):
            pane = tabs.contentPane(title=title, datapath=code, padding="10px")
            self.invoice(pane, code)

    def invoice(self, pane, code):
        catalog = Bag()
        for key, name, price, rate in PRODUCTS:
            catalog.set_item(key, None, id=key, description=name, unit_price=price, vat_rate=rate,
                             status="active" if key != "P07" else "retired")
        pane.dataSetter(".lines.products", catalog)
        pane.dataSetter(".lines.rows", Bag())
        pane.h2("Invoice 104::[en]" if code == "existing" else "Invoice · Studio Nord::[en]")
        pane.p("This invoice is read only.::[en]" if code == "locked" else "Select products with Pick records. Double-click a quantity to edit it.::[en]")
        form = pane.div(form=True, _workspace=True, datapath=".lines",
                        selfsubscribe_formStatus="this.SET('#WORKSPACE.canSave',p_0.canSave)")
        locked = code == "locked"
        frame = form.frameGrid(storepath=".rows", rowMode="values", height="min(340px, 46vh)",
            toolbar="picker" if locked else "picker,delrow", picker="product_id", picker_storepath=".products",
            picker_identifier="id", picker_columns="id,description,unit_price,vat_rate",
            picker_searchOn="id,description", picker_nodup=code != "repeat",
            picker_filter=dict(columns=["status"], dtype="T", value="^active$"),
            picker_mapping={"description":"description"}, picker_defaults={}, footer="Totals::[en]")
        frame.toolbar.value.get_node("picker").set_attr(dict(disabled=locked))
        s = frame.grid.struct()
        s.column("product_id", name="Code", width="75px")
        s.column("description", name="Product", width="150px")
        s.column("quantity", name="Qty", width="72px", dtype="L", edit=dict(validate_min=1), editDisabled=locked)
        s.column("unit_price", name="Unit price", width="105px", dtype="N", format="0.00")
        s.column("vat_rate", name="VAT %", width="78px", dtype="L")
        for field, title, formula in (("net","Net","quantity * unit_price"),
                                      ("vat","VAT","net * vat_rate / 100"), ("gross","Gross","net + vat")):
            s.column(field, name=title, width="105px", dtype="N", calculated=True, formula=formula,
                     format="0.00", totalize=True, footer_format="0.00")
        form.dataController(func="loadInvoice", code=code, _onBuilt=True)
        form.dataController(func="priceLines", rows="^.rows", catalog="=.products", _delay=1)
        summary = form.div(display="flex", flex_wrap="wrap", gap="12px", margin_top="8px")
        summary.span("^.totalize.net", lbl="Net::[en]", dtype="N", format="0.00", font_weight="600")
        summary.span("^.totalize.vat", lbl="VAT::[en]", dtype="N", format="0.00", font_weight="600")
        summary.span("^.totalize.gross", lbl="Gross::[en]", dtype="N", format="0.00", font_weight="600")
        if not locked:
            actions = form.div(display="flex", gap="8px", margin_top="10px")
            actions.button("Save", action="saveInvoice", invoiceCode=code, disabled="^#WORKSPACE.canSave:=!{}")
            actions.button("Discard", action="discardInvoice")
        pane.p("Test data only · prices in EUR::[en]")
