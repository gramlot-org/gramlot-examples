use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { datapath: "sample", padding: "16px" });
    let mut grid = main_content.grid(kw! {
        id: "grid-04", storepath: ".rows", rowMode: "attributes", height: "340px",
        rowHeaders: true, rowResize: true, selfDragRows: true,
    });
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "description", name: "Description", width: "240px" });
    columns.column(kw! { field: "category", name: "Category", width: "130px" });
    columns.column(kw! { field: "quantity", name: "Quantity", dtype: "L", width: "105px" });
    columns.column(kw! {
        field: "price", name: "Unit price", dtype: "N", format: "0.00", width: "120px",
    });
    page
}
