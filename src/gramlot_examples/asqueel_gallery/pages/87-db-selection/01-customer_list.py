"""Load a small, ordered selection of customers for one state."""
from gramlot_examples.gallery import GalleryPage
from gramlot_py_server.db.asqueel import AsqueelPage
from genro_bag import Bag
from gramlot import endpoint


class Page(GalleryPage, AsqueelPage):
    def main(self, root):
        pane = root.main(datapath="customers", class_="example-page stack")
        pane.dataSetter(".selection", Bag({"rows": Bag(), "count": 0}))
        pane.formlet().dbSelect(value="^.state", table='invc.state', caption_field='name', default="VIC",
                                lbl="State", id="selection-state")
        pane.dataRpc("load_customers", state="^.state", result_path=".selection", _init=True)
        frame = pane.frameGrid(storepath=".selection.rows", rowMode="attributes", height="320px")
        frame.grid.set_attr(id="customer-list-grid")
        columns = frame.grid.struct()
        columns.column("account_name", name="Customer", width="210px")
        columns.column("suburb", name="Locality", width="160px")
        columns.column("state", name="State", width="75px")
        pane.p("^.selection.count", id="customer-list-count", mask="Customers shown: {}")

    @endpoint
    def load_customers(self, state=None):
        rows = Bag()
        if state:
            records = self.db.table("invc.customer").query(
                columns="$id,$account_name,$suburb,$state", where="$state=:state",
                state=state, order_by="$account_name,$id", limit=25).fetch()
            for index, row in enumerate(records):
                rows.set_item(f"r{index}", None, _attributes=dict(row.items()))
        return Bag({"rows": rows, "count": len(rows)})
