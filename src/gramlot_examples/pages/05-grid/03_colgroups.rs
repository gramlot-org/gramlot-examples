use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { datapath: "sample", padding: "16px" });
    let mut grid = main_content.grid(kw! {
        id: "grid-03", storepath: ".rows", rowMode: "attributes", height: "340px",
        rowHeaders: true, rowResize: true,
    });
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "description", name: "Description", width: "240px" });
    let mut stock = columns.colgroup(kw! {
        code: "stock", name: "Stock", background: "var(--gramlot-action)",
        color: "var(--gramlot-surface)",
    });
    stock.column(kw! { field: "category", name: "Category", width: "130px" });
    stock.column(kw! { field: "quantity", name: "Quantity", dtype: "L", width: "105px" });
    stock.column(kw! { field: "available", name: "Available", dtype: "B", width: "100px" });
    let mut details = columns.colgroup(kw! {
        code: "details", name: "Details", background: "var(--gramlot-success)",
        color: "var(--gramlot-surface)",
    });
    details.column(kw! {
        field: "price", name: "Unit price", dtype: "N", format: "0.00", width: "120px",
    });
    details.column(kw! { field: "notes", name: "Notes", width: "300px", white_space: "pre-wrap" });
    page
}
