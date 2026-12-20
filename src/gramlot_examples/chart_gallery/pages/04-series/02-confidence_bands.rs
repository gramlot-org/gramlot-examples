use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.main(kw! {datapath: "interval", padding: "12px 20px"});
    pane.p(kw! {}).set_text(
        "Compare the interval at steps 2 and 7. Turn off the shading to see the two bounds.",
    );
    let mut controls = pane.formlet(kw! {columns: 1});
    let mut choice =
        controls.select(kw! {lbl: "Interval shading", value: "^.options.bands.range.fill"});
    choice.option(kw! {value: "#15877c40"}).set_text("Shaded");
    choice
        .option(kw! {value: "transparent"})
        .set_text("Outline only");
    pane.chartView(kw!{engine: "uplot", chartType: "line", storepath: ".rows", rowMode: "values", captionField: "step", valueFields: "upper,lower,estimate", seriesOptions: "^.styles", engineOptions: "^.options", height: "340px", width: "100%"});
    page
}
