use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
    Source,
};
use serde_json::Value;

const RECORDS: [(&str, &str, u32); 3] = [
    ("lamp", "Lamp", 3),
    ("desk", "Desk", 0),
    ("chair", "Chair", 12),
];

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut catalog = page.div(kw! { class: "example-page stack", datapath: "catalog" });
    let mut form = catalog.form(kw! { class: "card stack" });
    form.html_label(kw! { r#for: "record" }).set_text("Record");
    let mut select = form.select(kw! { id: "record", value: "^.record_id" });
    for (id, name, _) in RECORDS {
        select.option(kw! { value: id }).set_text(name);
    }

    catalog
        .section(kw! {
            class: "card stack", id: "details", remote: "details", remote_record_id: "^.record_id",
        })
        .set_text("Waiting for the server");
    page
}

fn details(params: &Value) -> Result<Vec<El>, String> {
    let id = params["record_id"]
        .as_str()
        .ok_or("Expected a record_id string")?;
    let &(_, name, stock) = RECORDS
        .iter()
        .find(|&&(key, _, _)| key == id)
        .ok_or_else(|| format!("Unknown record: {id}"))?;

    let mut fragment = Vec::new();
    fragment.h2(kw! { id: "name" }).set_text(name);
    fragment
        .p(kw! { id: "stock" })
        .set_text(&format!("{stock} in stock"));
    Ok(fragment)
}

pub const SOURCES: &[Source] = &[Source {
    name: "details",
    build: details,
}];
