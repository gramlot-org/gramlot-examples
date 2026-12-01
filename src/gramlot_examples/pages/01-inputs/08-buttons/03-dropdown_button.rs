use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { class: "example-page stack" });
    let mut actions = main_content.div(kw! { class: "card stack", max_width: "26rem" });
    let mut dropdown = actions.dropDownButton(kw! {
        id: "export-command", icon: "download", persist: true,
        action: "this.SET('result', 'Default export')",
    });
    dropdown.set_text("Export");
    let mut menu = dropdown.menu(kw! {});
    menu.menuline(kw! {
        caption: "Export CSV", code: "csv", id: "export-csv",
        action: "this.SET('result', 'CSV export')",
    });
    menu.menuline(kw! {
        caption: "Export PDF", code: "pdf", id: "export-pdf",
        action: "this.SET('result', 'PDF export')",
    });
    menu.menuline(kw! {}).set_text("-");
    menu.menuline(kw! {
        caption: "Unavailable", code: "unavailable", disabled: true,
        action: "this.SET('result', 'Unavailable')",
    });
    main_content
        .p(kw! { id: "dropdown-result" })
        .set_text("^result");
    page
}
