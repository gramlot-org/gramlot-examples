use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page
        .main(kw! { datapath: "sample", padding: "20px", max_width: "1080px", margin: "0 auto" });
    let mut frame = main_content.frameGrid(kw! {
        storepath: ".rows", rowMode: "attributes", searchOn: true, export: true,
        printRows: true, advancedTools: true, height: "340px",
    });
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "code", name: "Code", width: "90px" });
    columns.column(kw! { field: "description", name: "Description", width: "240px" });
    columns.column(kw! { field: "quantity", name: "Quantity", dtype: "L", width: "100px" });
    columns.column(kw! {
        field: "price", name: "Unit price", dtype: "N", format: "0.00", width: "120px",
    });
    page
}
