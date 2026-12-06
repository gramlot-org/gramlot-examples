"""A page family shares one socket while each customer page owns a PageStore."""
from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):

    def main(self, root):
        pane = root.contentPane(class_="stack", padding="24px", gap="16px")
        pane.a("Open a connected customer window", href="./02_customer_lookup",
               target="_blank", rel="opener", id="open-family-window")
        pane.h2("Direct iframe")
        pane.iframe(src="./02_customer_lookup", title="Direct customer page",
                    id="direct-customer", width="100%", height="560px")
        pane.h2("Nested iframe")
        pane.iframe(src="./04_nested_branch", title="Intermediate page with a customer iframe",
                    id="customer-branch", width="100%", height="700px")
