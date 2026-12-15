from gramlot_examples.gallery import GalleryPage
from gramlot.db import DbPage


class Page(GalleryPage, DbPage):
    def main(self, root):
        pane = root.main(datapath="selection")
        pane.dbSelect(value="^.state", default="", table='invc.state', caption_field='name', lbl="State")
        pane.checkBoxText(value="^.customers", table='invc.customer', caption_field='account_name', popup=True,
                          condition="$state=:state", condition_state="^.state",
                          lbl="Customers")
        pane.p("^.customers")
