from gramlot_examples.gallery import GalleryPage
from gramlot import endpoint

MENUS = {"dishes": ("Soup", "Risotto", "Fish"), "drinks": ("Water", "Lemonade", "Coffee")}


class Page(GalleryPage):
    def main(self, root):
        pane = root.div(class_="example-page stack", datapath="kitchen")

        pane.filteringSelect(lbl="Table", value="^.table", id="table",
            values=",".join(f"{key}:{key.title()}" for key in MENUS))

        result = pane.groupBox(lbl="Menu, loaded by the server when it is read")
        result.p("^.menu", id="menu")

        result.button("Read current value", id="read-menu").dataController(func="readMenu")
        result.p("^.read_value", lbl="Snapshot returned by the explicit read", id="read-value")

        pane.dataRemote(".menu", "load_menu", cacheTime=5, table="^.table")

    @endpoint
    def load_menu(self, table, **kwargs):
        return ", ".join(MENUS[table])
