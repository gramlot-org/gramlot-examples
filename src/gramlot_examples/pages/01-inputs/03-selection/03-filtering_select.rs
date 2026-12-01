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
    fields.filteringSelect(kw! {
        id: "choice", value: "^choice", values: "^choices", lbl: "Delivery",
        readonly: "^locked", box_c_width: "16rem", placeholder: "Type part of a caption",
    });
    fields.filteringSelect(kw! {
        id: "choice-copy", value: "^choice", values: "^choices", lbl: "Same choice",
        readonly: "^locked", box_c_width: "16rem",
    });
    main_content.p(kw! { lbl: "Selected code", id: "choice-value" }).set_text("^choice");
    page
}
