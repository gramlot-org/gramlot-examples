use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { class: "example-page stack" });
    let mut canvas = main_content.div(kw! { class: "layout-canvas" });
    let mut layout = canvas.borderContainer(kw! {
        id: "border-demo", height: "440px", max_width: "64rem",
        border: "1px solid var(--gramlot-border-control, #aaa)",
    });
    let mut content_pane = layout.contentPane(kw! {
        region: "top", border_bottom: "1px solid var(--gramlot-border-control, #aaa)",
        height: "40px", background: "var(--gramlot-surface-subtle, #eef1f5)",
        padding: "8px",
    });
    content_pane.strong(kw! {}).set_text("Customer workspace");
    let mut left = layout.contentPane(kw! {
        region: "left", border_right: "1px solid var(--gramlot-border-control, #aaa)",
        width: "160px", splitter: true, minSize: 100, maxSize: 300, padding: "12px",
        background: "var(--gramlot-surface-subtle, #eef1f5)",
    });
    left.textbox(kw! { value: "^filter", lbl: "Filter", width: "100%", default: "" });
    let mut right = layout.contentPane(kw! {
        region: "right", border_left: "1px solid var(--gramlot-border-control, #aaa)",
        width: "220px", splitter: true, minSize: 120, maxSize: 400, padding: "12px",
        background: "var(--gramlot-surface-subtle, #eef1f5)",
    });
    right.h3(kw! {}).set_text("Customer summary");
    right
        .p(kw! { mask: "Customer: {}" })
        .set_text("^customer.name");
    right.checkbox(kw! { value: "^customer.active", label: "Active customer", mode: "switch" });
    right.p(kw! {}).set_text("^customer.notes");
    let mut center = layout.contentPane(
        kw! { region: "center", background: "var(--gramlot-surface, #fff)", padding: "16px" },
    );
    let mut fields = center.formlet(kw! { columns: 1, max_width: "22rem", gap: "12px" });
    fields.textbox(kw! {
        id: "customer-name", value: "^customer.name", lbl: "Name (2–8 characters)",
        validate_len: "2:8", width: "100%",
    });
    fields.textBoxArea(kw! { value: "^customer.notes", lbl: "Notes", rows: 3, width: "100%" });
    center.p(kw! { lbl: "Accepted name", id: "accepted-name" }).set_text("^customer.name");
    page
}
