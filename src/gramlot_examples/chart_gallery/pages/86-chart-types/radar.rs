use gramlot_rust_server::{kw, recipe::{El, Pane}};

const CRITERIA: &[(&str, &str)] = &[
    ("speed", "Speed"),
    ("battery", "Battery"),
    ("camera", "Camera"),
    ("screen", "Screen"),
    ("price", "Value for money"),
];

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.main(kw! { datapath: "radar", padding: "12px 20px" });
    let mut row = pane.formlet(kw! { col_min_width: "20rem", gap: "12px" });
    let mut frame = row.frameGrid(kw! { storepath: ".rows", rowMode: "values", height: "420px" });
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "product", name: "Product", width: "22%" });
    for &(code, caption) in CRITERIA {
        columns.column(kw! {
            field: code, name: caption, width: "15.6%", dtype: "L", edit: true,
        });
    }

    let mut plot = row.div(kw! { height: "420px" });
    let measures = CRITERIA.iter().map(|&(code, _)| code).collect::<Vec<_>>().join(",");
    plot.chartRadar(kw! {
        engine: "echarts", captionField: "product", storepath: ".rows", rowMode: "values",
        seriesOptions: "^.options", measures: measures, height: "100%", min_width: 0,
    });
    page
}
