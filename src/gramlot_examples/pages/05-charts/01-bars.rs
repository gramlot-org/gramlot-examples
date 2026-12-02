use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    page.numberTextBox(kw! {
        value: "^report.rows.north.revenue", lbl: "North revenue", dtype: "L",
        live: true,
    });
    let mut frame = page.frameGrid(kw! {
        datapath: "report", storepath: ".rows", rowMode: "values", searchOn: true,
        chart: true, chart_captionField: "region", height: "340px",
    });
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "region", name: "Region", width: "150px" });
    columns.column(kw! { field: "revenue", name: "Revenue", width: "150px", dtype: "N" });
    columns.column(kw! { field: "margin", name: "Margin", width: "150px", dtype: "N" });
    page
}
