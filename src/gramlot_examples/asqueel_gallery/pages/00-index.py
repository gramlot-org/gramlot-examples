"""Welcome page for the Asqueel gallery."""
from gramlot import Page as BasePage


class Page(BasePage):
    title = "Asqueel gallery"

    def main(self, root):
        pane = root.main(padding="24px", class_="gallery-directory-page")
        pane.h1(self.title)
        pane.p("Explore the invoice model through read-only PostgreSQL queries. Start with a customer and follow the related invoices and products.")
