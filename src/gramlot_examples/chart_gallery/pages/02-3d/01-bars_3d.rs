use gramlot_rust_server::{kw, recipe::{El, Pane}};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut frame = page.frameGrid(kw! {
        datapath: "report", storepath: ".rows", rowMode: "values", searchOn: true,
        chart: "bar3D", chart_engine: "echarts", chart_captionField: "region", height: "340px", chart_secondCaptionField: "quarter",
    });
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "region", name: "Region", width: "150px" });
    columns.column(kw! { field: "quarter", name: "Quarter", width: "150px" });
    columns.column(kw! { field: "revenue", name: "Revenue", width: "150px", dtype: "N" });
    page
}
