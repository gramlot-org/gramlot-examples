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
        id: "live", value: "^live", lbl: "Editing",
        label: "Update while editing", default: true,
    });
    controls.checkbox(kw! {
        id: "locked", value: "^locked", lbl: "State",
        label: "Disable controls", default: false,
    });

    let mut form = page.formlet(kw! { class: "card stack", width: "100%", max_width: "24rem" });
    form.textBoxArea(kw! {
        id: "notes", value: "^notes", lbl: "Notes", rows: 4, cols: 24,
        placeholder: "Write a few lines", live: "^live", disabled: "^locked",
    });
    form.textBoxArea(kw! {
        id: "notes-copy", value: "^notes", lbl: "Same notes", rows: 3, cols: 24,
        live: "^live", disabled: "^locked",
    });

    page
}
