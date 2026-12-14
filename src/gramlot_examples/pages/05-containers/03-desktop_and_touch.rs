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
    let mut top = frame_pane.contentPane(
        kw! { region: "top", node_label: "top", display: "flex", flex_direction: "column" },
    );
    let mut toolbar = top.menu(kw! {
        presentation: "bar", icon_size: 20.0, padding: "3px 6px",
        background: "var(--gramlot-surface-subtle)",
        border_bottom: "1px solid var(--gramlot-border)",
    });
    let mut menuline_node = toolbar.menuline(kw! {
        caption: "Preview",
        icon: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%237b8795%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%224%22%20y%3D%223%22%20width%3D%2216%22%20height%3D%2218%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M8%208h8M8%2012h8M8%2016h5%22%2F%3E%3C%2Fsvg%3E",
    });
    menuline_node.dataController(kw! { script: "this.SET('touch.notice', 'Preview requested')" });
    toolbar.spacer(kw! { flex: 1.0 });
    let mut menuline = toolbar.menuline(kw! { caption: "Document" });
    let mut menu = menuline.menu(kw! {});
    let mut menuline_node_2 = menu.menuline(kw! {
        caption: "Save draft",
        icon: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%237b8795%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m5%2012%204%204L19%206%22%2F%3E%3C%2Fsvg%3E",
    });
    menuline_node_2
        .dataController(kw! { script: "this.SET('touch.notice', 'Draft kept in local Data')" });
    menu.menuline(kw! {}).set_text("-");
    let mut menuline_node_3 = menu.menuline(kw! { caption: "Export" });
    let mut menu_node = menuline_node_3.menu(kw! {});
    menu_node.menuline(kw! { caption: "PDF", disabled: true });
    let mut menuline_node_4 = menu_node.menuline(kw! { caption: "Text preview" });
    menuline_node_4
        .dataController(kw! { script: "this.SET('touch.notice', 'Text preview requested')" });
    let mut content_pane = frame_pane.contentPane(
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
    let mut content_pane_2 = frame_pane.contentPane(kw! {
        region: "bottom", node_label: "bottom", display: "flex",
        flex_direction: "column",
    });
    content_pane_2
        .div(kw! { role: "status", padding: "6px 12px", default: "Ready", id: "touch-status" })
        .set_text("^touch.notice");
    let mut div = page_main.div(kw! { display: "flex", flex_wrap: "wrap", gap: "8px" });
    let mut button = div.button(kw! { id: "touch-open-dialog" });
    button.set_text("Open dialog…");
    button.dataController(kw! { script: "this.SET('touch.dialogOpen', true)" });
    let mut button_2 = div.button(kw! { id: "touch-open-floating" });
    button_2.set_text("Open floating…");
    button_2.dataController(kw! { script: "this.SET('touch.floatingOpen', true)" });
    let mut page_mela_dialog = page.dialog(kw! {
        title: "Document preview", open: "^touch.dialogOpen", width: "480px",
        height: "360px", movable: true, resizable: true, maximizable: true,
        id: "touch-dialog",
    });
    let mut frame = page_mela_dialog.framePane(kw! { node_label: "frame" });
    let mut top_2 = frame.contentPane(
        kw! { region: "top", node_label: "top", display: "flex", flex_direction: "column" },
    );
    let mut toolbar_2 = top_2.menu(kw! {
        presentation: "bar", icon_size: 20.0, padding: "3px 6px",
        background: "var(--gramlot-surface-subtle)",
        border_bottom: "1px solid var(--gramlot-border)",
    });
    let mut menuline_node_5 = toolbar_2.menuline(kw! {
        caption: "Preview",
        icon: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%237b8795%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%224%22%20y%3D%223%22%20width%3D%2216%22%20height%3D%2218%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M8%208h8M8%2012h8M8%2016h5%22%2F%3E%3C%2Fsvg%3E",
    });
    menuline_node_5.dataController(kw! { script: "this.SET('touch.notice', 'Preview requested')" });
    toolbar_2.spacer(kw! { flex: 1.0 });
    let mut menuline_2 = toolbar_2.menuline(kw! { caption: "Document" });
    let mut menu_2 = menuline_2.menu(kw! {});
    let mut menuline_node_6 = menu_2.menuline(kw! {
        caption: "Save draft",
        icon: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%237b8795%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m5%2012%204%204L19%206%22%2F%3E%3C%2Fsvg%3E",
    });
    menuline_node_6
        .dataController(kw! { script: "this.SET('touch.notice', 'Draft kept in local Data')" });
    menu_2.menuline(kw! {}).set_text("-");
    let mut menuline_node_7 = menu_2.menuline(kw! { caption: "Export" });
    let mut menu_node_2 = menuline_node_7.menu(kw! {});
    menu_node_2.menuline(kw! { caption: "PDF", disabled: true });
    let mut menuline_node_8 = menu_node_2.menuline(kw! { caption: "Text preview" });
    menuline_node_8
        .dataController(kw! { script: "this.SET('touch.notice', 'Text preview requested')" });
    let mut content_pane_3 = frame.contentPane(
        kw! { region: "center", node_label: "center", padding: "12px", overflow: "auto" },
    );
    let mut fields_2 = content_pane_3
        .formlet(kw! { columns: 1, lbl_position: "TL", box_c_width: "100%", gap: "10px" });
    fields_2
        .textbox(kw! { lbl: "Title", value: "^touch.title", placeholder: "Enter a document title" });
    fields_2.filteringSelect(kw! {
        lbl: "Visibility", value: "^touch.visibility",
        values: "private:Private,team:Team", default: "private",
    });
    fields_2.checkbox(
        kw! { lbl: "Options", label: "Show details", value: "^touch.details", default: true },
    );
    let mut content_pane_4 = frame.contentPane(kw! {
        region: "bottom", node_label: "bottom", display: "flex",
        flex_direction: "column",
    });
    let mut menu_node_3 = content_pane_4.menu(kw! {
        presentation: "bar", padding: "4px 8px",
        background: "var(--gramlot-surface-subtle)",
    });
    menu_node_3.spacer(kw! { flex: 1.0 });
    let mut menuline_node_9 = menu_node_3.menuline(kw! { caption: "Done" });
    menuline_node_9.dataController(kw! { script: "this.SET('touch.dialogOpen', false)" });
    let mut page_mela_floating = page.floatingPane(kw! {
        title: "Document preview", open: "^touch.floatingOpen", width: "480px",
        height: "360px", movable: true, resizable: true, maximizable: true,
        id: "touch-floating",
    });
    let mut frame_2 = page_mela_floating.framePane(kw! { node_label: "frame" });
    let mut top_3 = frame_2.contentPane(
        kw! { region: "top", node_label: "top", display: "flex", flex_direction: "column" },
    );
    let mut toolbar_3 = top_3.menu(kw! {
        presentation: "bar", icon_size: 20.0, padding: "3px 6px",
        background: "var(--gramlot-surface-subtle)",
        border_bottom: "1px solid var(--gramlot-border)",
    });
    let mut menuline_node_10 = toolbar_3.menuline(kw! {
        caption: "Preview",
        icon: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%237b8795%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%224%22%20y%3D%223%22%20width%3D%2216%22%20height%3D%2218%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M8%208h8M8%2012h8M8%2016h5%22%2F%3E%3C%2Fsvg%3E",
    });
    menuline_node_10.dataController(kw! { script: "this.SET('touch.notice', 'Preview requested')" });
    toolbar_3.spacer(kw! { flex: 1.0 });
    let mut menuline_3 = toolbar_3.menuline(kw! { caption: "Document" });
    let mut menu_3 = menuline_3.menu(kw! {});
    let mut menuline_node_11 = menu_3.menuline(kw! {
        caption: "Save draft",
        icon: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%237b8795%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m5%2012%204%204L19%206%22%2F%3E%3C%2Fsvg%3E",
    });
    menuline_node_11
        .dataController(kw! { script: "this.SET('touch.notice', 'Draft kept in local Data')" });
    menu_3.menuline(kw! {}).set_text("-");
    let mut menuline_node_12 = menu_3.menuline(kw! { caption: "Export" });
    let mut menu_node_4 = menuline_node_12.menu(kw! {});
    menu_node_4.menuline(kw! { caption: "PDF", disabled: true });
    let mut menuline_node_13 = menu_node_4.menuline(kw! { caption: "Text preview" });
    menuline_node_13
        .dataController(kw! { script: "this.SET('touch.notice', 'Text preview requested')" });
    let mut content_pane_5 = frame_2.contentPane(
        kw! { region: "center", node_label: "center", padding: "12px", overflow: "auto" },
    );
    let mut fields_3 = content_pane_5
        .formlet(kw! { columns: 1, lbl_position: "TL", box_c_width: "100%", gap: "10px" });
    fields_3
        .textbox(kw! { lbl: "Title", value: "^touch.title", placeholder: "Enter a document title" });
    fields_3.filteringSelect(kw! {
        lbl: "Visibility", value: "^touch.visibility",
        values: "private:Private,team:Team", default: "private",
    });
    fields_3.checkbox(
        kw! { lbl: "Options", label: "Show details", value: "^touch.details", default: true },
    );
    let mut content_pane_6 = frame_2.contentPane(kw! {
        region: "bottom", node_label: "bottom", display: "flex",
        flex_direction: "column",
    });
    let mut menu_node_5 = content_pane_6.menu(kw! {
        presentation: "bar", padding: "4px 8px",
        background: "var(--gramlot-surface-subtle)",
    });
    menu_node_5.spacer(kw! { flex: 1.0 });
    let mut menuline_node_14 = menu_node_5.menuline(kw! { caption: "Done" });
    menuline_node_14.dataController(kw! { script: "this.SET('touch.floatingOpen', false)" });
    page
}
