use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { class: "example-page stack" });
    let mut group = main_content.groupBox(kw! {
        id: "customer-group", lbl: "Customer", datapath: "customer", copy: true,
        max_width: "44rem",
    });
    let mut fields =
        group.formlet(kw! { col_min_width: "18rem", lbl_position: "L", box_c_width: "100%" });
    fields.textbox(kw! { value: "^.name", lbl: "Name" });
    fields.dateTextBox(kw! { value: "^.date", lbl: "Date", format: "short" });
    fields.numberTextBox(kw! { value: "^.amount", lbl: "Exact amount", dtype: "N" });
    fields.checkbox(kw! { value: "^.enabled", lbl: "Active", default: true });
    let mut other = main_content.groupBox(kw! {
        lbl_value: "^other.kind",
        lbl_values: "internal:Internal note,public:Public note", datapath: "other",
        lbl_variant: "underline", max_width: "24rem",
    });
    other.textbox(kw! { value: "^.note", lbl: "Note", box_c_width: "100%" });
    page
}
