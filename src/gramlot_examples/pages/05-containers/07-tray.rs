use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main = page.main(kw! {
        class: "example-page stack", padding: "12px", max_width: "none", width: "100%",
    });
    let mut frame_pane = page_main.framePane(kw! {
        height: "max(700px, calc(100dvh - 100px))",
        border: "1px solid var(--gramlot-border)", border_radius: "8px",
    });
    let mut top = frame_pane.contentPane(
        kw! { region: "top", node_label: "top", display: "flex", flex_direction: "column" },
    );
    let mut menu = top.menu(kw! {
        presentation: "bar", height: "42px",
        border_bottom: "1px solid var(--gramlot-border)",
    });
    menu.menuline(kw! {
        caption: "Lock layout", icon: "lock", checked: "^ui.locked",
        action: "this.SET('ui.locked', !this.GET('ui.locked'))",
    });
    let mut content_pane_node = menu
        .contentPane(kw! { display: "flex", align_items: "center", gap: "8px", padding: "0 8px" });
    content_pane_node.input(kw! {
        r#type: "number", lbl: "Grid px", lbl_position: "L", value: "^ui.gridStep",
        default: 10, min: 0, step: 1, width: "58px",
    });
    content_pane_node
        .checkbox(kw! { lbl: "Grid", lbl_position: "R", value: "^ui.gridVisible", default: false });
    content_pane_node.input(kw! {
        r#type: "number", lbl: "Shift °", lbl_position: "L", value: "^ui.rotationStep",
        default: 15, min: 0, step: 1, width: "58px",
    });
    menu.spacer(kw! { flex: 1.0 });
    menu.menuline(kw! {
        caption: "Save layout",
        action: "this.SET('savedLayout', this.GET('layout').deepcopy()); this.SET('savedSettings', this.GET('ui').deepcopy())",
    });
    menu.menuline(kw! {
        caption: "Restore", disabled: "^savedLayout:={} == null",
        action: "this.SET('layout', this.GET('savedLayout').deepcopy()); this.SET('ui', this.GET('savedSettings').deepcopy())",
    });
    let mut center =
        frame_pane.contentPane(kw! { region: "center", node_label: "center", overflow: "auto" });
    let mut tray_pane = center.trayPane(kw! {
        storepath: "layout", locked: "^ui.locked", gridStep: "^ui.gridStep",
        gridVisible: "^ui.gridVisible", rotationStep: "^ui.rotationStep",
        min_width: "1080px", height: "100%", min_height: "620px",
        background: "var(--gramlot-surface-subtle)",
    });
    let mut workspace = tray_pane.borderContainer(kw! {
        node_label: "workspace", id: "composed-workspace", lbl: "Workspace",
        datapath: "project", minWidth: 220, minHeight: 320, height: "100%",
        box_c_padding: "0",
    });
    let mut content_pane_node_2 = workspace.contentPane(kw! {
        region: "top", height: "42px", background: "var(--gramlot-surface-subtle)",
        border_bottom: "1px solid var(--gramlot-border)",
    });
    let mut menu_node = content_pane_node_2.menu(kw! { presentation: "bar", height: "100%" });
    menu_node
        .menuline(kw! { caption: "Apply", action: "this.SET('.savedOwner', this.GET('.owner'))" });
    menu_node.spacer(kw! { flex: 1.0 });
    menu_node.menuline(kw! {
        caption: "Reset",
        action: "this.SET('.owner', 'Ada'); this.SET('.seats', 3); this.SET('.notes', ''); this.SET('.savedOwner', '')",
    });
    let mut content_pane = workspace.contentPane(kw! { region: "center" });
    let mut workspace_tabs = content_pane
        .tabContainer(kw! { id: "workspace-tabs", selectedPage: "^.tab", height: "100%" });
    let mut content_pane_node_3 =
        workspace_tabs.contentPane(kw! { pageName: "details", title: "Details", padding: "12px" });
    let mut formlet = content_pane_node_3
        .formlet(kw! { col_min_width: "10rem", lbl_position: "TL", gap: "10px" });
    formlet
        .textbox(kw! { lbl: "Owner", value: "^.owner", default: "Ada", live: true, width: "100%" });
    formlet.numberTextBox(
        kw! { lbl: "Seats", value: "^.seats", default: 3, dtype: "L", width: "100%" },
    );
    formlet.checkbox(kw! { lbl: "Notifications", value: "^.notifications", default: true });
    let mut content_pane_node_4 =
        workspace_tabs.contentPane(kw! { pageName: "options", title: "Options", padding: "12px" });
    let mut formlet_2 =
        content_pane_node_4.formlet(kw! { columns: 1, lbl_position: "TL", gap: "10px" });
    formlet_2.colorpicker(kw! { lbl: "Accent", value: "^.accent", default: "#4b78b8" });
    formlet_2.horizontalSlider(kw! {
        lbl: "Volume", value: "^.volume", default: 40, min: 0.0, max: 100.0, live: true,
    });
    formlet_2.textBoxArea(kw! {
        lbl: "Notes", value: "^.notes", default: "", live: true, width: "100%",
        height: "90px",
    });
    let mut content_pane_node_5 = workspace.contentPane(kw! {
        region: "bottom", height: "30px", padding: "5px 10px", font_size: "12px",
        background: "var(--gramlot-surface-subtle)",
        border_top: "1px solid var(--gramlot-border)",
    });
    content_pane_node_5.span(kw! { lbl: "Last applied", font_weight: "600" }).set_text("^.savedOwner");
    let mut div = tray_pane.div(kw! {
        node_label: "mixer", lbl: "Mixer", datapath: "mixer", minWidth: 180,
        minHeight: 160,
    });
    div.horizontalSlider(kw! {
        lbl: "Bass", value: "^.bass", default: 35, min: 0.0, max: 100.0, live: true,
        box_margin_bottom: "12px",
    });
    div.horizontalSlider(kw! {
        lbl: "Treble", value: "^.treble", default: 65, min: 0.0, max: 100.0, live: true,
        box_margin_bottom: "12px",
    });
    div.button(kw! { action: "SET .bass = 35; SET .treble = 65;" })
        .set_text("Reset levels");
    let mut div_2 = tray_pane.div(kw! {
        node_label: "checklist", lbl: "Checklist", datapath: "checklist", minWidth: 180,
        minHeight: 160,
    });
    div_2
        .p(kw! { margin: "0 0 12px" })
        .set_text("Ready to publish?");
    for (lbl, value) in [
        ("Content reviewed", "^.content"),
        ("Links checked", "^.links"),
        ("Preview approved", "^.preview"),
    ] {
        div_2.checkbox(kw! {
            lbl: lbl, lbl_position: "R", value: value, default: false,
            box_margin_bottom: "12px", box_width: "max-content",
        });
    }
    let mut div_3 = tray_pane.div(kw! {
        node_label: "memo", lbl: "Notes", datapath: "memo", minWidth: 180,
        minHeight: 160,
    });
    div_3.textBoxArea(kw! {
        value: "^.text", default: "Try editing this note, then move the card.",
        live: true, width: "100%", height: "130px",
    });
    div_3
        .button(kw! { action: "SET .text = '';", margin_top: "8px" })
        .set_text("Clear");
    page
}
