use gramlot_rust_server::{kw, recipe::Pane};
use gramlot_rust_server::{recipe::El, Source};
use serde_json::Value;

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { class: "grouplet-demo", datapath: "order" });
    main_content.dataFormula(kw! {
        result_path: ".shipping.canClear", formula: "!invoiced", invoiced: "^.invoiced",
        _init: true,
    });
    main_content.dataFormula(kw! {
        result_path: ".lockMessage",
        formula: "invoiced ? 'Invoiced: Clear is locked on both cards.' : 'Draft order: Clear is available after confirmation.'",
        invoiced: "^.invoiced", _init: true,
    });
    let mut toolbar = main_content.div(kw! { class: "demo-toolbar" });
    toolbar.checkbox(kw! {
        value: "^.invoiced", lbl: "Order invoiced — lock Clear", lbl_position: "R",
        id: "actions-invoiced",
    });
    toolbar
        .button(kw! {
            id: "actions-reload", action: "this.SET('.revision', this.GET('.revision') + 1)",
        })
        .set_text("Reload shipping cards");
    main_content
        .p(kw! { id: "actions-lock", class: "demo-badge" })
        .set_text("^.lockMessage");
    let mut overview = main_content.section(kw! { class: "demo-panel demo-summary" });
    overview
        .h2(kw! {})
        .set_text("Order and invoice — retained by Clear");
    overview
        .strong(kw! { id: "actions-order-summary" })
        .set_text("^.reference");
    overview.p(kw! {}).set_text("^.customer.name");
    overview.p(kw! {}).set_text("^.billing.recipient");
    overview.p(kw! {}).set_text("^.billing.street");
    overview
        .p(kw! { id: "actions-billing-summary" })
        .set_text("^.billing.city");
    main_content.grouplet(kw! {
        remote: "shipping_card", remote_revision: "^.revision", id: "shipping-workbench",
    });
    let mut briefing = main_content.section(kw! { class: "demo-panel demo-summary" });
    briefing.h2(kw! {}).set_text("Live dispatch briefing");
    briefing
        .p(kw! { id: "actions-status" })
        .set_text("^.shipping.status");
    briefing
        .strong(kw! { id: "actions-recipient-summary" })
        .set_text("^.shipping.address.recipient");
    briefing
        .p(kw! { id: "actions-street-summary" })
        .set_text("^.shipping.address.street");
    briefing
        .p(kw! { id: "actions-city-summary" })
        .set_text("^.shipping.address.city");
    briefing
        .p(kw! { id: "actions-window-summary" })
        .set_text("^.shipping.window");
    briefing
        .p(kw! { id: "actions-instructions-summary" })
        .set_text("^.shipping.instructions");
    briefing
        .p(kw! {})
        .set_text("Tracking reference (not an editable card field)");
    briefing
        .strong(kw! { id: "actions-tracking-summary" })
        .set_text("^.shipping.tracking");
    page
}

fn shipping_card(params: &Value) -> Result<Vec<El>, String> {
    let revision = params["revision"].as_i64().ok_or("Expected revision")?;

    let mut page = Vec::new();
    page.p(kw! { id: "actions-revision", class: "demo-caption" })
        .set_text(format!("Shipping editor loaded · revision {}", revision));
    let mut card = page.groupletCard(kw! {
        id: "actions-delivery", datapath: ".shipping", title: "Delivery arrangements",
        collapsible: true, collapsed: "^.ui.closed", checkbox: "^.ui.checked",
        checkboxLabel: "Reviewed", delitem: "^.canClear",
    });
    let mut menu = card.menu(kw! {});
    menu.menuline(kw! {
        caption: "Morning delivery", id: "actions-morning",
        action: "this.SET('.window', 'Tuesday, 09:00–12:00'); this.SET('.instructions', 'Call 30 minutes before arrival. Use gate B.'); this.SET('.status', 'Morning delivery requested — confirm with the carrier.')",
    });
    menu.menuline(kw! {
        caption: "Prepare contact note", id: "actions-contact-note",
        action: "this.SET('.status', 'Contact ' + (this.GET('.contact') || 'the recipient') + ' on ' + (this.GET('.phone') || 'a phone number to be entered') + ' to confirm access.')",
    });
    let mut fields = card.formlet(kw! { col_min_width: "15rem" });
    for (name, label) in [
        ("contact", "Delivery contact"),
        ("phone", "Phone"),
        ("window", "Delivery window"),
        ("instructions", "Unloading instructions"),
    ] {
        fields.textbox(kw! {
            value: format!("^.{}", name), lbl: label, live: true,
            id: format!("actions-{}", name),
        });
    }
    fields.textbox(kw! {
        value: "^order.reference", lbl: "Order reference — outside this card's data",
        live: true, id: "actions-order-reference",
    });
    card.groupletCard(kw! {
        id: "actions-address", datapath: ".address", title: "Delivery address",
        chromeSide: "left", collapsible: true, collapsed: "^.ui.closed",
        delitem: "^order.shipping.canClear", remote: "shipping_address",
        class: "order-section",
    });
    Ok(page)
}

fn shipping_address(_params: &Value) -> Result<Vec<El>, String> {
    let mut page = Vec::new();
    let mut fields = page.formlet(kw! { col_min_width: "15rem" });
    for (name, label) in [
        ("recipient", "Recipient"),
        ("street", "Street and number"),
        ("city", "City"),
        ("zip", "Postal code"),
        ("country", "Country"),
        ("reference", "Access reference"),
    ] {
        fields.textbox(kw! {
            value: format!("^.{}", name), lbl: label, live: true,
            id: format!("actions-address-{}", name),
        });
    }
    Ok(page)
}

pub const SOURCES: &[Source] = &[
    Source {
        name: "shipping_card",
        build: shipping_card,
    },
    Source {
        name: "shipping_address",
        build: shipping_address,
    },
];
