"""Introduction to a gallery lesson group."""
from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = 'Checkboxes and switches'

    def main(self, root):
        main_content = root.main(class_="example-page stack", padding="24px")
        main_content.h1(self.title)
        main_content.p('Use Boolean fields to compare two presentations of one preference. Use checkBoxText when several choices may be true at once. Hierarchical choices shows what happens when a checked branch loads its children.')
