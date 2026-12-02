use gramlot_rust_server::{kw, recipe::Pane};
use gramlot_rust_server::{recipe::El, Source};
use serde_json::Value;

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut div = page.div(kw! { class: "example-page stack" });
    div.html_label(kw! { r#for: "product" }).set_text("Product");
    let mut choice = div.select(kw! { id: "product", value: "^current", default: "products.lamp" });
    for (key, name) in [("lamp", "Lamp"), ("spot", "Spotlight"), ("chair", "Chair")] {
        choice
            .option(kw! { value: format!("products.{key}") })
            .set_text(name);
    }
    let mut card = div.article(kw! { datapath: "^current", class: "card stack" });
    card.h2(kw! { id: "name" }).set_text("^.name");
    card.div(kw! {
        id: "rules", remote: "rules", remote_category: "^.category", _cachedRemote: true,
        _onRemote: "this.SET('mounts', (this.GET('mounts') ?? 0) + 1); this.SET('status', 'Mounted the ' + category + ' rules')",
    }).set_text("Waiting for the server");
    let mut facts = div.formlet(kw! { columns: 2, col_min_width: "12rem" });
    for (label, key) in [("Mounted fragments", "mounts"), ("Status", "status")] {
        facts.div(kw! { lbl: label, id: key }).set_text(format!("^{key}"));
    }
    page
}

fn rules(params: &Value) -> Result<Vec<El>, String> {
    let text = match params["category"].as_str() {
        Some("lighting") => "Ships in two days, bulbs not included.",
        Some("seating") => "Ships in a week, assembly required.",
        _ => return Err("Unknown product category".into()),
    };
    let mut page = Vec::new();
    page.p(kw! { id: "rule" }).set_text(text);
    Ok(page)
}

pub const SOURCES: &[Source] = &[Source {
    name: "rules",
    build: rules,
}];
