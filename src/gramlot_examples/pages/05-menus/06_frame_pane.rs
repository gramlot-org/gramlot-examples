use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use serde_json::json;

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut content = page.main(kw! { padding: "16px" });
    let mut outer_frame = content.framePane(kw! { height: "520px", node_label: "outer_frame" });
    let mut region_tools = outer_frame.contentPane(kw! {
        region: "top", node_label: "top", display: "flex", flex_direction: "column",
        height: "84px", background: "var(--gramlot-field-background)",
    });
    let mut menu = region_tools.menu(kw! { presentation: "bar" });
    menu.menuline(kw! {
        caption: "Top bar 1", node_label: "top_save",
        parameters: json!({"id":1}),
    })
    .set_text("documenti:save");
    let mut menu_2 = region_tools.menu(kw! { presentation: "bar" });
    menu_2
        .menuline(kw! { caption: "Top bar 2", parameters: json!({"id":1}) })
        .set_text("documenti:undo");
    let mut content_pane = outer_frame.contentPane(kw! {
        region: "left", node_label: "left", display: "flex", flex_direction: "row",
        width: "200px", background: "var(--gramlot-field-background)",
    });
    let mut menu_3 = content_pane.menu(kw! { presentation: "bar", orientation: "vertical" });
    menu_3
        .menuline(kw! { caption: "Left A", parameters: json!({"id":1}) })
        .set_text("documenti:save");
    let mut menu_4 = content_pane.menu(kw! { presentation: "bar", orientation: "vertical" });
    menu_4
        .menuline(kw! { caption: "Left B", parameters: json!({"id":1}) })
        .set_text("documenti:undo");
    let mut content_pane_2 = outer_frame.contentPane(kw! {
        region: "right", node_label: "right", display: "flex", flex_direction: "row",
        width: "135px", background: "var(--gramlot-field-background)",
    });
    let mut content_pane_3 = content_pane_2.contentPane(kw! { padding: "8px" });
    content_pane_3.p(kw! {}).set_text("RIGHT");
    let mut content_pane_4 = outer_frame.contentPane(kw! {
        region: "bottom", node_label: "bottom", display: "flex",
        flex_direction: "column", height: "42px",
        background: "var(--gramlot-field-background)",
    });
    let mut menu_5 = content_pane_4.menu(kw! { presentation: "bar" });
    menu_5
        .menuline(kw! { caption: "Bottom", parameters: json!({"id":1}) })
        .set_text("documenti:save");
    let mut center = outer_frame.contentPane(kw! { region: "center", node_label: "center" });
    let mut outer_editor = center.contentPane(kw! {
        frameTarget: true, node_label: "outer_editor", padding: "12px",
        selfsubscribe_save: "receive", selfsubscribe_undo: "receive",
    });
    outer_editor.h2(kw! {}).set_text("CENTER — outer_editor");
    outer_editor
        .p(kw! { role: "status", id: "frame-outer-result", overflow_wrap: "anywhere" })
        .set_text("^outerResult");
    let mut nested_frame =
        outer_editor.framePane(kw! { height: "170px", node_label: "inner_frame" });
    let mut content_pane_5 = nested_frame.contentPane(
        kw! { region: "top", node_label: "top", display: "flex", flex_direction: "column" },
    );
    let mut menu_6 = content_pane_5.menu(kw! { presentation: "bar" });
    menu_6
        .menuline(kw! {
            caption: "Inner Save", node_label: "inner_save",
            parameters: json!({"id":2}),
        })
        .set_text("documenti:save");
    let mut content_pane_6 =
        nested_frame.contentPane(kw! { region: "center", node_label: "center" });
    let mut content_pane_7 = content_pane_6.contentPane(kw! {
        frameTarget: true, node_label: "inner_editor", padding: "8px",
        selfsubscribe_save: "receive",
    });
    content_pane_7
        .h3(kw! {})
        .set_text("Nested frame — inner_editor");
    content_pane_7
        .p(kw! { role: "status", id: "frame-inner-result", overflow_wrap: "anywhere" })
        .set_text("^innerResult");
    page
}
