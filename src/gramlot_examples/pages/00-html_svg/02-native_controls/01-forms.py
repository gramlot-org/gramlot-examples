from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        root.input(type="text", value="Ada", lbl="Name", box_width="min(100%, 28rem)")
        summary = root.div(lbl="Summary", box_width="min(100%, 28rem)",
                           box_padding="16px", box_border="1px solid var(--gramlot-border)",
                           box_border_radius="8px")
        summary.p("An HTML element can contain other elements.")
        root.html_button("Continue", type="button")
