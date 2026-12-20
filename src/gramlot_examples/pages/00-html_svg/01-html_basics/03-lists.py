from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        section = root.section(padding="16px", border_radius="8px",
                               background="whitesmoke", color="black")
        section.h2("Learning topics", color="steelblue")
        items = section.ul()
        for name in ("HTML", "SVG", "Data"):
            items.li(name)
