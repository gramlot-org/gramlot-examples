use gramlot_rust_server::{kw, recipe::Pane};
use gramlot_rust_server::{recipe::El, Source};
use serde_json::Value;

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { class: "grouplet-demo", datapath: "order" });
    main_content.dataFormula(kw! {
        result_path: ".reviewed",
        formula: "(customer ? 1 : 0) + (billing ? 1 : 0) + (shipping ? 1 : 0)",
        customer: "^.customer.ui.checked", billing: "^.billing.ui.checked",
        shipping: "^.shipping.ui.checked", _init: true,
    });
    main_content.dataFormula(kw! {
        result_path: ".progress", formula: "reviewed + ' of 3 sections reviewed'",
        reviewed: "^.reviewed", _init: true,
    });
    let mut toolbar = main_content.menu(kw! { presentation: "bar", aria_label: "Order controls" });
    toolbar.menuline(kw! { caption: "Reload order cards", id: "reload-cards", action: "this.SET('.revision', this.GET('.revision') + 1)" });
    toolbar.menuline(kw! { group: true }).checkbox(kw! {
        value: "^.shipping.ui.closed", lbl: "Fold delivery", lbl_position: "R",
        id: "fold-delivery",
    });
    toolbar.menuline(kw! { group: true }).checkbox(kw! {
        value: "^.shipping.ui.checked", lbl: "Delivery reviewed", lbl_position: "R",
        id: "review-delivery",
    });
    toolbar.menuline(kw! { group: true }).span(kw! { id: "review-progress", class: "demo-badge" })
        .set_text("^.progress");
    main_content.groupletCard(kw! {
        id: "order-card", title: "^.reference", collapsible: true,
        collapsed: "^.ui.closed", remote: "order_cards", remote_revision: "^.revision",
    });
    let mut summary = main_content.groupBox(kw! { lbl: "Dispatch briefing", class: "demo-summary" });
    summary
        .strong(kw! { id: "order-customer-summary" })
        .set_text("^.customer.name");
    summary
        .p(kw! { id: "order-email-summary" })
        .set_text("^.customer.email");
    summary.p(kw! {}).set_text("Invoice recipient");
    summary
        .strong(kw! { id: "order-billing-summary" })
        .set_text("^.billing.recipient");
    summary
        .p(kw! { id: "order-billing-city-summary" })
        .set_text("^.billing.city");
    summary.p(kw! {}).set_text("Delivery destination");
    summary
        .strong(kw! { id: "order-shipping-summary" })
        .set_text("^.shipping.address.recipient");
    summary
        .p(kw! { id: "order-street-summary" })
        .set_text("^.shipping.address.street");
    summary
        .p(kw! { id: "order-city-summary" })
        .set_text("^.shipping.address.city");
    summary
        .p(kw! { id: "order-window-summary" })
        .set_text("^.shipping.window");
    summary
        .p(kw! { id: "order-instructions-summary" })
        .set_text("^.shipping.instructions");
    page
}

fn order_cards(params: &Value) -> Result<Vec<El>, String> {
    let revision = params["revision"].as_i64().ok_or("Expected revision")?;

    let mut page = Vec::new();
    page.p(kw! { id: "order-revision", class: "demo-caption" })
        .set_text(format!("Order sections loaded · revision {}", revision));
    let mut customer = page.groupletCard(kw! {
        id: "customer-card", datapath: ".customer", title: "^.name", collapsible: true,
        collapsed: "^.ui.closed", checkbox: "^.ui.checked", checkboxLabel: "Reviewed",
        class: "order-section",
    });
    let mut fields = customer.formlet(kw! { col_min_width: "15rem" });
    for (name, label) in [
        ("name", "Customer name"),
        ("contact", "Contact person"),
        ("email", "Email"),
        ("phone", "Phone"),
    ] {
        fields.textbox(kw! {
            value: format!("^.{}", name), lbl: label, id: format!("order-customer-{}", name),
            live: true,
        });
    }
    page.groupletCard(kw! {
        id: "billing-card", datapath: ".billing", title: "^.title", chromeSide: "left",
        collapsible: true, collapsed: "^.ui.closed", checkbox: "^.ui.checked",
        checkboxLabel: "Reviewed", remote: "order_address_fields",
        remote_slot: "billing", class: "order-section",
    });
    page.groupletCard(kw! {
        id: "delivery-card", datapath: ".shipping", title: "^.title",
        chromeSide: "right", collapsible: true, collapsed: "^.ui.closed",
        checkbox: "^.ui.checked", checkboxLabel: "Reviewed",
        remote: "order_delivery_fields", class: "order-section",
    });
    Ok(page)
}

fn order_address_fields(params: &Value) -> Result<Vec<El>, String> {
    let slot = params["slot"].as_str().ok_or("Expected slot")?;

    let mut page = Vec::new();
    let mut fields = page.formlet(kw! { col_min_width: "15rem" });
    for (name, label) in [
        ("recipient", "Recipient"),
        ("street", "Street and number"),
        ("city", "City"),
        ("zip", "Postal code"),
        ("country", "Country"),
        ("reference", "Reference"),
    ] {
        fields.textbox(kw! {
            value: format!("^.{}", name), lbl: label, id: format!("order-{}-{}", slot, name),
            live: true,
        });
    }
    Ok(page)
}

fn order_delivery_fields(_params: &Value) -> Result<Vec<El>, String> {
    let mut page = Vec::new();
    page.textbox(kw! {
        value: "^.window", lbl: "Delivery window", id: "order-delivery-window",
        live: true,
    });
    page.textbox(kw! {
        value: "^.instructions", lbl: "Unloading instructions",
        id: "order-delivery-instructions", live: true,
    });
    page.groupletCard(kw! {
        id: "workshop-card", datapath: ".address", title: "^.title", collapsible: true,
        collapsed: "^.ui.closed", remote: "order_address_fields",
        remote_slot: "shipping", class: "order-section",
    });
    Ok(page)
}

pub const SOURCES: &[Source] = &[
    Source {
        name: "order_cards",
        build: order_cards,
    },
    Source {
        name: "order_address_fields",
        build: order_address_fields,
    },
    Source {
        name: "order_delivery_fields",
        build: order_delivery_fields,
    },
];
