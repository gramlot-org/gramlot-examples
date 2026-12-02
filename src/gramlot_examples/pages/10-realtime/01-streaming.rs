use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main = page.main(
        kw! { datapath: "stream", max_width: "1400px", margin: "20px auto", padding: "16px" },
    );
    page_main.h1(kw! {}).set_text("Sine waves in streaming");
    page_main.p(kw! {}).set_text("600 samples per curve. Change the update rate, pause, or compare engines using the chart settings.");
    let mut bar = page_main.menu(kw! { presentation: "bar" });
    let mut rate = bar.menuline(kw! { group: true });
    let mut select = rate.select(kw! {
        value: "^.rate", default: "30", lbl: "Updates / second", lbl_position: "L",
        id: "stream-rate", width: "80px",
    });
    for (label, value) in [("2", "2"), ("10", "10"), ("30", "30"), ("60", "60")] {
        select.option(kw! { value: value }).set_text(label);
    }
    bar.menuline(kw! { caption: "Pause / resume", id: "stream-toggle", action: "this.SET('.running',!this.GET('.running'))" });
    bar.menuline(kw! { caption: "Reset", id: "stream-reset", action: "reset" });
    let mut readings = bar.menuline(kw! { group: true });
    readings.span(kw! { mask: "Observed updates/s: {}", id: "stream-observed" })
        .set_text("^.measuredRate");
    readings.span(kw! { mask: "New samples: {}", id: "stream-samples" })
        .set_text("^.sample");
    page_main.chartPane(kw! {
        storepath: ".rows", configpath: ".config", rowMode: "attributes",
        id: "stream-pane", height: "600px",
    });
    page_main.dataFormula(kw! {
        result_path: ".interval", formula: "running ? 1 / Number(rate) : 0",
        running: "^.running", rate: "^.rate", _init: true,
    });
    page_main
        .dataController(kw! { func: "restartMeasurement", rate: "^.rate", running: "^.running" });
    page_main.dataController(kw! { func: "tick", _timing: "^.interval" });
    page_main.p(kw! {}).set_text("Samples are simulated in the browser and delivered through the normal CollectionStore. The observed rate measures timer updates, not rendered frames. No WebSocket or special streaming buffer is used.");
    page_main.p(kw! {}).set_text("Pause to inspect and zoom. Resuming follows the newest data; changing the rate keeps the last 600 samples.");
    page
}
