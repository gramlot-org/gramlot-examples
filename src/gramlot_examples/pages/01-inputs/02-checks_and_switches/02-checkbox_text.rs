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
    let mut pane =
        page.div(kw! { max_width: "34rem", display: "grid", gap: "1rem", padding: "1rem" });
    pane.checkbox(kw! { value: "^locked", default: false, label: "Read only", id: "locked" });
    let mut inline = pane.groupBox(kw! { lbl: "Inline" });
    inline.comboBox(kw! {
        value: "^columns", values: "1,2,3", default: "2", lbl: "Columns", id: "columns",
        box_c_width: "6rem",
    });
    inline.checkBoxText(kw! {
        value: "^cities", values: "MI:Milano,TO:Torino,CO:Como,PV:Pavia",
        cols: "==Number(columns)", columns: "^columns", readonly: "^locked",
        id: "channels",
    });
    let mut popup = pane.groupBox(kw! { lbl: "Popup" });
    popup.checkBoxText(kw! {
        value: "^cities", values: "MI:Milano,TO:Torino,CO:Como,PV:Pavia", popup: true,
        readonly: "^locked", id: "channels-copy",
    });
    popup.code(kw! { id: "city-codes" }).set_text("^cities");
    let mut hierarchy = pane.groupBox(kw! { lbl: "Hierarchy" });
    hierarchy.checkBoxText(kw! {
        value: "^selected", values: "^documents", hierarchical: true,
        readonly: "^locked", id: "hierarchy-inline",
    });
    hierarchy
        .code(kw! { id: "selected-paths" })
        .set_text("^selected");
    page.dataRemote(
        kw! { destination_path: "documents", method: "document_choices", cacheTime: -1 },
    );
    page
}

fn document_choices(
    _state: &gramlot_rust_server::PageState,
    _params: &Value,
) -> Result<DataValue, String> {
    Ok(Bag::from([BagNode::new(
        "manual",
        Bag::from([
            BagNode::new("guide", Value::Null),
            BagNode::new("reference", Value::Null),
            BagNode::new("fixed", Value::Null).attr("checked", "disabled:on"),
        ]),
    )])
    .into())
}

pub const ENDPOINTS: &[Endpoint] = &[Endpoint::new("document_choices", document_choices)];
