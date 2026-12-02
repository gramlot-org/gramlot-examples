use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { class: "example-page stack", datapath: "events" });
    main_content.dataController(kw! {
        script: "this.SET('.drawerCount', count + 1); this.SET('.drawerMessage', region + ': ' + (open ? 'open' : 'closed')); this.SET('.drawerPayload', JSON.stringify(_subscription_kwargs));",
        count: "=.drawerCount", subscribe_eventFilters_closable_change: true,
    });
    main_content.dataController(kw! {
        script: "this.SET('.resizeCount', count + 1); this.SET('.resizeMessage', region + ': ' + previousSize + ' → ' + size); this.SET('.resizePayload', JSON.stringify(_subscription_kwargs));",
        count: "=.resizeCount", subscribe_eventWorkspace_splitter_resize: true,
    });
    main_content.checkbox(kw! {
        id: "events-hide", value: "^.hideFilters", label: "Hide Filters from Data",
        default: false,
    });
    let mut canvas = main_content.div(kw! { class: "layout-canvas" });
    let mut border = canvas.borderContainer(kw! {
        id: "events-border", nodeId: "eventWorkspace", height: "360px",
        max_width: "48rem", rounded: 10,
        border: "1px solid var(--gramlot-border-control, #aaa)",
    });
    let mut filters = border.contentPane(kw! {
        nodeId: "eventFilters", region: "left", width: "130px", minSize: 90,
        maxSize: 230, splitter: true, drawer: true, drawer_label: "Filters",
        hidden: "^.hideFilters", padding: "12px",
        background: "var(--gramlot-surface-subtle, #eef1f5)",
        border_right: "1px solid var(--gramlot-border-control, #aaa)",
    });
    filters.p(kw! {}).set_text("Filters");
    filters.textbox(kw! {
        id: "events-name", value: "^.name", lbl: "Name (2–20)", validate_len: "2:20",
        width: "100%",
    });
    let mut center = border.contentPane(
        kw! { region: "center", padding: "16px", background: "var(--gramlot-surface, #fff)" },
    );
    center.textBoxArea(kw! {
        id: "events-note", value: "^.note", lbl: "Retained draft", rows: 3,
        width: "100%", max_width: "18rem",
    });
    let mut content_pane = border.contentPane(kw! {
        region: "bottom", height: "52px", minSize: 36, maxSize: 120, splitter: true,
        padding: "12px", border_top: "1px solid var(--gramlot-border-control, #aaa)",
        background: "var(--gramlot-surface-subtle, #eef1f5)",
    });
    content_pane
        .p(kw! {})
        .set_text("Resize this bottom region too.");
    let mut report = main_content.section(kw! { class: "card stack", max_width: "48rem" });
    report.h2(kw! {}).set_text("Received by dataController");
    report
        .p(kw! { id: "events-drawer-count", mask: "Visibility events: {}" })
        .set_text("^.drawerCount");
    report.p(kw! {}).set_text("^.drawerMessage");
    report
        .pre(kw! {
            id: "events-drawer-payload", white_space: "pre-wrap", overflow_wrap: "anywhere",
        })
        .set_text("^.drawerPayload");
    report
        .p(kw! { id: "events-resize-count", mask: "Completed resizes: {}" })
        .set_text("^.resizeCount");
    report.p(kw! {}).set_text("^.resizeMessage");
    report
        .pre(kw! {
            id: "events-resize-payload", white_space: "pre-wrap", overflow_wrap: "anywhere",
        })
        .set_text("^.resizePayload");
    page
}
