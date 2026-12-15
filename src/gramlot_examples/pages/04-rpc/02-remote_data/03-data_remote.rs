use gramlot_rust_server::{bag::DataValue, Endpoint};
use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use serde_json::{json, Value};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack", datapath: "kitchen" });
    pane.filteringSelect(kw! { lbl: "Table", value: "^.table", id: "table",
        values: "dishes:Dishes,drinks:Drinks" });
    let mut result = pane.groupBox(kw! { lbl: "Menu, loaded by the server when it is read" });
    result.p(kw! { id: "menu" }).set_text("^.menu");
    let mut button = result.button(kw! { id: "read-menu" });
    button.set_text("Read current value");
    button.dataController(kw! { func: "readMenu" });
    result.p(kw! { lbl: "Snapshot returned by the explicit read", id: "read-value" }).set_text("^.read_value");
    pane.dataRemote(kw! {
        destination_path: ".menu", method: "load_menu", cacheTime: 5, table: "^.table",
    });
    page
}

fn load_menu(_state: &gramlot_rust_server::PageState, params: &Value) -> Result<DataValue, String> {
    let menu = match params["table"].as_str() {
        Some("dishes") => "Soup, Risotto, Fish",
        Some("drinks") => "Water, Lemonade, Coffee",
        _ => return Err("Unknown table".into()),
    };
    Ok(json!(menu).into())
}

pub const ENDPOINTS: &[Endpoint] = &[Endpoint::new("load_menu", load_menu)];
