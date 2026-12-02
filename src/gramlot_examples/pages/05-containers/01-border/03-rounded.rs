use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main = page.main(kw! { class: "example-page stack" });
    let mut formlet = page_main.formlet(kw! { max_width: "24rem", columns: 1 });
    formlet.filteringSelect(kw! {
        default: "headline", id: "rounded-design", value: "^design", lbl: "Outer design",
        values: "headline:Headline,sidebar:Sidebar", width: "10rem",
    });
    formlet.horizontalSlider(kw! {
        default: 24, id: "rounded-slider", value: "^rounded", lbl: "Corner radius (px)",
        min: 0.0, max: 48.0, step: 1.0, live: true, width: "14rem",
    });
    let mut div = page_main.div(kw! { class: "layout-canvas" });
    let mut rounded_border = div.borderContainer(kw! {
        id: "rounded-border", height: "480px", max_width: "64rem", design: "^design",
        rounded: "^rounded", border: "2px solid var(--gramlot-border-control, #8192aa)",
        background: "var(--gramlot-surface, #fff)",
    });
    let mut content_pane_node = rounded_border.contentPane(kw! {
        id: "rounded-top", region: "top", splitter: true, drawer: true, minSize: 40,
        maxSize: 240, drawer_title: "Header", padding: "16px",
        background: "var(--gramlot-surface-subtle, #e5ebf3)",
        border_bottom: "1px solid var(--gramlot-border-control, #aaa)", height: "64px",
    });
    content_pane_node.strong(kw! {}).set_text("Header");
    let mut content_pane_node_2 = rounded_border.contentPane(kw! {
        id: "rounded-bottom", region: "bottom", splitter: true, drawer: true,
        minSize: 40, maxSize: 240, drawer_title: "Footer", padding: "16px",
        background: "var(--gramlot-surface-subtle, #e5ebf3)",
        border_top: "1px solid var(--gramlot-border-control, #aaa)", height: "64px",
    });
    content_pane_node_2.strong(kw! {}).set_text("Footer");
    let mut content_pane_node_3 = rounded_border.contentPane(kw! {
        id: "rounded-left", region: "left", splitter: true, drawer: true, minSize: 40,
        maxSize: 240, drawer_title: "Filters", padding: "16px",
        background: "var(--gramlot-surface-subtle, #e5ebf3)",
        border_right: "1px solid var(--gramlot-border-control, #aaa)", width: "140px",
    });
    content_pane_node_3.strong(kw! {}).set_text("Filters");
    let mut content_pane_node_4 = rounded_border.contentPane(kw! {
        id: "rounded-right", region: "right", splitter: true, drawer: true, minSize: 40,
        maxSize: 240, drawer_title: "Details", padding: "16px",
        background: "var(--gramlot-surface-subtle, #e5ebf3)",
        border_left: "1px solid var(--gramlot-border-control, #aaa)", width: "140px",
    });
    content_pane_node_4.strong(kw! {}).set_text("Details");
    let mut content_pane = rounded_border.contentPane(kw! { region: "center", padding: "16px" });
    let mut border_container = content_pane.borderContainer(kw! {
        id: "rounded-inner", height: "100%", rounded: "^rounded",
        background: "var(--gramlot-surface, #fff)",
        border: "2px solid var(--gramlot-border-control, #8192aa)",
    });
    let mut content_pane_node_5 = border_container.contentPane(kw! {
        region: "top", border_bottom: "1px solid var(--gramlot-border-control, #aaa)",
        height: "40px", padding: "8px 12px",
        background: "var(--gramlot-surface-subtle, #e5ebf3)",
    });
    content_pane_node_5
        .strong(kw! {})
        .set_text("Shared reactive radius");
    let mut content_pane_node_6 =
        border_container.contentPane(kw! { region: "center", padding: "12px" });
    let mut formlet_2 =
        content_pane_node_6.formlet(kw! { columns: 1, gap: "10px", max_width: "20rem" });
    formlet_2.textbox(kw! {
        id: "rounded-name", value: "^name", lbl: "Name (2–8 characters)",
        validate_len: "2:8", width: "100%",
    });
    formlet_2
        .dateTextBox(kw! { id: "rounded-date", value: "^date", lbl: "Appointment", width: "100%" });
    formlet_2.filteringSelect(kw! {
        id: "rounded-choice", value: "^choice", lbl: "Delivery",
        values: "standard:Standard,express:Express,pickup:Pick up,scheduled:Scheduled,evening:Evening,weekend:Weekend",
        width: "100%",
    });
    page
}
