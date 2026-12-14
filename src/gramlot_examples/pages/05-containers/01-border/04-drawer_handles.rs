use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut canvas = page.main(kw! { class: "layout-canvas" });
    let mut border = canvas.borderContainer(kw! {
        id: "handles-demo", datapath: "workspace", height: "100%", max_width: "64rem",
        border: "1px solid var(--gramlot-border-control)", rounded: 12,
    });
    let mut search = border.contentPane(kw! {
        region: "top", height: "80px", splitter: true,
        drawer: "^.drawerSearch", drawer_icon: "search", drawer_label: "Search", minSize: 36, padding: "10px",
        background: "var(--gramlot-surface-subtle)",
    });
    search.textbox(kw! {
        value: "^.search", variant: "search", lbl: "Search customers", placeholder: "Type a name",
    });
    let mut filters = border.contentPane(kw! {
        region: "left", width: "^.filtersWidth", splitter: true,
        drawer: "^.drawerFilters", drawer_label: "Filters",
        minSize: 70, padding: "10px",
        background: "var(--gramlot-surface-subtle)",
    });
    filters.h3(kw! {}).set_text("Filters");
    let mut choices = filters.formlet(kw! { columns: 1 });
    choices.checkbox(kw! { value: "^.active", label: "Active only", mode: "switch" });
    choices.radioButtonText(kw! {
        value: "^.delivery", values: "standard:Standard,express:Express,pickup:Pick up",
        cols: 1,
    });
    let mut details = border.contentPane(kw! {
        region: "right", width: "min(180px, 30vw)", splitter: true,
        drawer: "^.drawerDetails", drawer_label: "Details", minSize: 70, padding: "10px",
        background: "var(--gramlot-surface-subtle)",
    });
    details.h3(kw! {}).set_text("Customer details");
    details.textbox(kw! { value: "^.customer", lbl: "Customer", width: "100%" });
    let mut content_pane = border.contentPane(kw! {
        region: "bottom", height: "64px", splitter: true,
        drawer: "^.drawerOutput", drawer_label: "Output",
        minSize: 36, padding: "10px",
        background: "var(--gramlot-surface-subtle)",
    });
    content_pane
        .p(kw! { mask: "Shared note: {}" })
        .set_text("^.note");
    let mut center = border.contentPane(
        kw! { region: "center", padding: "16px", background: "var(--gramlot-surface)" },
    );
    center.h2(kw! {}).set_text("Customer workspace");
    center.p(kw! { mask: "Customer: {}" }).set_text("^.customer");
    center.p(kw! { mask: "Delivery: {}" }).set_text("^.delivery");
    center.textbox(kw! {
        id: "handles-note", value: "^.note", lbl: "Retained value", width: "100%",
        max_width: "18rem",
    });
    page
}
