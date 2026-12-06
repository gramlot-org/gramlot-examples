from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        root.input(value="^example.name", lbl="Name")
        root.div("^example.name", lbl="Your name", lbl_variant="card",
                 font_size="24px", text_align="center")
