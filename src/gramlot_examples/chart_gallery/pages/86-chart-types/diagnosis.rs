use gramlot_rust_server::{kw, recipe::{El, Pane}};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.main(kw! { datapath: "diagnosis", padding: "12px 20px" });
    let mut controls = pane.formlet(kw! { col_min_width: "12rem", gap: "12px", margin_bottom: "12px" });
    let mut close = controls.select(kw! { id: "diagnosis-close", lbl: "Close column", value: "^.close" });
    for (value, caption) in [("close", "Close"), ("volume", "Volume"), ("", "None")] {
        close.option(kw! { value: value }).set_text(caption);
    }
    let mut measures = controls.select(kw! { id: "diagnosis-measures", lbl: "Bar measures", value: "^.measures" });
    for (value, caption) in [("open,close", "Open and close"), ("volume", "Volume"), ("", "None")] {
        measures.option(kw! { value: value }).set_text(caption);
    }
    let mut row = pane.formlet(kw! { col_min_width: "20rem", gap: "12px" });
    let mut candles = row.div(kw! { height: "340px" });
    candles.chartCandlestick(kw! {
        engine: "echarts", captionField: "day", open: "open", high: "high", low: "low",
        close: "^.close", storepath: ".rows", rowMode: "values",
        seriesOptions: "^.options", height: "100%", min_width: 0,
    });
    let mut bars = row.div(kw! { height: "340px" });
    bars.chartBar(kw! {
        engine: "echarts", captionField: "day", measures: "^.measures",
        storepath: ".rows", rowMode: "values", seriesOptions: "^.options", height: "100%",
        min_width: 0,
    });
    page
}
