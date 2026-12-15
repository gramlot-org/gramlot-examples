from gramlot.collections.barcodes import mygramlot as barcodes
from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    gramlots = [barcodes]

    def main(self, root):
        main_content = root.main(datapath="codes", class_="example-page grid code-samples", padding="1rem")

        qr = main_content.groupBox(lbl="QR code", datapath=".qr", class_="stack")
        qr.qrCode(class_="code-preview", value="^.value", size=198)
        qr.textbox(lbl="Text or URL", value="^.value", live=True, width="100%")
        qr.p("Edit the text, then scan the code with your phone.")

        linear = main_content.groupBox(lbl="Barcode", datapath=".linear", class_="stack")
        options = "=_gramlot.widgets.enum?widget=barCode&property=format"
        linear.filteringSelect(lbl="Format", value="^.format", values=options, default="CODE128")
        linear.menu(value="^.format", values=options)
        linear.barCode(value="^.value", format="^.format", class_="code-preview")
        linear.textbox(lbl="Value", value="^.value", live=True, width="100%")
        linear.button("Restore sample", fire=".restore")
        linear.dataController(
            "this.SET('.value', samples.getItem(format))",
            format="^.format", samples="=.samples", restore="^.restore", _onStart=True,
        )
