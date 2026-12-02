use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page
        .main(kw! { datapath: "sample", padding: "20px", max_width: "1200px", margin: "0 auto" });
    let mut frame = main_content.frameGrid(kw! {
        storepath: ".rows", rowMode: "attributes", searchOn: true, height: "420px",
        grid_id: "grid-scroll-demo", rowHeaders: true, rowResize: true,
        selfDragRows: true,
    });
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "code", name: "Code", width: "100px" });
    columns.column(kw! { field: "description", name: "Description", width: "200px" });
    columns.column(kw! { field: "category", name: "Category", width: "125px" });
    columns.column(kw! { field: "quantity", name: "Quantity", dtype: "L", width: "100px" });
    columns.column(kw! {
        field: "notes", name: "Delivery notes", width: "300px", white_space: "pre-wrap",
    });
    page
}
