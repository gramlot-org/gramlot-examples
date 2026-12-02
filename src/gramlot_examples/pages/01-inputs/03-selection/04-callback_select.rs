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
    fields.callbackSelect(kw! {
        id: "choice", value: "^choice", callback: "searchChoices", lbl: "Sample",
        readonly: "^locked", box_c_width: "18rem",
        placeholder: "Try Sample 02 or value 7",
    });
    fields.callbackSelect(kw! {
        id: "choice-copy", value: "^choice", callback: "searchChoices",
        lbl: "Same sample", readonly: "^locked", box_c_width: "18rem",
    });
    main_content.dataController(kw! { func: "createSamples", _onStart: true });
    main_content.p(kw! { lbl: "Selected code", id: "choice-value" }).set_text("^choice");
    page
}
