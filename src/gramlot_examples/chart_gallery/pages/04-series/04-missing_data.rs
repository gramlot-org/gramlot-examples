use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.main(kw! {datapath: "gaps", padding: "12px 20px"});
    pane.p(kw! {}).set_text(
        "Two readings are missing at seconds 4 and 5. Compare the line with and without a bridge.",
    );
    let mut controls = pane.formlet(kw! {columns: 1});
    controls.checkbox(kw! {lbl: "Bridge missing readings", value: "^.styles.signal.spanGaps"});
    pane.chartView(kw!{engine: "uplot", chartType: "line", storepath: ".rows", rowMode: "values", captionField: "second", valueFields: "signal", seriesOptions: "^.styles", height: "340px", width: "100%"});
    page
}
