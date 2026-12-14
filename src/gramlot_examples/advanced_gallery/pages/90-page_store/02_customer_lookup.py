"""Publish a customer key; receive the record and outcome through a binder."""
from genro_bag import Bag
from gramlot import PageStore as BasePageStore
from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):

    def main(self, root):
        pane = root.main(datapath="view", class_="stack", padding="24px", max_width="720px")
        fields = pane.formlet(col_min_width="14rem")
        fields.textbox(id="current-page-id", lbl="This page ID", value=self.page_id, readonly=True)
        pane.a("Open a connected copy", href="./02_customer_lookup", target="_blank",
               rel="opener", id="open-connected-copy")
        pane.dataBinder(".customer", "customer")
        fields.textbox(id="customer-key", lbl="Customer ID", value="^.requested_pkey", placeholder="1 or 2")
        pane.button("Load customer", id="load-customer", pkey="=.requested_pkey",
                    action="gramlot.publish({topic: 'load_customer', server: true}, {pkey});")
        results = pane.formlet(columns=3, col_min_width="12rem")
        results.div("^.customer?status", lbl="Status", id="customer-status")
        results.div("^.customer?pkey", lbl="Loaded ID", id="loaded-key")
        results.div("^.customer.record.name", lbl="Name", id="customer-name")
        results.div("^.customer.record.email", lbl="Email", id="customer-email")
        results.div("^.customer.error", lbl="Error", id="customer-error")
        results.div("^.customer?sender_page_id", lbl="Published by page", id="sender-page-id")
        pane.dataController(
            """
            this.SET('.notification.record', record);
            this.SET('.notification.pkey', pkey);
            this.SET('.notification.sender', _subscription_metadata.pageId);
            """,
            subscribe_customer_loaded=True,
        )
        events = pane.formlet(columns=3, col_min_width="12rem")
        events.div("^.notification.pkey", lbl="Server event — customer ID", id="event-customer-key")
        events.div("^.notification.record.name", lbl="Server event — name", id="event-customer-name")
        events.div("^.notification.sender", lbl="Server event — PageStore ID", id="event-store-id")
        remote = pane.details(id="cross-page-controls")
        remote.summary("Publish to another page")
        recipient = remote.formlet(columns=1)
        recipient.textbox(lbl="Recipient page ID", id="target-page-id", value="^.target_page_id")
        remote.button(
            "Load on recipient page", id="load-on-recipient",
            pkey="=.requested_pkey", targetPageId="^.target_page_id",
            disabled="==!targetPageId",
            action="""
                this.SET('.delivery', 'Sending');
                gramlot.publish(
                    {topic: 'load_customer', server: true, pageId: targetPageId},
                    {pkey}
                ).then(
                    () => this.SET('.delivery', 'Accepted'),
                    error => this.SET('.delivery', error.code + ': ' + error.message)
                );
            """,
        )
        remote.div("^.delivery", lbl="Publication", id="delivery-status")


class PageStore(BasePageStore):
    def main(self, root):
        self.data.set_item("customer", Bag({"record": Bag(), "error": ""}),
                           _attributes={"status": "unset"})
        root.dataController(func="load_customer", subscribe_load_customer=True)

    def load_customer(self, node, pkey, *, _subscription_metadata):
        customer = self.data.get_node("customer")
        self.data.set_item("customer.error", "")
        customer.set_attr({"status": "loading", "sender_page_id": _subscription_metadata["pageId"]})
        try:
            record = self.read_customer(pkey)
        except LookupError as error:
            self.data.set_item("customer.error", str(error))
            customer.set_attr({"status": "error"})
            return
        self.data.set_item("customer.record", record)
        customer.set_attr({"pkey": pkey, "status": "loaded"})
        self.publish(
            "customer_loaded", {"pkey": pkey, "record": record},
            page_id=_subscription_metadata["pageId"],
        )

    def read_customer(self, pkey):
        # Fixed records keep this lesson independent of a database integration.
        records = {
            "1": {"name": "Mario Rossi", "email": "mario@example.com"},
            "2": {"name": "Anna Bianchi", "email": "anna@example.com"},
        }
        if pkey not in records:
            raise LookupError("Customer not found")
        return Bag(records[pkey])
