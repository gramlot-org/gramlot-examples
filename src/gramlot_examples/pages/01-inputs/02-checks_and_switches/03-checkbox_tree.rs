use gramlot_rust_server::{
    bag::DataValue,
    bag::{Bag, BagNode},
    Endpoint,
};
use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use serde_json::Value;

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    page.dataRemote(kw! {
        destination_path: "options.documents.catalog", method: "catalog_children",
        cacheTime: -1,
    });
    page.checkBoxText(kw! {
        values: "^options", value: "^selected", hierarchical: true, popup: true,
        lbl: "Documents", id: "hierarchy",
    });
    page.button(kw! { action: "this.SET('selected', null)", id: "clear" })
        .set_text("Clear");
    page.code(kw! { id: "selected-paths" })
        .set_text("^selected");
    page
}

fn catalog_children(
    _state: &gramlot_rust_server::PageState,
    _params: &Value,
) -> Result<DataValue, String> {
    Ok(Bag::from([
        BagNode::new("guide", Value::Null),
        BagNode::new("reference", Value::Null),
    ])
    .into())
}

pub const ENDPOINTS: &[Endpoint] = &[Endpoint::new("catalog_children", catalog_children)];
