use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { class: "example-page stack" });
    let mut controls = main_content.formlet(kw! { max_width: "24rem", columns: 1 });
    controls.filteringSelect(kw! {
        id: "design", value: "^design", lbl: "Outer design",
        values: "headline:Headline,sidebar:Sidebar", width: "10rem", default: "headline",
    });
    let mut canvas = main_content.div(kw! { class: "layout-canvas" });
    let mut layout = canvas.borderContainer(kw! {
        id: "nested-demo", height: "440px", design: "^design", max_width: "64rem",
        border: "1px solid var(--gramlot-border-control, #aaa)",
    });
    let mut content_pane = layout.contentPane(kw! {
        region: "top", border_bottom: "1px solid var(--gramlot-border-control, #aaa)",
        height: "48px", splitter: true, minSize: 30, maxSize: 100, padding: "10px",
        background: "var(--gramlot-surface-subtle, #eef1f5)",
    });
    content_pane.p(kw! {}).set_text("Outer header");
    let mut left = layout.contentPane(kw! {
        region: "left", border_right: "1px solid var(--gramlot-border-control, #aaa)",
        width: "130px", drawer: true, splitter: false, drawer_title: "Side",
        padding: "10px", background: "var(--gramlot-surface-subtle, #eef1f5)",
    });
    left.h3(kw! {}).set_text("Workspace");
    left.radioButtonText(kw! {
        value: "^section", values: "profile:Profile,history:History", cols: 1,
        default: "profile",
    });
    let mut nested = layout.borderContainer(kw! { region: "center" });
    let mut content_pane_2 = nested.contentPane(kw! {
        region: "top", border_bottom: "1px solid var(--gramlot-border-control, #aaa)",
        height: "40px", padding: "10px",
        background: "var(--gramlot-surface-subtle, #eef1f5)",
    });
    content_pane_2.p(kw! {}).set_text("Inner header");
    let mut editor = nested.contentPane(
        kw! { region: "center", padding: "12px", background: "var(--gramlot-surface, #fff)" },
    );
    editor.textbox(kw! { value: "^name", lbl: "Customer", width: "100%", max_width: "24rem" });
    editor.checkbox(kw! { value: "^active", label: "Active", mode: "switch" });
    editor.textBoxArea(kw! {
        id: "nested-note", value: "^note", lbl: "Retained draft", rows: 3, width: "100%",
        max_width: "24rem",
    });
    let mut content_pane_3 = nested.contentPane(kw! {
        region: "bottom", border_top: "1px solid var(--gramlot-border-control, #aaa)",
        height: "80px", splitter: true, minSize: 36, maxSize: 180, drawer: true,
        drawer_title: "Output", padding: "10px",
        background: "var(--gramlot-surface-subtle, #eef1f5)",
    });
    content_pane_3.p(kw! {}).set_text("^note");
    page
}
