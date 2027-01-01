use gramlot_rust_server::{kw, recipe::{El, Pane}};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.main(kw! { datapath: "diagnosis", padding: "12px 20px" });
    // A choice code cannot be empty: `none` stands for the empty string. Null stays null, and the field is blank.
    pane.dataFormula(kw! {
        result_path: ".closeValues", formula: "'close:' + close + '|volume:' + volume + '|none:' + none",
        close: "Close::[en/finance]", volume: "Volume::[en/finance]", none: "None::[en]", _init: true,
    });
    pane.dataFormula(kw! { result_path: ".closeChoice", formula: "close === '' ? 'none' : close", close: "^.close", _init: true });
    pane.dataFormula(kw! { result_path: ".close", formula: "choice === 'none' ? '' : choice", choice: "^.closeChoice" });
    pane.dataFormula(kw! {
        result_path: ".measuresValues", formula: "'open,close:' + both + '|volume:' + volume + '|none:' + none",
        both: "Open and close::[en]", volume: "Volume::[en/finance]", none: "None::[en]", _init: true,
    });
    pane.dataFormula(kw! { result_path: ".measuresChoice", formula: "measures === '' ? 'none' : measures", measures: "^.measures", _init: true });
    pane.dataFormula(kw! { result_path: ".measures", formula: "choice === 'none' ? '' : choice", choice: "^.measuresChoice" });
    let mut controls = pane.formlet(kw! { col_min_width: "12rem", gap: "12px", margin_bottom: "12px" });
    controls.filteringSelect(kw! {
        id: "diagnosis-close", lbl: "Close column", value: "^.closeChoice",
        values: "^.closeValues", separator: "|", validate_notnull: true,
    });
    controls.filteringSelect(kw! {
        id: "diagnosis-measures", lbl: "Bar measures", value: "^.measuresChoice",
        values: "^.measuresValues", separator: "|", validate_notnull: true,
    });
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
