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
    fields.colorpicker(kw! {
        id: "color", value: "^color", lbl: "Accent color", live: "^live",
        disabled: "^locked", default: "#315fa8",
    });
    fields.colorpicker(kw! {
        id: "color-copy", value: "^color", lbl: "Same color", live: "^live",
        disabled: "^locked",
    });
    page.div(kw! {
        background_color: "^color", width: "6rem", height: "3rem",
        border: "1px solid #888", aria_label: "Color sample",
    });
    page.p(kw! { id: "color-value" }).set_text("^color");
    page
}
