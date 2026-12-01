use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main = page
        .main(kw! { datapath: "audio", max_width: "1400px", margin: "16px auto", padding: "16px" });
    page_main
        .h1(kw! {})
        .set_text("Microphone · waveform and spectrum");
    page_main.p(kw! {}).set_text("Local Web Audio analysis. Press Play to request microphone access. No recording, speaker playback, server upload or WebSocket audio transmission.");
    let mut menu = page_main.menu(kw! {
        presentation: "bar", aria_label: "Audio controls", labelPosition: "tooltip",
        icon_size: 20.0, padding: "4px 8px",
    });
    menu.menuline(kw! {
        caption: "Play", tooltip: "Start microphone",
        icon: "play",
        disabled: "^.running", action: "this.SET('.running', true)",
    });
    menu.menuline(kw! {
        caption: "Stop", tooltip: "Stop microphone",
        icon: "stop",
        disabled: "^.running:={} === false", action: "this.SET('.running', false)",
    });
    let mut menuline = menu.menuline(kw! { group: true, gap: "8px" });
    let mut div = menuline.div(kw! { datapath: ".fftSize" });
    div.dataFormula(kw! {
        result_path: ".value", formula: "Number(choice)", choice: "^.choice",
        _init: true,
    });
    let mut select =
        div.select(kw! { value: "^.choice", default: "1024", lbl: "FFT size", width: "100px" });
    for (label, value) in [
        ("256", "256"),
        ("512", "512"),
        ("1024", "1024"),
        ("2048", "2048"),
        ("4096", "4096"),
        ("8192", "8192"),
    ] {
        select.option(kw! { value: value }).set_text(label);
    }
    let mut div_node = menuline.div(kw! { datapath: ".frameRate" });
    div_node.dataFormula(kw! {
        result_path: ".value", formula: "Number(choice)", choice: "^.choice",
        _init: true,
    });
    let mut select_2 = div_node
        .select(kw! { value: "^.choice", default: "20", lbl: "Updates / second", width: "100px" });
    for (label, value) in [("5", "5"), ("10", "10"), ("20", "20"), ("30", "30")] {
        select_2.option(kw! { value: value }).set_text(label);
    }
    menu.spacer(kw! { flex: 1.0 });
    let mut menuline_node = menu.menuline(kw! { group: true, gap: "8px" });
    menuline_node
        .span(kw! { id: "audio-status" })
        .set_text("^.status");
    menuline_node
        .span(kw! { mask: "Sample rate: {} Hz" })
        .set_text("^.sampleRate");
    page_main.div(kw! { role: "alert" }).set_text("^.error");
    page_main.dataFormula(kw! {
        result_path: ".waveform.step", formula: "rate ? 1000 / rate : 1",
        rate: "^.sampleRate", _init: true,
    });
    page_main.dataFormula(kw! {
        result_path: ".spectrum.step", formula: "rate ? rate / size : 1",
        rate: "^.sampleRate", size: "^.fftSize.value", _init: true,
    });
    let mut section = page_main.section(kw! { datapath: ".waveform" });
    section.h3(kw! {}).set_text("Waveform");
    section.chartView(kw! {
        storepath: ".samples", rowMode: "samples", engine: "uplot", chartType: "line",
        captionField: "milliseconds", valueFields: "amplitude", sampleStep: "^.step",
        sampleMin: -1.0, sampleMax: 1.0, seriesOptions: "^.options", height: "300px",
    });
    let mut section_2 = page_main.section(kw! { datapath: ".spectrum" });
    section_2.h3(kw! {}).set_text("Spectrum");
    section_2.chartView(kw! {
        storepath: ".samples", rowMode: "samples", engine: "uplot", chartType: "line",
        captionField: "frequency", valueFields: "decibels", sampleStep: "^.step",
        sampleMin: -100.0, sampleMax: 0.0, seriesOptions: "^.options", height: "300px",
    });
    page_main.audioAnalyser(kw! {
        running: "^.running", fftSize: "^.fftSize.value", frameRate: "^.frameRate.value",
        minimumDb: "^.minimumDb", spectrum: "^.spectrum.samples",
        waveform: "^.waveform.samples", sampleRate: "^.sampleRate", status: "^.status",
        error: "^.error",
    });
    page_main.p(kw! {}).set_text("The spectrum floor is −100 dB. These are digital levels, not calibrated sound pressure (dB SPL). Browser microphone processing may affect the signal. FFT size controls frequency resolution; update rate controls display refresh. Stop or close the page to release the microphone.");
    page
}
