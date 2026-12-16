"""Welcome page for the Asqueel gallery."""
from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    title = "Asqueel gallery"

    def main(self, root):
        pane = root.main(class_="example-page stack")
        pane.h1(self.title)
        pane.p("Explore the invoice model through read-only PostgreSQL queries. Start with a customer and follow the related invoices and products.")
