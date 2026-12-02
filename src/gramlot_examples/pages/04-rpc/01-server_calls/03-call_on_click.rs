use gramlot_rust_server::{bag::DataValue, Endpoint};
use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use serde_json::{json, Value};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_div = page.div(kw! { class: "example-page stack", datapath: "stock" });
    let mut section = page_div.section(kw! { class: "card stack" });
    section
        .h2(kw! {})
        .set_text("A dataRpc nested in the button");
    let mut button = section.button(kw! { id: "reserve" });
    button.set_text("Reserve the item");
    button.dataRpc(kw! {
        method: "reserve", result_path: ".reserved", item: "=.item",
        _onError: "this.SET('.error', error.code + ': ' + error.message)",
    });
    let mut button_2 = section.button(kw! { id: "cancel" });
    button_2.set_text("Cancel the order (auth)");
    button_2.dataRpc(kw! {
        method: "cancel", result_path: ".reserved", item: "=.item",
        _onError: "this.SET('.error', error.code + ': ' + error.message)",
    });
    let mut dl = section.formlet(kw! { columns: 2, col_min_width: "12rem" });
    dl.div(kw! { lbl: "Item", id: "item" }).set_text("^.item");
    dl.div(kw! { lbl: "Reserved", id: "reserved" }).set_text("^.reserved");
    dl.div(kw! { lbl: "Error", id: "error" }).set_text("^.error");
    let mut section_node = page_div.section(kw! { class: "card stack" });
    section_node
        .h2(kw! {})
        .set_text("Authorization and visibility");
    section_node
        .p(kw! { auth: "admin", id: "protected-source" })
        .set_text("Source-auth marker");
    section_node
        .p(kw! {
            // Keep its Source address when anonymous delivery omits the first paragraph.
            node_label: "p_1",
            hidden: true, id: "hidden-source",
        })
        .set_text("Hidden marker is still delivered");
    page
}

fn reserve(_state: &gramlot_rust_server::PageState, params: &Value) -> Result<DataValue, String> {
    let item = params["item"].as_str().ok_or("Expected item")?;
    Err(format!("{item} is out of stock"))
}
fn cancel(_state: &gramlot_rust_server::PageState, _params: &Value) -> Result<DataValue, String> {
    Ok(json!(false).into())
}
pub const ENDPOINTS: &[Endpoint] = &[
    Endpoint::new("reserve", reserve).error_name("OutOfStock"),
    Endpoint::new("cancel", cancel).auth("admin"),
];
