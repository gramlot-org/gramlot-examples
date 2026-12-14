from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        root.h1("Hello, Gramlot!")
        root.p("This heading and paragraph come from a Source tree.")
