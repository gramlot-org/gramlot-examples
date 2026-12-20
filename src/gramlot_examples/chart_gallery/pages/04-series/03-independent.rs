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
    let mut controls = pane.formlet(kw! {columns: 1});
    let mut choice =
        controls.select(kw! {lbl: "Probe time column", value: "^.options.xFields.probe"});
    choice
        .option(kw! {value: "probeSecond"})
        .set_text("Probe clock");
    choice
        .option(kw! {value: "second"})
        .set_text("Reference clock");
    pane.chartView(kw!{engine: "uplot", chartType: "line", storepath: ".rows", rowMode: "values", captionField: "second", valueFields: "reference,probe", seriesOptions: "^.styles", engineOptions: "^.options", height: "340px", width: "100%"});
    page
}
