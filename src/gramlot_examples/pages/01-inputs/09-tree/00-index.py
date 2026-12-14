from gramlot_examples.gallery import GalleryPage

class Page(GalleryPage):
    title = "Bag trees"
    def main(self, root):
        main_content = root.main(class_="example-page stack", padding="24px")
        main_content.h1("Bag trees")
        main_content.p("A tree always displays a Bag. Open Tree to explore branches, captions, icons, checks and actions in one workspace.")
        main_content.p("Use the tabs to compare browsing, checking a branch, copying a document and acting on a row.")
