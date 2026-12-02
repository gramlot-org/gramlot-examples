use gramlot_rust_server::{kw, recipe::{El, Pane}};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.main(kw! { datapath: "sankey", padding: "12px 20px" });
    let mut row = pane.formlet(kw! { col_min_width: "20rem", gap: "12px" });
    let mut frame = row.frameGrid(kw! { storepath: ".rows", rowMode: "values", height: "420px" });
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "source", name: "From", width: "34%", edit: true });
    columns.column(kw! { field: "target", name: "To", width: "34%", edit: true });
    columns.column(kw! {
        field: "amount", name: "Amount", width: "32%", dtype: "L", edit: true,
    });

    let mut plot = row.div(kw! { height: "420px" });
    plot.chartSankey(kw! {
        engine: "echarts", captionField: "source", secondCaptionField: "target",
        measure: "amount", storepath: ".rows", rowMode: "values",
        seriesOptions: "^.options", height: "100%", min_width: 0,
    });
    page
}
