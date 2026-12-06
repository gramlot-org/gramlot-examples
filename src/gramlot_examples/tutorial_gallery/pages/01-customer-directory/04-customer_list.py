from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        directory = root.contentPane(datapath="directory")
        grid = directory.grid(storepath=".customers", rowMode="values", height="12rem",
                              selectionMode="single", selectedRowData="^.selected")
        columns = grid.struct()
        columns.column("name", name="Customer", width="11rem")
        columns.column("shipping", name="Shipping city", width="10rem")

        details = directory.formlet(datapath=".selected", col_min_width="12rem")
        details.div("^.name", lbl="Customer")
        details.div("^.shipping", lbl="Shipping city")
        details.div("^.billing", lbl="Billing city")
