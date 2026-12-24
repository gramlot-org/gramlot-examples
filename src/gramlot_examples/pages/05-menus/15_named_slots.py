from genro_bag import Bag
from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        demo = root.main(class_="example-page stack", datapath="supplies")
        demo.menu(presentation="bar", slots="heading,*,languageSelector", heading_text="Packing list")
        demo.p("Choose a preset, search for a product or double-click a row to edit it.")
        demo.dataSetter(".rows", Bag(dict(pens=Bag(dict(product="Pens", quantity=12)),
                                          pads=Bag(dict(product="Pads", quantity=1)))))
        frame = demo.frameGrid(storepath=".rows", rowMode="values", selectionMode="multi",
                               height="19rem", toolbar="addrow,duprow,delrow,|,*,searchOn",
                               addrow_defaults=[("Single pad", dict(product="Pads", quantity=1)),
                                                ("Box of pens", dict(product="Pens", quantity=12))])
        columns = frame.grid.struct()
        columns.column(field="product", name="Product")
        columns.column(field="quantity", name="Quantity", dtype="L", edit=True)
        form = frame.grid.linkedForm(frameCode="packing", store="memory", identifier="nodelabel", datapath=".detail",
                                     attachTo=demo, dialog_title="Packing item", dialog_width="30rem",
                                     dialog_height="16rem", toolbar="navigation,*,semaphore,|,formcommands,locker")
        fields = form.record.formlet(columns=2, margin="1rem", gap="1rem")
        fields.textbox(lbl="Product", value="^.product", validate_notnull=True)
        fields.numberTextBox(lbl="Quantity", dtype="L", value="^.quantity")

    def slot_heading(self, bar, text):
        bar.menuline(group=True).strong(text)
