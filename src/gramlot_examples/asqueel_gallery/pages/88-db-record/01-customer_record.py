"""Read one customer by its primary key."""
from gramlot_examples.gallery import GalleryPage
from gramlot_py_server.db.asqueel import AsqueelPage
from genro_bag import Bag
from gramlot import endpoint


class Page(GalleryPage, AsqueelPage):
    def main(self, root):
        pane = root.main(datapath="customer", class_="example-page stack")
        pane.formlet().dbSelect(value="^.id", table='invc.customer', caption_field='account_name', selectedCaption=".name", lbl="Customer",
                                placeholder="Search customers", id="record-customer")
        load = pane.button("Load customer", disabled="^.id:=!{}")
        load.dataRpc("load_customer", customer_id="=.id", name="=.name", result_path=".record",
                     _ask=dict(title="Load {name}", msg="Read the customer record for {name}?"))
        fields = pane.formlet(datapath=".record", col_min_width="12rem")
        fields.div("^.account_name", lbl="Account name", id="record-name")
        fields.div("^.suburb", lbl="Locality", id="record-suburb")
        fields.div("^.state_name", lbl="State", id="record-state")

    @endpoint
    def load_customer(self, customer_id=None, name=None):
        if not customer_id:
            return Bag()
        customer = self.db.table("invc.customer").query(
            columns="$id,$account_name,$suburb,$state,@state.name AS state_name",
            where="$id=:customer_id", customer_id=customer_id).fetchRecord(ignoreMissing=True)
        return Bag(dict(customer.items())) if customer is not None else Bag()
