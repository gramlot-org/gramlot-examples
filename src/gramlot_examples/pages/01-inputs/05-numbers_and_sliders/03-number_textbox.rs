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
    fields.numberTextBox(kw! {
        id: "amount", value: "^amount", lbl: "Amount (0–100)", format: "0.00", min: 0.0,
        max: 100.0, live: "^live", readonly: "^locked", box_c_width: "14rem",
    });
    fields.numberTextBox(kw! {
        id: "amount-copy", value: "^amount", lbl: "Same amount", format: "0.00",
        readonly: "^locked", box_c_width: "14rem",
    });
    fields.numberTextBox(kw! {
        id: "quantity", value: "^quantity", lbl: "Integer", dtype: "L",
        readonly: "^locked", box_c_width: "10rem",
    });
    fields.numberTextBox(kw! {
        id: "exact", value: "^exact", lbl: "Exact Decimal", dtype: "N", format: "0.00",
        readonly: "^locked", box_c_width: "16rem",
    });
    main_content
        .p(kw! { id: "amount-value", format: "0.00", dtype: "R" })
        .set_text("^amount");
    main_content
        .p(kw! { id: "exact-value", format: "0.00", dtype: "N" })
        .set_text("^exact");
    page
}
