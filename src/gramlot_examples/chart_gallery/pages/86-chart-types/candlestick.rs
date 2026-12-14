use gramlot_rust_server::{kw, recipe::{El, Pane}};

const FIELDS: &[(&str, &str)] = &[
    ("open", "Open"),
    ("high", "High"),
    ("low", "Low"),
    ("close", "Close"),
];

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.main(kw! { datapath: "candlestick", padding: "12px 20px" });
    let mut row = pane.formlet(kw! { col_min_width: "20rem", gap: "12px" });
    let mut frame = row.frameGrid(kw! { storepath: ".rows", rowMode: "values", height: "420px" });
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "day", name: "Day", width: "28%", dtype: "D" });
    for &(code, caption) in FIELDS {
        columns.column(kw! {
            field: code, name: caption, width: "18%", dtype: "R", edit: true,
        });
    }

    let mut plot = row.div(kw! { height: "420px" });
    plot.chartCandlestick(kw! {
        engine: "echarts", captionField: "day", open: "open", high: "high", low: "low",
        close: "close", storepath: ".rows", rowMode: "values", seriesOptions: "^.options",
        height: "100%", min_width: 0,
    });
    page
}
