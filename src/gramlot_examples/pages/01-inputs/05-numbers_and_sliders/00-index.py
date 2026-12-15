"""Introduction to a gallery lesson group."""
from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = 'Numbers and sliders'

    def main(self, root):
        main_content = root.main(class_="example-page stack", padding="24px")
        main_content.h1(self.title)
        main_content.p('Enter a number directly, turn a dial or choose a star rating. Explore how bounds and step size affect the value in Data.')
        main_content.p('Expand this group in the navigation and choose a lesson. Each lesson includes a working example, an explanation and its source code.')
        lessons = main_content.ul()
        item = lessons.li()
        item.strong('Sliders')
        item.p('The horizontal and vertical sliders share a level. Compare the 2D slider, which holds its position, with a joystick that returns to the center.')
        item = lessons.li()
        item.strong('Number editing')
        item.p('Try a comma decimal, an integer and an exact Decimal. Invalid text stays in the field without changing Data.')
