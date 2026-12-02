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
        id: "locked", value: "^locked", lbl: "State", label: "Disable controls",
        default: false,
    });
    let mut fields = page.formlet(kw! { class: "card stack", width: "100%", max_width: "24rem" });
    for (code, caption) in [
        ("standard", "Standard"),
        ("express", "Express"),
        ("pickup", "Pick up"),
    ] {
        fields.radioButton(kw! {
            id: code, value: format!("^{}", code), group: "delivery", label: caption,
            disabled: "^locked",
        });
    }
    fields.radioButton(kw! {
        id: "independent", value: "^independent", group: "other",
        label: "Independent choice", lbl: "Another group", disabled: "^locked",
    });
    let mut facts = page.formlet(kw! { columns: 2, col_min_width: "12rem" });
    for code in ["standard", "express", "pickup", "independent"] {
        facts.div(kw! { lbl: code, id: format!("{}-value", code) })
            .set_text(format!("^{}", code));
    }
    page
}
