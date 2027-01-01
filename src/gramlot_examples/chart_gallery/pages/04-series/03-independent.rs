use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.main(kw! {datapath: "clocks", padding: "12px 20px"});
    pane.p(kw! {}).set_text(
        "Switch the time column for the probe and watch its peak move between seconds 4 and 6.",
    );
    pane.dataFormula(kw! {result_path: ".choices", formula: "'probeSecond:' + first + ',second:' + second",
        first: "Probe clock::[en]", second: "Reference clock::[en]", _init: true});
    let mut controls = pane.formlet(kw! {columns: 1});
    controls.filteringSelect(kw! {lbl: "Probe time column", value: "^.options.xFields.probe", values: "^.choices", validate_notnull: true});
    pane.chartView(kw!{engine: "uplot", chartType: "line", storepath: ".rows", rowMode: "values", captionField: "second", valueFields: "reference,probe", seriesOptions: "^.styles", engineOptions: "^.options", height: "340px", width: "100%"});
    page
}
