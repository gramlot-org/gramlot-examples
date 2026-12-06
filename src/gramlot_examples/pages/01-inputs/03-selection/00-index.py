"""Introduction to a gallery lesson group."""
from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = 'Selecting values'

    def main(self, root):
        main_content = root.main(class_="example-page stack", padding="24px")
        main_content.h1(self.title)
        main_content.p('For a few visible options, compare a single stored code with individual radio flags in Single choice. For a longer list, use a filtering select to store the selected code. Use a combo box when users may enter a value outside the list.')
