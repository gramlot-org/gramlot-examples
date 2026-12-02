use gramlot_rust_server::{bag::DataValue, Endpoint};
use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use serde_json::{json, Value};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack", datapath: "invoice" });
    let mut result = pane.section(kw! { class: "card stack" });
    result
        .h2(kw! {})
        .set_text("Total with VAT, computed by the server");
    let mut facts = result.formlet(kw! { columns: 2, col_min_width: "12rem" });
    for (label, key) in [
        ("Price", "price"),
        ("VAT rate (%)", "rate"),
        ("Total with VAT", "gross"),
    ] {
        facts.div(kw! { lbl: label, id: key }).set_text(format!("^.{}", key));
    }
    pane.dataRpc(kw! {
        method: "with_vat", result_path: ".gross", price: "=.price", rate: "=.rate",
        _init: true,
    });
    page
}

fn with_vat(_state: &gramlot_rust_server::PageState, params: &Value) -> Result<DataValue, String> {
    let price = params["price"].as_f64().ok_or("Expected price")?;
    let rate = params["rate"].as_f64().ok_or("Expected rate")?;
    Ok(json!((price * (100.0 + rate) + 0.5).floor() / 100.0).into())
}

pub const ENDPOINTS: &[Endpoint] = &[Endpoint::new("with_vat", with_vat)];
