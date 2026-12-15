from genro_bag import Bag
from gramlot import endpoint
from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        root.dataRemote("options.documents.catalog", "catalog_children", cacheTime=-1)
        root.checkBoxText(values="^options", value="^selected", hierarchical=True, eagerCheck=True,
                          popup=True, lbl="Documents", id="hierarchy")
        root.button("Clear", action="this.SET('selected', null)", id="clear")
        root.code("^selected", id="selected-paths")

    @endpoint
    def catalog_children(self):
        return Bag({"guide": None, "reference": None})
