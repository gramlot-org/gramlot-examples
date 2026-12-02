use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use serde_json::json;

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main = page.main(kw! { padding: "20px", max_width: "900px", margin: "auto" });
    page_main
        .button(kw! { action: "this.SET('editor.open', true)", id: "open-editor" })
        .set_text("Open floating editor");
    page_main.textbox(kw! { lbl: "Background note", value: "^editor.background", live: true, id: "background-note" });
    page_main
        .p(kw! { role: "status", id: "background-result" })
        .set_text("^editor.background");
    let mut saved_document = page_main.section(kw! {
        margin_top: "20px", padding: "16px",
        border: "1px solid var(--gramlot-border-control)", border_radius: "8px",
    });
    saved_document.h2(kw! {}).set_text("Saved document");
    saved_document
        .h3(kw! { id: "saved-title" })
        .set_text("^editor.saved.title");
    saved_document
        .p(kw! { id: "saved-author" })
        .set_text("^editor.saved.author");
    saved_document
        .p(kw! { id: "saved-notes", white_space: "pre-wrap" })
        .set_text("^editor.saved.notes");
    page_main
        .p(kw! { role: "status", id: "editor-result" })
        .set_text("^editor.notice");
    let mut page_editor_window = page.floatingPane(kw! {
        title: "Floating document editor", open: "^editor.open",
        beforeClose: "discardOnClose", form: true, datapath: "editor.draft", movable: true, resizable: true, collapsible: true,
        collapsed: "^editor.collapsed", maximizable: true,
        maximized: "^editor.maximized", width: "620px", height: "380px",
        id: "editor-window",
    });
    let mut frame = page_editor_window.framePane(kw! { node_label: "frame" });
    let mut side_tools = frame.contentPane(kw! {
        region: "left", node_label: "left", display: "flex", flex_direction: "row",
        width: "44px", background: "var(--gramlot-surface-subtle)",
        border_right: "1px solid var(--gramlot-border)",
    });
    let mut menu = side_tools.menu(kw! {
        presentation: "bar", orientation: "vertical", labelPosition: "tooltip",
        icon_size: 20.0,
    });
    menu.menuline(kw! {
        caption: "Details",

        checked: "^editor.details",
    }).set_text("documenti:toggleDetails");
    menu.menuline(kw! {
        caption: "Reset draft",

        parameters: json!({"close":false}),
    }).set_text("documenti:undo");
    menu.spacer(kw! { flex: 1.0 });
    menu.menuline(kw! {

    }).set_text("documenti:save");
    let mut top_toolbar = frame.contentPane(
        kw! { region: "top", node_label: "top", display: "flex", flex_direction: "column" },
    );
    let mut menu_2 = top_toolbar.menu(kw! {
        presentation: "bar", padding: "2px 6px", icon_size: 18.0,
        background: "var(--gramlot-surface-subtle)",
        border_bottom: "1px solid var(--gramlot-border-control)", id: "editor-toolbar",
    });
    menu_2.menuline(kw! {
        caption: "Reset draft",

        parameters: json!({"close":false}),
    }).set_text("documenti:undo");
    menu_2.menuline(kw! {
        caption: "Details",

        checked: "^editor.details",
    }).set_text("documenti:toggleDetails");
    menu_2.spacer(kw! { flex: 1.0 });
    let mut menuline = menu_2.menuline(kw! { caption: "Document" });
    let mut menu_3 = menuline.menu(kw! {});
    menu_3.menuline(kw! {
        caption: "Reset draft",

        parameters: json!({"close":false}),
    }).set_text("documenti:undo");
    menu_3.menuline(kw! {
        caption: "Details",

        checked: "^editor.details",
    }).set_text("documenti:toggleDetails");
    let mut draft_fields = frame.contentPane(kw! { region: "center", node_label: "center" });
    let mut document_editor = draft_fields.contentPane(kw! {
        frameTarget: true, node_label: "document_editor",
        padding: "var(--gramlot-space-4)", overflow: "auto", selfsubscribe_save: "save",
        selfsubscribe_undo: "undo", selfsubscribe_toggleDetails: "toggleDetails",
    });
    let mut fields = document_editor.formlet(kw! { columns: 1 });
    fields.textbox(kw! {
        lbl: "Title (required)", value: "^.title", validate_notnull: true,
        validate_regex: r"\S", validate_regex_error: "Enter a title.", id: "editor-title",
    });
    fields.textBoxArea(kw! { lbl: "Notes", value: "^.notes", rows: 4, id: "editor-notes" });
    fields.textbox(kw! { lbl: "Author", value: "^.author", hidden: "^editor.details:=!{}", id: "editor-author" });
    let mut footer = frame.contentPane(kw! {
        region: "bottom", node_label: "bottom", display: "flex",
        flex_direction: "column",
    });
    let mut menu_4 = footer.menu(kw! {
        presentation: "bar", padding: "2px 8px", icon_size: 18.0,
        background: "var(--gramlot-surface-subtle)",
        border_top: "1px solid var(--gramlot-border-control)", id: "editor-footer",
    });
    menu_4.spacer(kw! { flex: 1.0 });
    let mut menuline_2 = menu_4.menuline(kw! { group: true });
    menuline_2.menuline(kw! {
        caption: "Cancel",

        parameters: json!({"close":true}), id: "editor-cancel",
    }).set_text("documenti:undo");
    menuline_2.menuline(kw! {
        caption: "Save",

        id: "editor-save",
    }).set_text("documenti:save");
    page
}
