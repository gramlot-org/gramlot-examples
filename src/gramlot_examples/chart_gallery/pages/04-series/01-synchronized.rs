use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.main(kw! {datapath: "paired", padding: "12px 20px"});
    pane.p(kw! {})
        .set_text("Move over either plot and compare the two readings at second 6.");
    let mut controls = pane.formlet(kw! {columns: 1});
    let mut choice = controls.select(kw! {lbl: "Cursor tracking", value: "^.peer.syncKey"});
    choice.option(kw! {value: "run"}).set_text("Linked");
    choice.option(kw! {value: "separate"}).set_text("Separate");
    pane.chartView(kw!{engine: "uplot", chartType: "line", storepath: ".rows", rowMode: "values", captionField: "second", valueFields: "speed", seriesOptions: "^.styles", engineOptions: "^.options", height: "230px", width: "100%"});
    pane.chartView(kw!{engine: "uplot", chartType: "line", storepath: ".rows", rowMode: "values", captionField: "second", valueFields: "power", seriesOptions: "^.styles", engineOptions: "^.peer", height: "230px", width: "100%"});
    page
}
