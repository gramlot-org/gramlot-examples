use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { max_width: "36rem" });
    let mut frame = pane.frameGrid(kw! {
        storepath: "product.suppliers", rowMode: "attributes",
        searchOn: "Supplier:supplier_name", height: "240px", grid_id: "primary-supplier",
    });
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! {
        field: "primary", name: "", title: "Primary supplier", width: "32px",
        align: "center", check: "single", checked: "^product.primary_supplier_id",
        checkedField: "supplier_id",
    });
    columns.column(kw! { field: "supplier_name", name: "Supplier" });
    pane.code(kw! { lbl: "Selected ID" })
        .set_text("^product.primary_supplier_id");
    page
}
