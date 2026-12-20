from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        root.filteringSelect(lbl="Direction", values="row:Row,column:Column", value="^axis", default="row")
        line = root.div(display="flex", flex_direction="^axis", align_items="center", gap="1rem")
        line.strong("Title")
        line.span("Description")
