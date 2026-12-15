use gramlot_rust_server::{kw, recipe::Pane};
use gramlot_rust_server::{recipe::El, Source};
use serde_json::Value;

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut content = page.main(kw! { class: "grouplet-demo", datapath: "order" });
    content.dataFormula(kw! {
        result_path: ".shipping.guide",
        formula: "enabled ? '### Delivery for ' + customer + '\\n\\n**Current destination:** ' + (city || 'enter a city') + ', ' + (country || 'enter a country') + '.\\n\\n**Contact to confirm access:** ' + (contact || 'enter a contact') + '.\\n\\n### Before booking the carrier\\n\\n1. Agree a delivery window with the receiving team.\\n2. Check that the selected entrance is open during that window.\\n3. Describe unloading restrictions and who the driver should call.\\n\\nThe address card has a separate guide for the destination fields. These instructions follow the current draft, even while the card is folded.' : ''",
        enabled: "^.showGuide", customer: "^.customer.name",
        city: "^.shipping.address.city", country: "^.shipping.address.country",
        contact: "^.customer.contact", _init: true,
    });
    let mut bar = content.menu(kw! { presentation: "bar", aria_label: "Handover controls" });
    bar.menuline(kw! { caption: "Reload guided cards", id: "guide-reload", action: "this.SET('.revision', this.GET('.revision') + 1)" });
    bar.menuline(kw! { group: true }).checkbox(kw! {
        value: "^.showGuide", lbl: "Show delivery guide", lbl_position: "R",
        id: "guide-visible",
    });
    content.grouplet(kw! { remote: "guided_cards", remote_revision: "^.revision" });
    let mut summary = content.groupBox(kw! { lbl: "Handover summary", class: "demo-summary" });
    summary
        .strong(kw! { id: "guide-customer-summary" })
        .set_text("^.customer.name");
    summary
        .p(kw! { id: "guide-contact-summary" })
        .set_text("^.customer.contact");
    summary.p(kw! {}).set_text("^.customer.email");
    summary.p(kw! {}).set_text("^.shipping.address.recipient");
    summary.p(kw! {}).set_text("^.shipping.address.street");
    summary
        .p(kw! { id: "guide-city-summary" })
        .set_text("^.shipping.address.city");
    summary.p(kw! {}).set_text("^.shipping.window");
    summary.p(kw! {}).set_text("^.shipping.instructions");
    page
}

fn guided_cards(params: &Value) -> Result<Vec<El>, String> {
    let revision = params["revision"].as_i64().ok_or("Expected revision")?;

    let mut page = Vec::new();
    page.p(kw! { id: "guide-revision", class: "demo-caption" })
        .set_text(format!("Guided cards loaded · revision {}", revision));
    let mut customer = page.groupletCard(kw! {
        id: "guide-customer", datapath: ".customer", title: "^.name", doc: "^.guide",
        collapsible: true, collapsed: "^.ui.closed", checkbox: "^.ui.checked",
        checkboxLabel: "Reviewed",
    });
    let mut fields = customer.formlet(kw! { col_min_width: "22rem" });
    for (name, label) in [
        ("name", "Customer name"),
        ("contact", "Contact person"),
        ("email", "Email"),
        ("phone", "Phone"),
    ] {
        fields.textbox(kw! {
            value: format!("^.{}", name), lbl: label, live: true,
            id: format!("guide-customer-{}", name),
        });
    }
    page.groupletCard(kw! {
        id: "guide-delivery", datapath: ".shipping", title: "Delivery plan",
        doc: "^.guide", collapsible: true, collapsed: "^.ui.closed",
        checkbox: "^.ui.checked", checkboxLabel: "Reviewed", remote: "guided_delivery",
        class: "order-section",
    });
    Ok(page)
}

fn guided_delivery(_params: &Value) -> Result<Vec<El>, String> {
    let mut page = Vec::new();
    let mut fields = page.formlet(kw! { col_min_width: "22rem" });
    fields
        .textbox(kw! { value: "^.window", lbl: "Delivery window", live: true, id: "guide-window" });
    fields.textbox(kw! {
        value: "^.instructions", lbl: "Unloading instructions", live: true,
        id: "guide-instructions",
    });
    page.groupletCard(kw! {
        id: "guide-address", datapath: ".address", title: "Workshop address",
        doc: "^.guide", chromeSide: "left", collapsible: true, collapsed: "^.ui.closed",
        remote: "guided_address", class: "order-section",
    });
    Ok(page)
}

fn guided_address(_params: &Value) -> Result<Vec<El>, String> {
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
            id: format!("guide-address-{}", name),
        });
    }
    Ok(page)
}

pub const SOURCES: &[Source] = &[
    Source {
        name: "guided_cards",
        build: guided_cards,
    },
    Source {
        name: "guided_delivery",
        build: guided_delivery,
    },
    Source {
        name: "guided_address",
        build: guided_address,
    },
];
