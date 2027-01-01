use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.main(kw! {datapath: "paired", padding: "12px 20px"});
    pane.p(kw! {})
        .set_text("Move over either plot and compare the two readings at second 6.");
    pane.dataFormula(kw! {result_path: ".choices", formula: "'run:' + first + ',separate:' + second",
        first: "Linked::[en]", second: "Separate::[en]", _init: true});
    let mut controls = pane.formlet(kw! {columns: 1});
    controls.filteringSelect(kw! {lbl: "Cursor tracking", value: "^.peer.syncKey", values: "^.choices", validate_notnull: true});
    pane.chartView(kw!{engine: "uplot", chartType: "line", storepath: ".rows", rowMode: "values", captionField: "second", valueFields: "speed", seriesOptions: "^.styles", engineOptions: "^.options", height: "230px", width: "100%"});
    pane.chartView(kw!{engine: "uplot", chartType: "line", storepath: ".rows", rowMode: "values", captionField: "second", valueFields: "power", seriesOptions: "^.styles", engineOptions: "^.peer", height: "230px", width: "100%"});
    page
}
