"""Explore tables, fields and relations through the Kajenn model resolver."""
from gramlot_examples.gallery import GalleryPage
from gramlot_py_server.db.asqueel import AsqueelPage
from gramlot_py_server.asqueel_relations import AsqueelRelations, relation_tree


class Page(AsqueelRelations, GalleryPage, AsqueelPage):
    relation_roots = ("invc.customer",)

    def main(self, root):
        pane = root.main(class_="example-page")
        relation_tree(pane, datapath="model", table="invc.customer",
                      tree_attributes={"id": "invoice-model-tree"})
