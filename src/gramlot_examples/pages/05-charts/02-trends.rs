use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut frame = page.frameGrid(kw! {
        datapath: "report", storepath: ".rows", rowMode: "values", searchOn: true,
        chart: "line", chart_engine: "echarts", chart_captionField: "x", height: "340px",
    });
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "x", name: "Sample", width: "150px", dtype: "L" });
    columns.column(kw! { field: "revenue", name: "Signal A", width: "150px", dtype: "N" });
    columns.column(kw! { field: "margin", name: "Signal B", width: "150px", dtype: "N" });
    page
}
