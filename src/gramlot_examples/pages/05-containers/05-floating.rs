use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main = page.main(kw! {
        datapath: "workspace", class: "example-content stack", max_width: "48rem",
        padding: "12px",
    });
    let mut div = page_main.div(kw! { display: "flex", flex_wrap: "wrap", gap: "8px" });
    div.button(kw! { action: "this.SET('.open', true)" })
        .set_text("Open floating");
    div.button(kw! { action: "this.SET('.clicks', (this.GET('.clicks') || 0) + 1)" })
        .set_text("Background counter");
    let mut section = page_main.section(kw! { class: "card stack" });
    section.h2(kw! {}).set_text("The page behind the window");
    section
        .div(kw! { mask: "Background clicks: {}", role: "status" })
        .set_text("^.clicks");
    section
        .div(kw! { mask: "Shared title: {}" })
        .set_text("^.title");
    let mut edit_document = page_main.floatingPane(kw! {
        title: "Edit document", open: "^.open", width: "440px", height: "300px",
        movable: true, resizable: true, collapsible: true, maximizable: true,
    });
    let mut frame = edit_document.framePane(kw! { node_label: "frame" });
    let mut content_pane = frame.contentPane(kw! {
        region: "left", node_label: "left", display: "flex", flex_direction: "row",
        width: "44px", background: "var(--gramlot-surface-subtle)",
        border_right: "1px solid var(--gramlot-border)",
    });
    let mut menu = content_pane.menu(kw! {
        presentation: "bar", orientation: "vertical", labelPosition: "tooltip",
        icon_size: 20.0,
    });
    for (caption,tooltip,icon_src,checked,action) in [("Idea","Idea","data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%237c899c%22%20stroke-width%3D%221.8%22%3E%3Cpath%20d%3D%22M12%203a6%206%200%200%200-3%2011v3h6v-3a6%206%200%200%200-3-11ZM9%2021h6%22%2F%3E%3C%2Fsvg%3E","^.stage:={} === 'idea'","this.SET('.stage', 'idea')"),("Review","Review","data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%237c899c%22%20stroke-width%3D%221.8%22%3E%3Cpath%20d%3D%22M4%204h16v16H4ZM8%209h8M8%2013h6%22%2F%3E%3C%2Fsvg%3E","^.stage:={} === 'review'","this.SET('.stage', 'review')"),("Ready","Ready","data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%237c899c%22%20stroke-width%3D%221.8%22%3E%3Cpath%20d%3D%22m5%2012%204%204L19%206%22%2F%3E%3C%2Fsvg%3E","^.stage:={} === 'ready'","this.SET('.stage', 'ready')")]
                                     {
menu.menuline(kw! {
    caption: caption, tooltip: tooltip, icon: icon_src, checked: checked,
    action: action,
});
}
    let mut content_pane_2 = frame.contentPane(
        kw! { region: "top", node_label: "top", display: "flex", flex_direction: "column" },
    );
    let mut menu_2 = content_pane_2.menu(kw! {
        presentation: "bar", padding: "3px 6px",
        background: "var(--gramlot-surface-subtle)",
    });
    menu_2.menuline(kw! {
        caption: "Uppercase title",
        action: "this.SET('.title', this.GET('.title').toUpperCase())",
    });
    let mut content_pane_3 = frame.contentPane(kw! { region: "center", node_label: "center" });
    let mut formlet = content_pane_3
        .formlet(kw! { padding: "12px", columns: 1, lbl_position: "TL", box_c_width: "100%" });
    formlet.textbox(kw! { lbl: "Title", value: "^.title", live: true });
    formlet.filteringSelect(
        kw! { lbl: "Stage", value: "^.stage", values: "idea:Idea,review:Review,ready:Ready" },
    );
    let mut content_pane_4 = frame.contentPane(kw! {
        region: "bottom", node_label: "bottom", display: "flex",
        flex_direction: "column",
    });
    let mut menu_3 = content_pane_4.menu(kw! {
        presentation: "bar", padding: "3px 6px",
        background: "var(--gramlot-surface-subtle)",
    });
    menu_3.spacer(kw! { flex: 1.0 });
    menu_3.menuline(kw! { caption: "Done", action: "this.SET('.open', false)" });
    page
}
