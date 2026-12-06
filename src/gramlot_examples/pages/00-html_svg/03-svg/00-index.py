from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = 'SVG drawing'

    def main(self, root):
        root.h1(self.title)
        root.p('Declare SVG shapes in the same Source tree.')
