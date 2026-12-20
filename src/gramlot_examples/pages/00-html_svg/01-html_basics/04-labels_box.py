from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        fields = root.formlet(columns=1, datapath="contact", lbl_position="L", box_c_width="100%")
        fields.textbox(lbl="Name", value="^.name", live=True)
        fields.div("^.name", lbl="Preview")
