from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = 'HTML basics'

    def main(self, root):
        root.h1(self.title)
        root.p('Declare elements, children and style attributes.')
