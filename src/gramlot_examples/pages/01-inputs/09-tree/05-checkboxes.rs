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
    let mut main_content = page.main(kw! { class: "example-page stack", datapath: "checks" });
    main_content.dataRemote(kw! {
        destination_path: ".nodes.documents.catalog", method: "catalog_children",
        cacheTime: -1,
    });
    main_content.tree(kw! {
        storepath: ".nodes", checkedPaths: "^.checked", checkChildren: true,
        labelAttribute: "caption", hideValues: true, id: "checkbox-tree",
    });
    main_content
        .button(kw! { action: "this.SET('.checked', '')" })
        .set_text("Clear checks");
    main_content
        .div(kw! { class: "muted" })
        .set_text("Checked paths");
    main_content
        .code(kw! { id: "checked-paths" })
        .set_text("^.checked");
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
