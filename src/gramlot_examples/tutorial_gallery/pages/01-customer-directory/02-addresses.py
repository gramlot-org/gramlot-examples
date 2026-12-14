from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        customer = root.formlet(datapath="customer", columns=1, max_width="26rem")
        customer.textbox(lbl="Customer name", value="^.name", default="Ada", live=True)
        self.address(customer.formlet(datapath=".shipping", columns=1), "Shipping city")
        self.address(customer.formlet(datapath=".billing", columns=1), "Billing city")

    def address(self, fields, label):
        fields.textbox(lbl=label, value="^.city", live=True)
        fields.div("^.city", lbl="Preview")
