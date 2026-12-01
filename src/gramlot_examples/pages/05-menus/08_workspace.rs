use gramlot_rust_server::{bag::DataValue, Endpoint};
use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use serde_json::{json, Value};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut content = page.main(kw! { padding: "20px", height: "620px" });
    let mut document = content.framePane(kw! { node_label: "document", height: "480px" });
    let mut top = document.contentPane(
        kw! { region: "top", node_label: "top", display: "flex", flex_direction: "column" },
    );
    let mut content_pane = top.contentPane(kw! {
        node_label: "controls", padding: "8px", display: "flex", gap: "12px",
        flex_wrap: "wrap",
    });
    content_pane.numberTextBox(kw! { value: "^document.id", lbl: "Document ID", width: "9rem" });
    content_pane
        .checkbox(kw! { value: "^document.locked", lbl: "Disable Save", margin_right: "16px" });
    content_pane
        .checkbox(kw! { value: "^document.hide_export", lbl: "Hide Export", margin_right: "16px" });
    content_pane.checkbox(kw! { value: "^document.fail", lbl: "Resolver error" });
    let mut menu = top.menu(kw! { presentation: "bar" });
    let mut menuline = menu.menuline(kw! { caption: "Document", id: "menu-actions" });
    let mut menu_node = menuline.menu(kw! {});
    menu_node
        .menuline(kw! {
            disabled: "^document.locked",
            parameters: json!({"id":"^document.id"}),
        })
        .set_text("documenti:save");
    menu_node.menuline(kw! {}).set_text("documenti:undo");
    menu_node.menuline(kw! {}).set_text("-");
    menu_node
        .menuline(kw! { checked: "^document.details" })
        .set_text("documenti:toggleDetails");
    let mut menuline_2 = menu_node
        .menuline(kw! { caption: "Export", node_label: "export", hidden: "^document.hide_export" });
    menuline_2.menu(kw! {
        resolver: "export_menu", resolver_document_id: "^document.id",
        resolver_fail: "^document.fail", cacheTime: 30.0,
    });
    let mut toolbar = top.menu(kw! {
        presentation: "bar", orientation: "horizontal", node_label: "toolbar",
        id: "menu-toolbar",
    });
    toolbar
        .menuline(kw! {
            disabled: "^document.locked",
            parameters: json!({"id":"^document.id"}),
        })
        .set_text("documenti:save");
    toolbar.menuline(kw! {}).set_text("documenti:undo");
    toolbar.menuline(kw! {}).set_text("-");
    toolbar
        .menuline(kw! { checked: "^document.details" })
        .set_text("documenti:toggleDetails");
    let mut menuline_3 = toolbar
        .menuline(kw! { caption: "Export", node_label: "export", hidden: "^document.hide_export" });
    menuline_3.menu(kw! {
        resolver: "export_menu", resolver_document_id: "^document.id",
        resolver_fail: "^document.fail", cacheTime: 30.0,
    });
    toolbar.spacer(kw! { size: 12.0 });
    let mut content_pane_2 = toolbar.contentPane(kw! { node_label: "search" });
    content_pane_2.input(kw! {
        value: "^document.query", placeholder: "A normal embedded input", lbl: "Search",
    });
    toolbar.spacer(kw! { flex: 1.0 });
    let mut content_pane_3 = toolbar.contentPane(kw! { node_label: "extra" });
    let mut menu_node_2 = content_pane_3.menu(kw! { presentation: "bar", orientation: "vertical" });
    menu_node_2
        .menuline(kw! {
            caption: "Save after confirmation", ask: "Save this document?",
            parameters: json!({"id":"^document.id"}),
        })
        .set_text("documenti:save");
    menu_node_2
        .menuline(kw! {
            caption: "Save after 1 second", _delay: 1000,
            parameters: json!({"id":"^document.id"}),
        })
        .set_text("documenti:save");
    let mut content_pane_4 = document.contentPane(kw! { region: "center", node_label: "center" });
    let mut content_pane_5 = content_pane_4.contentPane(kw! {
        frameTarget: true, node_label: "editor", padding: "16px",
        selfsubscribe_save: "save", selfsubscribe_undo: "undo",
        selfsubscribe_toggleDetails: "toggleDetails",
        selfsubscribe_export: "exportDocument",
    });
    content_pane_5.h2(kw! {}).set_text("Document content");
    content_pane_5.textbox(kw! { value: "^document.title", lbl: "Title", width: "26rem" });
    content_pane_5
        .p(kw! { hidden: "^document.details:=!{}", id: "menu-details" })
        .set_text("Details are visible");
    content_pane_5
        .p(kw! { id: "menu-result", role: "status" })
        .set_text("^document.result");
    let mut content_pane_6 = document.contentPane(kw! {
        region: "bottom", node_label: "bottom", display: "flex",
        flex_direction: "column",
    });
    let mut menu_node_3 = content_pane_6.menu(kw! { presentation: "bar" });
    menu_node_3.menuline(kw! {}).set_text("documenti:undo");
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
        return Err("Trial resolver failure: turn off Resolver error, then retry".into());
    }
    let rows: Bag = ["PDF", "CSV"]
        .into_iter()
        .map(|format| {
            BagNode::new(format.to_lowercase(), Value::Null)
                .attr("kind", "command")
                .attr("command", "documenti:export")
                .attr("caption", format!("{format} — document {id}"))
                .attr("parameters", json!({"id":id,"format":format}))
                .attr("disabled", "^document.locked")
        })
        .collect();
    Ok(rows.into())
}
pub const ENDPOINTS: &[Endpoint] = &[Endpoint::new("export_menu", export_menu)];
