use gramlot_rust_server::page_store::{
    Attrs, Bag, Factory, PageStore, Publication, Subscription, Value,
};
use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.main(kw! { datapath: "view", class: "stack", padding: "24px", max_width: "720px" });
    pane.dataFormula(kw! { result_path: ".pageId", formula: "gramlot.pageId", _onBuilt: true });
    pane.dataBinder(kw! { destination_path: ".customer", server_path: "customer" });
    let mut fields = pane.formlet(kw! { col_min_width: "14rem" });
    fields.textbox(kw! { id: "current-page-id", lbl: "This page ID", value: "^.pageId", readonly: true });
    fields.textbox(kw! { id: "customer-key", lbl: "Customer ID", value: "^.requested_pkey", placeholder: "1 or 2" });
    pane.a(kw! {
        href: "./02_customer_lookup", target: "_blank", rel: "opener",
        id: "open-connected-copy",
    })
    .set_text("Open a connected copy");
    pane.button(kw! {
        id: "load-customer", pkey: "=.requested_pkey",
        action: "gramlot.publish({topic:'load_customer', server:true}, {pkey});",
    })
    .set_text("Load customer");
    let mut results = pane.formlet(kw! { columns: 3, col_min_width: "12rem" });
    results.div(kw! { lbl: "Status", id: "customer-status" }).set_text("^.customer?status");
    results.div(kw! { lbl: "Loaded ID", id: "loaded-key" }).set_text("^.customer?pkey");
    results.div(kw! { lbl: "Name", id: "customer-name" }).set_text("^.customer.record.name");
    results.div(kw! { lbl: "Email", id: "customer-email" }).set_text("^.customer.record.email");
    results.div(kw! { lbl: "Error", id: "customer-error" }).set_text("^.customer.error");
    results.div(kw! { lbl: "Published by page", id: "sender-page-id" }).set_text("^.customer?sender_page_id");
    pane.dataController(kw! {
        subscribe_customer_loaded: true,
        script: "this.SET('.notification.record', record); this.SET('.notification.pkey', pkey); this.SET('.notification.sender', _subscription_metadata.pageId);",
    });
    let mut events = pane.formlet(kw! { columns: 3, col_min_width: "12rem" });
    events.div(kw! { lbl: "Server event — customer ID", id: "event-customer-key" }).set_text("^.notification.pkey");
    events.div(kw! { lbl: "Server event — name", id: "event-customer-name" }).set_text("^.notification.record.name");
    events.div(kw! { lbl: "Server event — PageStore ID", id: "event-store-id" }).set_text("^.notification.sender");
    let mut details = pane.details(kw! { id: "cross-page-controls" });
    details.summary(kw! {}).set_text("Publish to another page");
    let mut recipient = details.formlet(kw! { columns: 1 });
    recipient.textbox(kw! { lbl: "Recipient page ID", id: "target-page-id", value: "^.target_page_id" });
    details.button(kw! {
        id: "load-on-recipient", pkey: "=.requested_pkey",
        targetPageId: "^.target_page_id", disabled: "==!targetPageId",
        action: "this.SET('.delivery','Sending'); gramlot.publish({topic:'load_customer',server:true,pageId:targetPageId},{pkey}).then(() => this.SET('.delivery','Accepted'), error => this.SET('.delivery',error.code + ': ' + error.message));",
    }).set_text("Load on recipient page");
    details.div(kw! { lbl: "Publication", id: "delivery-status" }).set_text("^.delivery");
    page
}


pub const PAGE_STORE: Option<Factory> = Some(customer_store);

fn customer_store() -> PageStore {
    let mut data = Bag::new();
    data.set_item("customer.record", Bag::new()).unwrap();
    data.set_item("customer.error", "").unwrap();
    data.set_attrs("customer", [("status".into(), "unset".into())].into())
        .unwrap();
    PageStore::new(data, &[]).with_subscriptions(&[Subscription {
        topic: "load_customer",
        run: load_customer,
    }])
}

fn load_customer(
    data: &mut Bag,
    payload: &Attrs,
    sender: &str,
) -> Result<Option<Publication>, String> {
    let pkey = payload.get("pkey").cloned().unwrap_or_default();
    let record = if pkey == Value::from("1") {
        Some(("Mario Rossi", "mario@example.com"))
    } else if pkey == Value::from("2") {
        Some(("Anna Bianchi", "anna@example.com"))
    } else {
        None
    };
    let edit = |e: gramlot_rust_server::page_store::BagError| e.to_string();
    data.set_item("customer.error", "").map_err(edit)?;
    data.set_attrs(
        "customer",
        [
            ("status".into(), "loading".into()),
            ("sender_page_id".into(), sender.into()),
        ]
        .into(),
    )
    .map_err(edit)?;
    let Some((name, email)) = record else {
        data.set_item("customer.error", "Customer not found")
            .map_err(edit)?;
        data.set_attrs("customer", [("status".into(), "error".into())].into())
            .map_err(edit)?;
        return Ok(None);
    };
    let mut customer = Bag::new();
    customer.set_item("name", name).map_err(edit)?;
    customer.set_item("email", email).map_err(edit)?;
    data.set_item("customer.record", customer.clone())
        .map_err(edit)?;
    data.set_attrs(
        "customer",
        [
            ("status".into(), "loaded".into()),
            ("pkey".into(), pkey.clone()),
        ]
        .into(),
    )
    .map_err(edit)?;
    Ok(Some(Publication {
        page_id: sender.into(),
        topic: "customer_loaded".into(),
        payload: [("pkey".into(), pkey), ("record".into(), customer.into())].into(),
    }))
}
