use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main = page.main(kw! { class: "example-page stack", max_width: "760px" });
    let mut frame_pane = page_main.framePane(kw! {
        height: "320px", border: "1px solid var(--gramlot-border)",
        border_radius: "var(--gramlot-radius)", overflow: "hidden",
    });
    document(&mut frame_pane);
    let mut bottom = frame_pane.contentPane(kw! {
        region: "bottom", node_label: "bottom", display: "flex",
        flex_direction: "column",
    });
    bottom
        .div(kw! { role: "status", padding: "6px 12px", default: "Ready", id: "touch-status" })
        .set_text("^touch.notice");
    let mut actions = page_main.menu(kw! { presentation: "bar", aria_label: "Window controls" });
    actions.menuline(kw! { caption: "Open dialog…", id: "touch-open-dialog", action: "this.SET('touch.dialogOpen', true)" });
    actions.menuline(kw! { caption: "Open floating…", id: "touch-open-floating", action: "this.SET('touch.floatingOpen', true)" });
    let mut dialog = page.dialog(kw! {
        title: "Document preview", open: "^touch.dialogOpen", width: "480px",
        height: "360px", movable: true, resizable: true, maximizable: true, id: "touch-dialog",
    });
    preview(&mut dialog, "this.SET('touch.dialogOpen', false)");
    let mut floating = page.floatingPane(kw! {
        title: "Document preview", open: "^touch.floatingOpen", width: "480px",
        height: "360px", movable: true, resizable: true, maximizable: true, id: "touch-floating",
    });
    preview(&mut floating, "this.SET('touch.floatingOpen', false)");
    page
}

fn preview(window: &mut impl Pane, close: &str) {
    let mut frame = window.framePane(kw! { node_label: "frame" });
    document(&mut frame);
    let mut bottom = frame.contentPane(kw! { region: "bottom", node_label: "bottom", display: "flex", flex_direction: "column" });
    let mut footer = bottom.menu(kw! { presentation: "bar", padding: "4px 8px", background: "var(--gramlot-surface-subtle)" });
    footer.spacer(kw! { flex: 1 });
    footer.menuline(kw! { caption: "Done", action: close });
}

fn document(frame: &mut impl Pane) {
    let mut top = frame.contentPane(
        kw! { region: "top", node_label: "top", display: "flex", flex_direction: "column" },
    );
    let mut toolbar = top.menu(kw! {
        presentation: "bar", icon_size: 20.0, padding: "3px 6px",
        background: "var(--gramlot-surface-subtle)",
        border_bottom: "1px solid var(--gramlot-border)",
    });
    toolbar.menuline(kw! { caption: "Preview", icon: "eye", action: "this.SET('touch.notice', 'Preview requested')" });
    toolbar.spacer(kw! { flex: 1.0 });
    let mut menuline = toolbar.menuline(kw! { caption: "Document" });
    let mut menu = menuline.menu(kw! {});
    menu.menuline(kw! { caption: "Save draft", icon: "save", action: "this.SET('touch.notice', 'Draft kept in local Data')" });
    menu.menuline(kw! {}).set_text("-");
    let mut export = menu.menuline(kw! { caption: "Export" });
    let mut submenu = export.menu(kw! {});
    submenu.menuline(kw! { caption: "PDF", disabled: true });
    submenu.menuline(kw! { caption: "Text preview", action: "this.SET('touch.notice', 'Text preview requested')" });
    let mut content_pane = frame.contentPane(
        kw! { region: "center", node_label: "center", padding: "12px", overflow: "auto" },
    );
    let mut fields = content_pane
        .formlet(kw! { columns: 1, lbl_position: "TL", box_c_width: "100%", gap: "10px" });
    fields
        .textbox(kw! { lbl: "Title", value: "^touch.title", placeholder: "Enter a document title" });
    fields.filteringSelect(kw! {
        lbl: "Visibility", value: "^touch.visibility",
        values: "private:Private,team:Team", default: "private",
    });
    fields.checkbox(
        kw! { lbl: "Options", label: "Show details", value: "^touch.details", default: true },
    );
}
