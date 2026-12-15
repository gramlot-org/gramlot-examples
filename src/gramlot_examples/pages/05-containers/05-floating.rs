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
    let mut actions = page_main.menu(kw! { presentation: "bar", aria_label: "Floating window controls" });
    actions.menuline(kw! { caption: "Open floating", action: "this.SET('.open', true)" });
    actions.menuline(kw! { caption: "Background counter", action: "this.SET('.clicks', (this.GET('.clicks') || 0) + 1)" });
    let mut section = page_main.groupBox(kw! { lbl: "The page behind the window" });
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
    for (stage, caption, icon) in [("idea", "Idea", "edit"), ("review", "Review", "search"), ("ready", "Ready", "confirm")] {
        menu.menuline(kw! {
            caption: caption, icon: icon,
            checked: format!("^.stage:={{}} === '{stage}'"),
            action: format!("this.SET('.stage', '{stage}')"),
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
