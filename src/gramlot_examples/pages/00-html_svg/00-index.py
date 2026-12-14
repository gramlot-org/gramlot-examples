from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = 'HTML and SVG basics'

    def main(self, root):
        root.h1(self.title)
        root.p('Build a page from HTML and SVG, style its elements, add labels and boxes, connect values and attributes to the Data store, and inspect Data and Source.')
