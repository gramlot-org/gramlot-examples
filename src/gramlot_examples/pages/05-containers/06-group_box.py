from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    devices = ("desktop", "tablet", "phone")
    locale = "it-IT"

    def main(self, root):
        main_content = root.main(class_="example-page stack")
        group = main_content.groupBox(id="customer-group", lbl="Customer", datapath="customer", copy=True, max_width="44rem")
        fields = group.formlet(col_min_width="18rem", lbl_position="L", box_c_width="100%")
        fields.textbox(value="^.name", lbl="Name")
        fields.dateTextBox(value="^.date", lbl="Date", format="short")
        fields.numberTextBox(value="^.amount", lbl="Exact amount", dtype="N")
        fields.checkbox(value="^.enabled", lbl="Active", default=True)
        other = main_content.groupBox(lbl_value="^other.kind", lbl_values="internal:Internal note,public:Public note", datapath="other", lbl_variant="underline", max_width="24rem")
        other.textbox(value="^.note", lbl="Note", box_c_width="100%")
