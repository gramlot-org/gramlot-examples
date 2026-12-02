use gramlot_rust_server::{bag::DataValue, Endpoint};
use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use serde_json::{json, Value};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main = page.main(kw! { padding: "20px" });
    let mut div = page_main.div(kw! { display: "flex", flex_wrap: "wrap", gap: "16px" });
    div.numberTextBox(kw! { value: "^document.id", lbl: "Document ID", width: "8rem" });
    for (value, lbl) in [
        ("^document.locked", "Disable exports"),
        ("^document.hidden", "Hide current document"),
        ("^document.fail", "Resolver error"),
    ] {
        div.checkbox(kw! { value: value, lbl: lbl });
    }
    let mut frame_pane = page_main.framePane(kw! { height: "390px" });
    let mut top = frame_pane.contentPane(
        kw! { region: "top", node_label: "top", display: "flex", flex_direction: "column" },
    );
    let mut menu = top.menu(kw! { presentation: "bar" });
    let mut menuline = menu.menuline(kw! { caption: "Document" });
    let mut menu_2 = menuline.menu(kw! {});
    let mut menuline_2 = menu_2.menuline(kw! { caption: "Export" });
    menuline_2.menu(kw! {
        resolver: "export_menu", resolver_document_id: "^document.id",
        resolver_fail: "^document.fail", cacheTime: 30.0,
    });
    let mut menu_3 = top.menu(kw! { presentation: "bar", id: "resolver-toolbar" });
    let mut menuline_3 = menu_3.menuline(kw! { caption: "Export" });
    menuline_3.menu(kw! {
        resolver: "export_menu", resolver_document_id: "^document.id",
        resolver_fail: "^document.fail", cacheTime: 30.0,
    });
    let mut content_pane = frame_pane.contentPane(kw! { region: "center", node_label: "center" });
    let mut content_pane_2 = content_pane.contentPane(kw! {
        frameTarget: true, node_label: "document_editor", padding: "16px",
        selfsubscribe_export: "exportDocument",
        selfsubscribe_toggleDetails: "toggleDetails",
    });
    content_pane_2
        .h2(kw! {})
        .set_text("Resolver result and live state");
    content_pane_2
        .p(kw! { role: "status", id: "resolver-result" })
        .set_text("^document.result");
    content_pane_2
        .p(kw! { hidden: "^document.details:=!{}" })
        .set_text("Details enabled");
    page
}

fn export_menu(
    _state: &gramlot_rust_server::PageState,
    params: &Value,
) -> Result<DataValue, String> {
    use gramlot_rust_server::bag::{Bag, BagNode};
    let id = params["document_id"]
        .as_i64()
        .ok_or("Expected document_id")?;
    if params["fail"] == true {
        return Err("Intentional lesson error: turn off Resolver error and reopen Export".into());
    }
    if id == 0 {
        return Ok(Bag::default().into());
    }
    let formats: Bag = ["PDF", "CSV"]
        .into_iter()
        .map(|format| {
            BagNode::new(format.to_lowercase(), Value::Null)
                .attr("kind", "command")
                .attr("command", "documenti:export")
                .attr("caption", format)
                .attr("parameters", json!({"id":id,"format":format}))
                .attr("disabled", "^document.locked")
        })
        .collect();
    Ok(Bag::from([
        BagNode::new("current", Value::Null)
            .attr("kind", "command")
            .attr("command", "documenti:export")
            .attr("caption", format!("Current document {id}"))
            .attr("parameters", json!({"id":id,"format":"PDF"}))
            .attr("disabled", "^document.locked")
            .attr("hidden", "^document.hidden"),
        BagNode::new("details", Value::Null)
            .attr("kind", "command")
            .attr("command", "documenti:toggleDetails")
            .attr("checked", "^document.details"),
        BagNode::new("separator", Value::Null).attr("kind", "separator"),
        BagNode::new("formats", formats)
            .attr("kind", "submenu")
            .attr("caption", "Other formats"),
        BagNode::new("recent", Value::Null)
            .attr("kind", "submenu")
            .attr("caption", "Recent documents")
            .attr("resolver", "recent_menu")
            .attr("resolver_document_id", id)
            .attr("cacheTime", 30),
    ])
    .into())
}

fn recent_menu(
    _state: &gramlot_rust_server::PageState,
    params: &Value,
) -> Result<DataValue, String> {
    let id = params["document_id"]
        .as_i64()
        .ok_or("Expected document_id")?;
    use gramlot_rust_server::bag::{Bag, BagNode};
    let previous = id.checked_sub(1).ok_or("Invalid previous document")?;
    Ok(Bag::from([BagNode::new("previous", Value::Null)
        .attr("kind", "command")
        .attr("command", "documenti:export")
        .attr("caption", format!("Previous document {previous}"))
        .attr("parameters", json!({"id":previous,"format":"PDF"}))])
    .into())
}
pub const ENDPOINTS: &[Endpoint] = &[
    Endpoint::new("export_menu", export_menu),
    Endpoint::new("recent_menu", recent_menu),
];
