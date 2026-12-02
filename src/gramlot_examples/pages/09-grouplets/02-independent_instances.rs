use gramlot_rust_server::{kw, recipe::Pane};
use gramlot_rust_server::{recipe::El, Source};
use serde_json::Value;

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { class: "grouplet-demo", datapath: "order" });
    let mut columns = main_content.div(kw! { class: "demo-addresses" });
    for (slot, title) in [
        ("billing", "Billing address"),
        ("shipping", "Delivery address"),
    ] {
        columns.grouplet(kw! {
            id: format!("{}-editor", slot), datapath: format!(".{}", slot),
            remote: "address_fields", remote_slot: slot, remote_title: title,
            class: "demo-panel",
        });
    }
    let mut summary = main_content.section(kw! { class: "demo-panel" });
    summary.h2(kw! {}).set_text("Order routing preview");
    let mut rows = summary.div(kw! { class: "demo-addresses" });
    for (slot, title) in [
        ("billing", "Send the invoice to"),
        ("shipping", "Deliver the goods to"),
    ] {
        let mut div = rows.div(kw! { datapath: format!(".{}", slot), class: "demo-summary" });
        div.h3(kw! {}).set_text(title);
        div.strong(kw! { id: format!("{}-recipient-summary", slot) })
            .set_text("^.recipient");
        div.p(kw! { id: format!("{}-street-summary", slot) })
            .set_text("^.street");
        div.p(kw! { id: format!("{}-city-summary", slot) })
            .set_text("^.city");
        div.p(kw! {}).set_text("^.country");
    }
    page
}

fn address_fields(params: &Value) -> Result<Vec<El>, String> {
    let slot = params["slot"].as_str().ok_or("Expected slot")?;
    let title = params["title"].as_str().ok_or("Expected title")?;

    let mut page = Vec::new();
    page.h2(kw! {}).set_text(title);
    page.textbox(kw! {
        value: "^.recipient", lbl: "Recipient / company",
        id: format!("{}-recipient", slot), live: true,
    });
    page.textbox(kw! {
        value: "^.street", lbl: "Street and number", id: format!("{}-street", slot),
        live: true,
    });
    let mut fields = page.formlet(kw! { columns: 2 });
    for (name, label) in [
        ("city", "City"),
        ("zip", "Postal code"),
        ("region", "Region"),
        ("country", "Country"),
    ] {
        fields.textbox(kw! {
            value: format!("^.{}", name), lbl: label, id: format!("{}-{}", slot, name),
            live: true,
        });
    }
    page.textbox(kw! {
        value: "^.instructions", lbl: "Delivery / invoice instructions",
        id: format!("{}-instructions", slot), live: true,
    });
    Ok(page)
}

pub const SOURCES: &[Source] = &[Source {
    name: "address_fields",
    build: address_fields,
}];
