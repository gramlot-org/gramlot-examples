use gramlot_rust_server::{kw, recipe::{El, Pane}};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.main(kw! { datapath: "heatmap", padding: "12px 20px" });
    let mut row = pane.formlet(kw! { col_min_width: "20rem", gap: "12px" });
    let mut frame = row.frameGrid(kw! { storepath: ".rows", rowMode: "values", height: "420px" });
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "day", name: "Day", width: "34%" });
    columns.column(kw! { field: "hour", name: "Hour", width: "33%" });
    columns.column(kw! {
        field: "events", name: "Events", width: "33%", dtype: "L", edit: true,
    });

    let mut plot = row.div(kw! { height: "420px" });
    plot.chartHeatmap(kw! {
        engine: "echarts", captionField: "day", secondCaptionField: "hour",
        measure: "events", storepath: ".rows", rowMode: "values",
        seriesOptions: "^.options", height: "100%", min_width: 0,
    });
    page
}
