from gramlot import Page as BasePage
from gramlot.db import DatabaseSelectors


class Page(DatabaseSelectors, BasePage):
    def main(self, root):
        pane = root.main(datapath="selection")
        pane.dbSelect(value="^.state", default="", dbtable="states", lbl="State")
        pane.checkBoxText(value="^.customers", dbtable="customers", popup=True,
                          condition="$state=:state", condition_state="^.state",
                          lbl="Customers")
        pane.p("^.customers")
