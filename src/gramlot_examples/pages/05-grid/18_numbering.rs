use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page
        .main(kw! { datapath: "sample", padding: "20px", max_width: "1080px", margin: "0 auto" });
    let mut frame = main_content.frameGrid(
        kw! { storepath: ".rows", rowMode: "attributes", searchOn: true, height: "340px" },
    );
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "position", name: "#", width: "60px", formula: "#" });
    columns.column(kw! { field: "description", name: "Description", width: "200px" });
    columns.column(kw! { field: "quantity", name: "Quantity", dtype: "L", width: "90px" });
    columns.column(kw! {
        field: "price", name: "Unit price", dtype: "N", format: "0.00", width: "110px",
    });
    columns.column(kw! {
        field: "total", name: "Total", dtype: "N", format: "0.00", width: "110px",
        formula: "quantity * price", calculated: true,
    });
    columns.column(kw! {
        field: "running", name: "Running", dtype: "N", format: "0.00", width: "110px",
        formula: "+=total",
    });
    columns.column(kw! {
        field: "share", name: "% of total", dtype: "N", format: "0.0", width: "110px",
        formula: "%=total", calculated: true,
    });
    page
}
