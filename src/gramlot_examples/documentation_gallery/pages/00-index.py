from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = "Documentation gallery"

    def main(self, root):
        pane = root.main(padding="24px")
        pane.h1("Documentation gallery")
        pane.p("Interactive examples accompanying the Gramlot developer manual.")
