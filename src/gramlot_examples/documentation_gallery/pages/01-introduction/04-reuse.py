from gramlot_examples.gallery import GalleryPage
from gramlot_examples.documentation_gallery.triangle import triangle


class Page(GalleryPage):
    def main(self, root):
        pane = root.div(datapath="example", class_="triangle-body")
        triangle(pane, 8, 6, "#3366cc")
