from gramlot_examples.gallery import GalleryPage
from gramlot import source

RECORDS = {"lamp": ("Lamp", 3), "desk": ("Desk", 0), "chair": ("Chair", 12)}


class Page(GalleryPage):
    def main(self, root):
        pane = root.div(class_="example-page stack", datapath="catalog")

        pane.filteringSelect(lbl="Record", value="^.record_id", id="record",
            values=",".join(f"{key}:{name}" for key, (name, _) in RECORDS.items()))

        details = pane.section("Waiting for the server", class_="card stack", id="details")
        details.remote("details", record_id="^.record_id")


    @source
    def details(self, root, record_id, **kwargs):
        name, stock = RECORDS[record_id]
        root.h2(name, id="name")
        root.p(f"{stock} in stock", id="stock")
