use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { class: "example-page stack" });
    let mut fields =
        main_content.formlet(kw! { columns: 1, max_width: "26rem", lbl_position: "L" });
    fields.checkbox(kw! {
        id: "notifications-switch", value: "^enabled", lbl: "Notifications",
        label: "Email updates", mode: "switch", switch_color: "^switch_color",
        readonly: "^readonly", disabled: "^disabled", default: true,
        default_switch_color: "purple",
    });
    fields.checkbox(kw! {
        id: "notifications-check", value: "^enabled", lbl: "Same boolean",
        label: "Email updates", readonly: "^readonly", disabled: "^disabled",
    });
    fields.checkbox(kw! { value: "^readonly", lbl: "Read only", mode: "switch", default: false });
    fields.checkbox(kw! { value: "^disabled", lbl: "Disabled", mode: "switch", default: false });
    main_content
        .p(kw! { id: "enabled-value" })
        .set_text("^enabled");
    page
}
