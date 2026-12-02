use gramlot_rust_server::{kw, recipe::{El, Pane}};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut frame = page.frameGrid(kw! {
        datapath: "report", storepath: ".rows", rowMode: "values", searchOn: true,
        chart: "surface", chart_engine: "plotly", chart_captionField: "x", height: "340px", chart_secondCaptionField: "y",
    });
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "x", name: "X", width: "150px", dtype: "N" });
    columns.column(kw! { field: "y", name: "Y", width: "150px", dtype: "N" });
    columns.column(kw! { field: "height", name: "Height", width: "150px", dtype: "N" });
    page
}
