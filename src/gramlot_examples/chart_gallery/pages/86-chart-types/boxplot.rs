use gramlot_rust_server::{kw, recipe::{El, Pane}};

const FIELDS: &[(&str, &str)] = &[
    ("minimum", "Min"),
    ("q1", "Q1"),
    ("median", "Median"),
    ("q3", "Q3"),
    ("maximum", "Max"),
];

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.main(kw! { datapath: "boxplot", padding: "12px 20px" });
    let mut row = pane.formlet(kw! { col_min_width: "20rem", gap: "12px" });
    let mut frame = row.frameGrid(kw! { storepath: ".rows", rowMode: "values", height: "420px" });
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "group", name: "Group", width: "25%" });
    for &(code, caption) in FIELDS {
        columns.column(kw! {
            field: code, name: caption, width: "15%", dtype: "L", edit: true,
        });
    }

    let mut plot = row.div(kw! { height: "420px" });
    plot.chartBoxplot(kw! {
        engine: "echarts", captionField: "group", min: "minimum", q1: "q1",
        median: "median", q3: "q3", max: "maximum", storepath: ".rows", rowMode: "values",
        seriesOptions: "^.options", height: "100%", min_width: 0,
    });
    page
}
