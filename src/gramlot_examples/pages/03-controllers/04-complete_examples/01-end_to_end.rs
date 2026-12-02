use gramlot_rust_server::{bag::DataValue, Endpoint};
use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use serde_json::{json, Value};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_div = page.div(kw! { class: "example-page stack", datapath: "story" });
    page_div
        .h1(kw! { id: "caption" })
        .set_text("^.settings.caption");
    page_div.h2(kw! {}).set_text("1. Calculate locally");
    let mut div = page_div.formlet(kw! { col_min_width: "22rem" });
    let mut form = div.formlet(kw! { class: "card", nodeId: "form" });
    form.textbox(kw! { lbl: "Caption", id: "caption-field", live: "^.live", default: "A first caption", value: "^.settings.caption" });
    form.checkbox(kw! { label: "Live editing", default: false, id: "live", value: "^.live" });
    form.numberTextBox(kw! { lbl: "Quantity", min: 0, dtype: "L", id: "quantity", default: 2, value: "^.quantity" });
    form.radioButton(kw! { label: "Small", group: "size", id: "small", value: "^.size.small" });
    form.radioButton(kw! { label: "Large", group: "size", id: "large", value: "^.size.large" });
    form.checkbox(kw! { label: "Gift wrap", id: "gift", value: "^.gift" });
    let mut local_result = div.section(kw! { class: "card stack" });
    local_result
        .p(kw! { id: "total", mask: "Local total: {}" })
        .set_text("^.total");
    let mut svg = local_result.svg(kw! {
        viewBox: "0 0 200 200", role: "img", aria_label: "Total as a circle",
        class: "example-art order-preview",
    });
    svg.circle(kw! { cx: 100, cy: 100, r: "^.radius", fill: "^.color", id: "circle" });
    let mut button = local_result.button(kw! { id: "press" });
    button.set_text("Press, also with Shift");
    button.dataController(kw! { func: "press" });
    local_result.p(kw! { id: "presses" }).set_text("^.presses");
    local_result
        .p(kw! { id: "modifiers", class: "muted" })
        .set_text("^.modifiers");
    div.dataFormula(kw! {
        result_path: ".total", formula: "quantity * (large ? 3 : 1) + (gift ? 5 : 0)",
        quantity: "^.quantity", large: "^.size.large", gift: "^.gift", _init: true,
    });
    div.dataFormula(kw! {
        result_path: ".radius", formula: "Math.min(20 + total * 4, 90)",
        total: "^.total", _init: true,
    });
    div.dataController(kw! { func: "paint", total: "^.total", _init: true });
    let mut freeze_exercise = page_div.section(kw! { class: "card stack", nodeId: "later" });
    freeze_exercise
        .h2(kw! {})
        .set_text("2. Pause presentation updates");
    let mut ul = freeze_exercise.ul(kw! { nodeId: "notes", id: "notes" });
    ul.li(kw! {}).set_text("This branch can be frozen");
    ul.li(kw! {})
        .set_text("This note can be removed under freeze");
    let mut div_node_3 = freeze_exercise.menu(kw! { presentation: "bar" });
    div_node_3.menuline(kw! { caption: "Freeze", id: "freeze", action: "freeze" });
    div_node_3.menuline(kw! { caption: "Remove a note", id: "removeNote", action: "removeNote" });
    div_node_3.menuline(kw! { caption: "Thaw", id: "thaw", action: "thaw" });
    let mut server_quote = page_div.section(kw! { class: "card stack" });
    server_quote
        .h2(kw! {})
        .set_text("3. Request a server quote");
    let mut button_5 = server_quote.button(kw! { r#type: "button", id: "request-quote" });
    button_5.set_text("Request quote");
    button_5.dataRpc(kw! {
        method: "quote", result_path: ".quote", quantity: "=.quantity",
        large: "=.size.large", gift: "=.gift",
        _onResult: "this.SET('.quote_error', null)",
        _onError: "this.SET('.quote_error', error.code + ': ' + error.message)",
    });
    let mut dl = server_quote.formlet(kw! { columns: 2, col_min_width: "12rem" });
    dl.div(kw! { lbl: "Server quote", id: "quote" }).set_text("^.quote");
    dl.div(kw! { lbl: "Request error", id: "quote-error" }).set_text("^.quote_error");
    page
}

fn quote(_state: &gramlot_rust_server::PageState, params: &Value) -> Result<DataValue, String> {
    let quantity = params["quantity"]
        .as_f64()
        .ok_or("Choose at least one item")?;
    if quantity < 1.0 {
        return Err("Choose at least one item".into());
    }
    let unit = if params["large"] == true { 3.0 } else { 1.0 };
    let gift = if params["gift"] == true { 5.0 } else { 0.0 };
    Ok(json!(quantity * unit + gift).into())
}
pub const ENDPOINTS: &[Endpoint] = &[Endpoint::new("quote", quote).error_name("EmptyOrder")];
