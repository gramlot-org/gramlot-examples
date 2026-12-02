use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { class: "example-page stack" });
    let mut options = main_content.details(kw! { max_width: "32rem" });
    options
        .summary(kw! {})
        .set_text("Options · change the behavior");
    let mut controls = options.formlet(kw! { class: "stack", max_width: "24rem" });
    controls
        .html_label(kw! { r#for: "columns" })
        .set_text("Columns");
    let mut select =
        controls.select(kw! { id: "columns", value: "^columns", width: "6rem", default: "2" });
    select.option(kw! { value: "1" }).set_text("One");
    select.option(kw! { value: "2" }).set_text("Two");
    let mut fields = main_content.formlet(kw! {
        id: "fields", columns: "^columns:=Number({})", datapath: "customer",
        lbl_position: "L", lbl_text_align: "right", box_c_width: "100%",
        max_width: "44rem", gap: "10px 16px",
    });
    fields.textbox(kw! { id: "first-name", value: "^.name", lbl: "Name" });
    fields.textbox(kw! { value: "^.surname", lbl: "Surname" });
    fields.textbox(kw! { value: "^.city", lbl: "City" });
    fields.checkbox(kw! { value: "^.enabled", lbl: "Active", default: true });
    fields.textBoxArea(
        kw! { value: "^.notes", lbl: "Notes (override)", lbl_position: "TL", rows: 2 },
    );
    main_content
        .p(kw! { id: "accepted-name" })
        .set_text("^customer.name");
    page
}
