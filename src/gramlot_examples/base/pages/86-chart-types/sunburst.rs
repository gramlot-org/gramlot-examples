use gramlot_rust_server::{kw, recipe::{El, Pane}};

#[path = "../../chart_branch_editor.rs"]
mod chart_branch_editor;

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.main(kw! { datapath: "sunburst", padding: "12px 20px" });
    let mut row = pane.formlet(kw! { col_min_width: "20rem", gap: "12px" });
    chart_branch_editor::branch_editor(&mut row);

    let mut plot = row.div(kw! { height: "460px" });
    plot.chartSunburst(kw! {
        engine: "echarts", captionField: "name", measure: "amount", storepath: ".budget",
        rowMode: "attributes", seriesOptions: "^.options", height: "100%", min_width: 0,
    });
    page
}
