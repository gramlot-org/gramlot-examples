from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        line = root.div(display="flex", flex_wrap="wrap", gap="1rem")
        for name in ("North", "Central", "South"):
            line.div(name, flex="1 1 12rem", padding="1rem", background="whitesmoke", color="black")
