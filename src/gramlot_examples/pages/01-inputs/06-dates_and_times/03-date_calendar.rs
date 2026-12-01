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
        id: "locked", value: "^locked", lbl: "State", label: "Read only", default: false,
    });
    let mut fields =
        main_content.formlet(kw! { class: "card stack", width: "100%", max_width: "24rem" });
    fields.dateTextBox(kw! {
        id: "date", value: "^date", lbl: "With popup", readonly: "^locked",
        box_c_width: "14rem", box_c_max_width: "100%",
    });
    fields.dateTextBox(kw! {
        id: "plain", value: "^date", lbl: "Text only", calendar: false,
        readonly: "^locked", box_c_width: "14rem", box_c_max_width: "100%",
    });
    fields.dateCalendar(kw! {
        id: "calendar", value: "^date", lbl: "Choose a day", readonly: "^locked",
        lbl_color: "var(--gramlot-action)", box_c_max_width: "100%",
    });
    main_content
        .p(kw! { id: "date-value", format: "long", dtype: "D" })
        .set_text("^date");
    page
}
