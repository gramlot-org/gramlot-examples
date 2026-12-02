use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut options = page.details(kw! { max_width: "24rem" });
    options
        .summary(kw! {})
        .set_text("Options · change the behavior");
    let mut controls = options.formlet(kw! { class: "stack", width: "100%", max_width: "24rem" });
    controls.checkbox(kw! {
        id: "live", value: "^live", lbl: "Editing", label: "Update while editing",
        default: true,
    });
    controls.checkbox(kw! {
        id: "locked", value: "^locked", lbl: "State", label: "Disable controls",
        default: false,
    });
    let mut fields = page.formlet(kw! { class: "card stack", width: "100%", max_width: "24rem" });
    fields.verticalSlider(kw! {
        id: "level", value: "^level", lbl: "Vertical level", min: 0.0, max: 100.0,
        step: 5.0, live: "^live", disabled: "^locked", default: 50,
    });
    fields.horizontalSlider(kw! {
        id: "level-copy", value: "^level", lbl: "Same level horizontally", min: 0.0,
        max: 100.0, step: 5.0, live: "^live", disabled: "^locked",
    });
    page.p(kw! { id: "level-value" }).set_text("^level");
    page
}
