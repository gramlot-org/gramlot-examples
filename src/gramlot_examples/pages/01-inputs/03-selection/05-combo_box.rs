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
    fields.comboBox(kw! {
        id: "choice", value: "^choice", values: "^choices", lbl: "City",
        readonly: "^locked", box_c_width: "16rem", placeholder: "Choose or type a city",
    });
    fields.comboBox(kw! {
        id: "choice-copy", value: "^choice", values: "^choices", lbl: "Same city",
        readonly: "^locked", box_c_width: "16rem",
    });
    main_content.p(kw! { lbl: "Stored text", id: "choice-value" }).set_text("^choice");
    page
}
