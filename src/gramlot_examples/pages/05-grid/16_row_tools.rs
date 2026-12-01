use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use serde_json::json;

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main = page.main(kw! { padding: "20px", max_width: "1080px", margin: "0 auto" });
    let mut frame_grid = page_main.frameGrid(kw! {
        datapath: "sample", storepath: ".rows", rowMode: "attributes", rowHeaders: true,
        selectionMode: "multi", addrow: true,
        addrow_defaults: json!({"description":"New item","quantity":1}),
        duprow: true, delrow: true, gridsemaphore: true, height: "340px",
    });
    let mut grid = frame_grid.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "code", name: "Code", width: "90px", edit: true });
    columns.column(kw! { field: "description", name: "Description", width: "240px", edit: true });
    columns.column(
        kw! { field: "quantity", name: "Quantity", dtype: "L", width: "100px", edit: true },
    );
    columns.column(kw! {
        field: "price", name: "Unit price", dtype: "N", format: "0.00", width: "120px",
        edit: true,
    });
    page
}
