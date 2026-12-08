from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        pane = root.div(class_="one-value", datapath="example")
        pane.input(value="^.name", lbl="Name")
        pane.div("^.name", lbl="Your name", lbl_variant="card",
                 font_size="24px", text_align="center")
