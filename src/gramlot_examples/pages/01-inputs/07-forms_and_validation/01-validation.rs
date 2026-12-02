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
        id: "live", value: "^live", lbl: "Timing", label: "Validate while typing",
        default: false,
    });
    let mut fields =
        main_content.formlet(kw! { class: "card stack", width: "100%", max_width: "24rem" });
    fields.textbox(kw! {
        id: "name", value: "^name", lbl: "Name (2–8 characters)", live: "^live",
        validate_notnull: true, validate_len: "2:8",
        validate_notnull_error: "Please enter a name.",
        validate_len_error: "Use between 2 and 8 characters.", box_c_width: "16rem",
        box_c_max_width: "100%",
    });
    fields.p(kw! { lbl: "Last accepted name", id: "accepted-name" }).set_text("^name");
    fields.textbox(kw! {
        id: "name-copy", value: "^name", lbl: "Another view of the Data", readonly: true,
        box_c_width: "16rem", box_c_max_width: "100%",
    });
    let mut notes =
        main_content.formlet(kw! { class: "card stack", width: "100%", max_width: "24rem" });
    notes.textBoxArea(kw! {
        id: "notes", value: "^notes", lbl: "Optional note (up to 20 characters)",
        rows: 2, validate_len: ":20", live: "^live", box_c_width: "18rem",
        box_c_max_width: "100%",
    });
    notes.p(kw! { id: "accepted-notes" }).set_text("^notes");
    let mut numbers =
        main_content.formlet(kw! { class: "card stack", width: "100%", max_width: "24rem" });
    numbers.numberTextBox(kw! {
        id: "quantity", value: "^quantity", lbl: "Required quantity — zero is valid",
        validate_notnull: true, box_c_width: "10rem", box_c_max_width: "100%",
    });
    numbers
        .p(kw! { id: "accepted-quantity" })
        .set_text("^quantity");
    page
}
