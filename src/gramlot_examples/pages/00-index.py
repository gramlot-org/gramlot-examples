from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = 'Base component reference'

    def main(self, root):
        pane = root.main(padding="24px", class_="gallery-directory-page")
        pane.h1(self.title)
        pane.p('Choose a component to look up its variants. Open Buttons to compare a command, a toggle and a dropdown; open Drawers to see what happens to a field when its panel closes. Use Tutorial for a guided first application.')
        pane.a("Run the gallery locally", href="https://github.com/gramlot-org/gramlot-examples#run-the-gallery-locally")
