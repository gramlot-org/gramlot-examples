use gramlot_rust_server::{bag::DataValue, Endpoint};
use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use serde_json::{json, Value};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack", datapath: "quote" });
    let mut form = pane.form(kw! { class: "card stack" });
    form.html_label(kw! { r#for: "quantity" })
        .set_text("Quantity");
    form.input(kw! { r#type: "number", min: 0, value: "^.quantity", live: true, id: "quantity" });
    let mut result = pane.section(kw! { class: "card stack" });
    result.h2(kw! {}).set_text("Quote");
    let mut facts = result.formlet(kw! { columns: 2, col_min_width: "12rem" });
    for (label, key) in [("Total", "total"), ("Status", "status")] {
        facts.div(kw! { lbl: label, id: key }).set_text(format!("^.{}", key));
    }
    pane.dataRpc(kw! {
        method: "quote", result_path: ".total", quantity: "^.quantity", _delay: 500,
        _init: true,
        _onCalling: "this.SET('.status', 'Asking the server for ' + quantity)",
        _onResult: "this.SET('.status', 'Answered ' + result + ' for ' + quantity)",
    });
    page
}

fn quote(_state: &gramlot_rust_server::PageState, params: &Value) -> Result<DataValue, String> {
    let quantity = match &params["quantity"] {
        Value::Null => 0.0,
        n => n.as_f64().ok_or("Expected a numeric quantity")?,
    };
    Ok(json!(quantity * if quantity >= 10.0 { 8.0 } else { 10.0 }).into())
}

pub const ENDPOINTS: &[Endpoint] = &[Endpoint::new("quote", quote)];
