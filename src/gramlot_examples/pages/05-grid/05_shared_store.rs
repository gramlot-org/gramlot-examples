use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use serde_json::json;

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main = page.main(kw! { datapath: "sample", padding: "16px" });
    page_main
        .button(kw! { id: "shared-update", action: "toggleQuantity" })
        .set_text("Toggle Linen chair quantity: 12 / 0");
    page_main
        .h3(kw! {})
        .set_text("Furniture — initially Category ↑, Quantity ↓");
    let mut frame_grid = page_main.frameGrid(kw! {
        storepath: ".rows", rowMode: "attributes", searchOn: true, height: "270px",
        grid_id: "grid-shared-first", grid_rowHeaders: true, grid_rowResize: true,
        grid_selfDragRows: true, grid_sortedBy: "category:a,quantity:d",
        grid_filter: json!({"value":"^Furniture$","columns":["category"],"dtype":"T"}),
    });
    let mut grid = frame_grid.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "description", name: "Description", width: "240px" });
    columns.column(kw! { field: "category", name: "Category", width: "130px" });
    columns.column(kw! { field: "quantity", name: "Quantity", dtype: "L", width: "105px" });
    columns.column(kw! {
        field: "price", name: "Unit price", dtype: "N", format: "0.00", width: "120px",
    });
    page_main
        .h3(kw! {})
        .set_text("Quantity ≥ 2 — initially Quantity ↓, Unit price ↑");
    let mut frame_grid_2 = page_main.frameGrid(kw! {
        storepath: ".rows", rowMode: "attributes", searchOn: true, height: "270px",
        grid_id: "grid-shared-second", grid_rowHeaders: true, grid_rowResize: true,
        grid_selfDragRows: true, grid_sortedBy: "quantity:d,price:a",
        grid_filter: json!({"value":">= 2","columns":["quantity"],"dtype":"L"}),
    });
    let mut grid_2 = frame_grid_2.grid();
    let mut columns_2 = grid_2.r#struct(kw! {});
    columns_2.column(kw! { field: "description", name: "Description", width: "240px" });
    columns_2.column(kw! { field: "category", name: "Category", width: "130px" });
    columns_2.column(kw! { field: "quantity", name: "Quantity", dtype: "L", width: "105px" });
    columns_2.column(kw! {
        field: "price", name: "Unit price", dtype: "N", format: "0.00", width: "120px",
    });
    page
}
