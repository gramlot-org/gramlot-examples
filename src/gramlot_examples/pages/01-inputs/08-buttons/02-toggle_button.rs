use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { class: "example-page stack" });
    let mut fields =
        main_content.formlet(kw! { columns: 1, max_width: "26rem", lbl_position: "L" });
    fields
        .toggleButton(kw! {
            id: "toggle-command", value: "^enabled", readonly: "^readonly",
            disabled: "^disabled",
            action: "this.SET('result', this.GET('enabled') ? 'Enabled' : 'Disabled')",
            default: false,
        })
        .set_text("Enabled");
    fields.checkbox(kw! { value: "^enabled", lbl: "Same Data", id: "toggle-checkbox" });
    fields.checkbox(kw! { value: "^readonly", lbl: "Read only", default: false });
    fields.checkbox(kw! { value: "^disabled", lbl: "Disabled", default: false });
    main_content
        .p(kw! { id: "toggle-result" })
        .set_text("^result");
    page
}
