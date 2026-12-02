use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { class: "example-page stack" });
    let mut options = main_content.details(kw! { max_width: "24rem" });
    options
        .summary(kw! {})
        .set_text("Options · change the behavior");
    let mut controls = options.formlet(kw! { class: "stack", width: "100%", max_width: "24rem" });
    controls.checkbox(kw! {
        id: "live", value: "^live", lbl: "Editing", label: "Update while typing",
        default: false,
    });
    controls.checkbox(kw! {
        id: "locked", value: "^locked", lbl: "State", label: "Read only", default: false,
    });
    let mut fields =
        main_content.formlet(kw! { class: "card stack", width: "100%", max_width: "24rem" });
    fields.timeTextBox(kw! {
        id: "time", value: "^time", lbl: "Departure", format: "medium", live: "^live",
        readonly: "^locked", box_c_width: "14rem",
    });
    fields.timeTextBox(kw! {
        id: "time-copy", value: "^time", lbl: "Same time, short display",
        format: "short", readonly: "^locked", box_c_width: "14rem",
    });
    main_content
        .p(kw! { id: "time-value", format: "medium", dtype: "H" })
        .set_text("^time");
    page
}
