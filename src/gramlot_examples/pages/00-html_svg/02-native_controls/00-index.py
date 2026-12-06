from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = 'Labels and boxes'

    def main(self, root):
        root.h1(self.title)
        root.p('Use labels and boxes with native HTML elements.')
