use gramlot_rust_server::{kw, recipe::{El, Pane}};

const THRESHOLDS: &str = "65:#e6a23c,85:#c23531";

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.main(kw! { datapath: "gauges", padding: "12px 20px" });
    let mut form = pane.formlet(kw! { class: "card stack", width: "100%", max_width: "32rem" });
    form.horizontalSlider(kw! {
        id: "value", value: "^.value", lbl: "Value", min: "^.min", max: "^.max", step: 1,
        live: true, default: 62,
    });
    form.filteringSelect(kw! {
        id: "presentation", value: "^.presentation", lbl: "Presentation",
        values: "needle,ring,arc", default: "needle",
    });
    form.numberTextBox(kw! { id: "min", value: "^.min", lbl: "Min", dtype: "L", default: 0 });
    form.numberTextBox(kw! {
        id: "max", value: "^.max", lbl: "Max", dtype: "L", default: 100,
    });
    form.textbox(kw! {
        id: "thresholds", value: "^.thresholds", lbl: "Thresholds", default: THRESHOLDS,
    });
    form.textbox(kw! { id: "mask", value: "^.mask", lbl: "Mask", default: "{} %" });
    form.p(kw! { mask: "Value in Data: {}" }).set_text("^.value");

    let mut row = pane.formlet(kw! { class: "gauge-row", col_min_width: "220px", gap: "12px", margin_top: "12px" });
    for (presentation, caption) in [("needle", "Needle"), ("ring", "Ring"), ("arc", "Arc")] {
        let mut cell = row.div(kw! { height: "240px" });
        cell.gauge(kw! {
            min: "^.min", max: "^.max", mask: "^.mask", thresholds: "^.thresholds",
            presentation: presentation, caption: caption,
        }).set_text("^.value");
    }

    let mut cpu = pane.div(kw! { margin_top: "12px", max_width: "32rem" });
    cpu.horizontalSlider(kw! {
        id: "cpu", value: "^.cpu?percent", lbl: "CPU attribute", min: 0, max: 100,
        step: 1, live: true,
    });
    let mut cell = cpu.div(kw! { height: "240px" });
    cell.gauge(kw! {
        mask: "{} %", thresholds: "^.thresholds", presentation: "^.presentation",
        caption: "CPU (attribute form)",
    }).set_text("^.cpu?percent");
    page
}
