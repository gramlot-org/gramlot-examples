use gramlot_rust_server::{kw, recipe::{El, Pane}};

const AXES: &[(&str, &str)] = &[
    ("power", "Power (hp)"),
    ("weight", "Weight (kg)"),
    ("accel", "0-100 km/h (s)"),
    ("mpg", "Consumption (l/100 km)"),
    ("price", "Price (k)"),
];

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.main(kw! { datapath: "parallel", padding: "12px 20px" });
    let mut plot = pane.div(kw! { height: "360px", margin_bottom: "12px" });
    let measures = AXES.iter().map(|&(code, _)| code).collect::<Vec<_>>().join(",");
    plot.chartParallel(kw! {
        engine: "echarts", captionField: "car", storepath: ".rows", rowMode: "values",
        seriesOptions: "^.options", measures: measures, height: "100%", min_width: 0,
    });

    let mut frame = pane.frameGrid(kw! { storepath: ".rows", rowMode: "values", height: "260px" });
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "car", name: "Car", width: "16%" });
    for &(code, caption) in AXES {
        columns.column(kw! {
            field: code, name: caption, width: "16.8%",
            dtype: if matches!(code, "accel" | "mpg") { "R" } else { "L" }, edit: true,
        });
    }
    page
}
