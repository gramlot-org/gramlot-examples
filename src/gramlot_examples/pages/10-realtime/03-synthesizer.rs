// A polyphonic synthesizer: Page in Rust, Logic in 03-synthesizer.js beside it.
use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};

const NOTE_NAMES: [&str; 12] = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const WHITE_WIDTH: i64 = 40;
const WHITE_HEIGHT: i64 = 200;
const BLACK_WIDTH: i64 = 24;
const BLACK_HEIGHT: i64 = 125;
const LAYERS: [&str; 3] = ["osc1", "osc2", "osc3"];
/// The waveform choices: value, caption and the SVG path of one icon, drawn on a 24x24 grid.
const WAVEFORMS: [(&str, &str, &str); 4] = [
    ("sine", "Sine", "M2 12 C5 2 8 2 12 12 C16 22 19 22 22 12"),
    ("triangle", "Triangle", "M2 12 L7 4 L17 20 L22 12"),
    ("sawtooth", "Saw", "M2 18 L12 6 L12 18 L22 6 L22 18"),
    ("square", "Square", "M2 18 L2 6 L12 6 L12 18 L22 18 L22 6"),
];

/// An image asset URL with one waveform path; the toolbar paints it with icon_color.
/// The encoding keeps the characters JavaScript encodeURIComponent keeps, so the URL matches waveIcon.
fn wave_icon(path: &str) -> String {
    let svg = format!(
        r##"<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="{path}" fill="none" stroke="#000" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>"##
    );
    let mut url = String::from("data:image/svg+xml,");
    for byte in svg.bytes() {
        if byte.is_ascii_alphanumeric() || b"-_.!~*'()".contains(&byte) {
            url.push(byte as char);
        } else {
            url.push_str(&format!("%{byte:02X}"));
        }
    }
    url
}

/// Three octaves, C3 to C6 before the Octave transpose. Each key writes the note and its intensity
/// under `keyboard`. The intensity is 1 at the top of the key and 127 at its bottom edge.
/// Every held note sounds: `keyboard.held` holds one node for each note, with its intensity.
/// The mouse, the computer keys and Hold mode write it. The sound under `keyboard.synth` mixes three
/// oscillator layers, edited in the Sound drawer and saved as named presets. The Scope drawer shows
/// the waveform, harmonics and Lissajous figure of the output.
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut border = page.borderContainer(kw! {
        height: "100vh", design: "sidebar", datapath: "keyboard", class: "synth-frame",
    });
    sounds_drawer(&mut border.contentPane(kw! {
        region: "left", width: 220, splitter: true, minSize: 160, maxSize: 360,
        drawer: true, drawer_label: "Sounds", class: "sounds-drawer",
    }));
    sound_drawer(&mut border.contentPane(kw! {
        region: "right", width: 340, splitter: true, minSize: 280, maxSize: 520,
        drawer: "close", drawer_label: "Sound", class: "sound-drawer",
    }));
    scope_drawer(&mut border.contentPane(kw! {
        region: "bottom", height: 250, splitter: true, minSize: 180, maxSize: 480,
        drawer: "close", drawer_label: "Scope", class: "scope-drawer", datapath: ".scope",
    }));
    let mut stage = border.contentPane(kw! {
        region: "center", class: "stage", tabindex: 0,
        // The handlers only call the shared Logic (in 03-synthesizer.js), the same for the three languages.
        connect_onkeydown: "gramlot.logic.computerKey(this, event, true)",
        connect_onkeyup: "gramlot.logic.computerKey(this, event, false)",
    });
    let mut pane = stage.div(kw! { class: "synth" });
    {
        let mut header = pane.header(kw! { class: "synth-header" });
        header.h1(kw! {}).set_text("Gramlot Synth");
        display(&mut header.formlet(kw! { columns: 5, class: "display" }));
    }
    controls(&mut pane.div(kw! { class: "panel" }));
    keyboard(&mut pane.div(kw! { class: "keybed" }), 48, 3);
    pane.p(kw! { class: "keys-hint" }).set_text("Shift: hold · Z/X: octave");
    pane.dataController(kw! {
        func: "syncVoices", held: "^.held", transpose: "=.transpose", layers: "=.synth.layers",
        attack: "=.synth.attack", release: "=.synth.release",
        cutoff: "=.synth.cutoff", resonance: "=.synth.resonance", volume: "=.synth.volume",
        vibratoRate: "=.synth.vibratoRate", vibratoDepth: "=.synth.vibratoDepth", balance: "=.synth.balance",
    });
    pane.dataController(kw! {
        func: "updateSynth", cutoff: "^.synth.cutoff", resonance: "^.synth.resonance",
        volume: "^.synth.volume",
        vibratoRate: "^.synth.vibratoRate", vibratoDepth: "^.synth.vibratoDepth", balance: "^.synth.balance",
    });
    pane.dataController(kw! { func: "listPresets", _onStart: true });
    pane.dataController(kw! { func: "selectSound", selection: "^.librarySelection" });
    pane.dataController(kw! { func: "releaseAll", hold: "^.hold", held: "=.held" });
    page
}

/// The current preset, the last note, its MIDI number, its intensity and the Hold state (Shift).
fn display(readouts: &mut impl Pane) {
    readouts.div(kw! { lbl: "Sound", id: "sound" }).set_text("^.preset");
    readouts.div(kw! { lbl: "Note", id: "note" }).set_text("^.note");
    readouts.div(kw! { lbl: "MIDI", id: "midi" }).set_text("^.midi");
    readouts.div(kw! { lbl: "Intensity", id: "intensity" }).set_text("^.intensity");
    readouts.dataFormula(kw! {
        result_path: ".holdText", formula: "hold ? 'ON' : '–'", hold: "^.hold", _init: true,
    });
    readouts.div(kw! { lbl: "Hold", id: "hold" }).set_text("^.holdText");
}

/// The sound library: factory sounds and the ones saved in this browser, with a search field.
fn sounds_drawer(drawer: &mut impl Pane) {
    drawer.h2(kw! { class: "drawer-title" }).set_text("Sounds");
    drawer.textbox(kw! {
        value: "^.soundSearch", placeholder: "Search", variant: "search", id: "sound-search", width: "100%", live: true,
    });
    drawer.tree(kw! {
        storepath: ".library", selectedPath: "^.librarySelection", labelAttribute: "caption",
        hideValues: true, searchText: "^.soundSearch", selectedLabelClass: "chosen-sound",
        id: "sound-library",
    });
}

/// Keys, envelope, filter, vibrato and output, one module for each stage of the sound.
fn controls(panel: &mut impl Pane) {
    module(panel, "Keys", 1, |keys| {
        keys.knob(kw! {
            value: "^.velocity", default: 100.0, min: 1.0, max: 127.0, step: 1.0, lbl: "Key velocity",
            lbl_position: "BC", showValue: true, live: true,
        });
        keys.knob(kw! {
            value: "^.transpose", default: 0.0, min: -2.0, max: 2.0, step: 1.0, lbl: "Octave",
            lbl_position: "BC", showValue: true, live: true,
        });
    });
    let mut synth = panel.div(kw! { datapath: ".synth", class: "modules" });
    module(&mut synth, "Envelope", 1, |envelope| {
        envelope.knob(kw! {
            value: "^.attack", default: 10.0, min: 0.0, max: 2000.0, step: 10.0, lbl: "Attack ms",
            lbl_position: "BC", showValue: true, live: true,
        });
        envelope.knob(kw! {
            value: "^.release", default: 400.0, min: 0.0, max: 3000.0, step: 10.0, lbl: "Release ms",
            lbl_position: "BC", showValue: true, live: true,
        });
    });
    module(&mut synth, "Filter", 1, |filter| {
        filter.knob(kw! {
            value: "^.cutoff", default: 2000.0, min: 100.0, max: 12000.0, step: 50.0, lbl: "Cutoff Hz",
            lbl_position: "BC", showValue: true, live: true,
        });
        filter.knob(kw! {
            value: "^.resonance", default: 1.0, min: 0.1, max: 20.0, step: 0.1, lbl: "Resonance",
            lbl_position: "BC", showValue: true, live: true,
        });
    });
    module(&mut synth, "Vibrato", 1, |vibrato| {
        vibrato.knob(kw! {
            value: "^.vibratoRate", default: 5.0, min: 0.5, max: 12.0, step: 0.5, lbl: "Rate Hz",
            lbl_position: "BC", showValue: true, live: true,
        });
        vibrato.knob(kw! {
            value: "^.vibratoDepth", default: 0.0, min: 0.0, max: 100.0, step: 1.0, lbl: "Depth ¢",
            lbl_position: "BC", showValue: true, live: true,
        });
    });
    module(&mut synth, "Output", 1, |output| {
        output.knob(kw! {
            value: "^.volume", default: 70.0, min: 0.0, max: 100.0, step: 1.0, lbl: "Volume",
            lbl_position: "BC", showValue: true, live: true,
        });
        output.knob(kw! {
            value: "^.balance", default: 0.0, min: -100.0, max: 100.0, step: 1.0, lbl: "Balance",
            lbl_position: "BC", showValue: true, live: true,
        });
    });
}

/// A titled panel section with a formlet of `columns` knobs.
/// `knobs` fills the formlet: a Rust child borrows its parent, so the formlet cannot be returned.
fn module(parent: &mut impl Pane, title: &str, columns: i64,
          knobs: impl FnOnce(&mut gramlot_rust_server::recipe::Child)) {
    let mut section = parent.section(kw! { class: "module" });
    section.h2(kw! {}).set_text(title);
    knobs(&mut section.formlet(kw! { columns: columns, class: "knobs" }));
}

/// The oscillator layers of the sound and the command that saves it under a name.
fn sound_drawer(drawer: &mut impl Pane) {
    drawer.h2(kw! { class: "drawer-title" }).set_text("Sound design");
    for (index, layer_name) in LAYERS.iter().enumerate() {
        let datapath = format!(".synth.layers.{layer_name}");
        layer(&mut drawer.section(kw! { class: "layer", datapath: datapath }), index as i64 + 1);
    }
    let mut save = drawer.section(kw! { class: "layer" });
    save.h3(kw! {}).set_text("Save sound");
    save.formlet(kw! { columns: 1 })
        .textbox(kw! { value: "^.presetName", lbl: "Name", id: "preset-name", width: "100%" });
    let mut button = save.button(kw! { id: "save-preset", disabled: "^.presetName:={} ? false : true" });
    button.set_text("Save");
    button.dataController(kw! { func: "savePreset", name: "=.presetName", sound: "=.synth" });
}

/// One oscillator: on/off, waveform, octave, detune and level.
fn layer(section: &mut impl Pane, number: i64) {
    {
        let mut head = section.div(kw! { class: "layer-head" });
        head.h3(kw! {}).set_text(format!("Oscillator {number}"));
        head.checkbox(kw! {
            value: "^.on", default: number == 1, mode: "switch", aria_label: format!("Oscillator {number} on"),
        });
    }
    {
        // A toolbar of waveform icons: the checked command shows the theme selection background.
        let mut waves = section.menu(kw! {
            presentation: "bar", labelPosition: "tooltip", icon_size: 28, icon_color: "#ff8a1f",
            aria_label: "Waveform", class: "waveforms", width: "100%",
        });
        for (index, (value, caption, path)) in WAVEFORMS.into_iter().enumerate() {
            // Flexible spacers between the icons spread them over the whole width.
            if index > 0 {
                waves.spacer(kw! { flex: 1.0 });
            }
            waves.menuline(kw! {
                caption: caption, icon: wave_icon(path), checked: format!("^.waveform:={{}} === '{value}'"),
                action: format!("this.SET('.waveform', '{value}')"),
            });
        }
    }
    let mut knobs = section.formlet(kw! { columns: 3, class: "knobs" });
    knobs.knob(kw! {
        value: "^.octave", default: 0.0, min: -2.0, max: 2.0, step: 1.0, lbl: "Octave",
        lbl_position: "BC", showValue: true, live: true,
    });
    knobs.knob(kw! {
        value: "^.detune", default: 0.0, min: -50.0, max: 50.0, step: 1.0, lbl: "Detune ¢",
        lbl_position: "BC", showValue: true, live: true,
    });
    knobs.knob(kw! {
        value: "^.level", default: 70.0, min: 0.0, max: 100.0, step: 1.0, lbl: "Level",
        lbl_position: "BC", showValue: true, live: true,
    });
}

/// The waveform and harmonics charts of the output, with the chartView of the microphone example.
fn scope_drawer(drawer: &mut impl Pane) {
    let mut scopes = drawer.div(kw! { class: "scopes" });
    signal_chart(&mut scopes.section(kw! { class: "scope", datapath: ".waveform" }),
                 "Waveform", "milliseconds", "amplitude", -1.0, 1.0, "line");
    signal_chart(&mut scopes.section(kw! { class: "scope", datapath: ".harmonics" }),
                 "Harmonics", "harmonic", "level", 0.0, 1.0, "bar");
    lissajous(&mut scopes.section(kw! { class: "scope", datapath: ".lissajous" }));
}

/// The output against itself a quarter period later: a sine draws a circle, other waveforms their own figure.
/// The polyline reads its points from `.points`, written by the Logic.
fn lissajous(pane: &mut impl Pane) {
    pane.h2(kw! {}).set_text("Lissajous");
    let mut plot = pane.svg(kw! {
        viewBox: "-1.1 -1.1 2.2 2.2", class: "lissajous-plot", role: "img", aria_label: "Lissajous figure",
    });
    plot.line(kw! { x1: -1, y1: 0, x2: 1, y2: 0, class: "lissajous-axis" });
    plot.line(kw! { x1: 0, y1: -1, x2: 0, y2: 1, class: "lissajous-axis" });
    plot.polyline(kw! { points: "^.points", class: "lissajous-trace" });
}

/// A chart of `.samples`: a line for the waveform, bars for the harmonics.
/// The shared Data file sets `.options` and the initial waveform `.step`.
fn signal_chart(pane: &mut impl Pane, title: &str, coordinate: &str, measure: &str, minimum: f64, maximum: f64,
                chart_type: &str) {
    pane.h2(kw! {}).set_text(title);
    // uPlot draws lines only: the harmonic bars use ECharts.
    let mut chart = pane.chartView(kw! {
        storepath: ".samples", rowMode: "samples", engine: if chart_type == "bar" { "echarts" } else { "uplot" },
        chartType: chart_type, captionField: coordinate, valueFields: measure,
        sampleMin: minimum, sampleMax: maximum, seriesOptions: "^.options", legend: false, axes: false, height: "160px",
    });
    if chart_type == "bar" {
        chart.set_attrs(kw! { sampleStart: 1.0, sampleStep: 1.0 });
    } else {
        chart.set_attrs(kw! { sampleStart: 0.0, sampleStep: "^.step" });
    }
}

/// Draws `octaves` octaves plus a final C, starting at the MIDI note `first`.
/// `data-midi` and `.held` name the screen key; the sounding pitch adds the Octave transpose.
fn keyboard(pane: &mut impl Pane, first: i64, octaves: i64) {
    let white_count = octaves * 7 + 1;
    // The C labels follow the Octave transpose: one formula for each label, declared on the keybed.
    let mut c_labels = Vec::new();
    {
        let mut drawing = pane.svg(kw! {
            viewBox: format!("0 0 {} {}", white_count * WHITE_WIDTH, WHITE_HEIGHT),
            class: "keyboard", role: "img", aria_label: "Keyboard",
            connect_onpointerdown: "gramlot.logic.keyboardPress(this, event)",
            connect_onpointermove: "gramlot.logic.keyboardGlide(this, event)",
            connect_onpointerup: "gramlot.logic.keyboardRelease(this)",
            connect_onpointerleave: "gramlot.logic.keyboardRelease(this)",
        });
        {
            let mut defs = drawing.defs(kw! {});
            {
                let mut white = defs.linearGradient(kw! { id: "white-key", x1: 0, y1: 0, x2: 0, y2: 1 });
                white.stop(kw! { offset: "0%", stop_color: "#f4f4f0" });
                white.stop(kw! { offset: "88%", stop_color: "#ffffff" });
                white.stop(kw! { offset: "100%", stop_color: "#d8d8d2" });
            }
            let mut black = defs.linearGradient(kw! { id: "black-key", x1: 0, y1: 0, x2: 0, y2: 1 });
            black.stop(kw! { offset: "0%", stop_color: "#1a1a1a" });
            black.stop(kw! { offset: "85%", stop_color: "#3a3a3a" });
            black.stop(kw! { offset: "100%", stop_color: "#111111" });
        }
        // JS keyboard() fills `whites` and `blacks` in one loop. A Rust child borrows its parent,
        // so the two groups cannot be open together: one loop per group, whites first.
        let mut x = 0;
        {
            let mut whites = drawing.g(kw! { class: "whites" });
            for midi in first..=first + octaves * 12 {
                let name = format!("{}{}", NOTE_NAMES[(midi % 12) as usize], midi / 12 - 1);
                if name.contains('#') {
                    continue;
                }
                whites.rect(kw! {
                    id: format!("key-{name}"),
                    class: format!("^.held.n{midi}:={{}} ? 'key white on' : 'key white'"),
                    data_midi: midi, x: x + 1, y: -4, width: WHITE_WIDTH - 2, height: WHITE_HEIGHT, rx: 5,
                });
                if name.starts_with('C') {
                    let octave = midi / 12 - 1;
                    c_labels.push(octave);
                    whites.text(kw! {
                        class: "key-label", x: x + WHITE_WIDTH / 2, y: WHITE_HEIGHT - 14, text_anchor: "middle",
                    })
                    .set_text(format!("^.labels.c{octave}"));
                }
                x += WHITE_WIDTH;
            }
        }
        x = 0;
        let mut blacks = drawing.g(kw! { class: "blacks" });
        for midi in first..=first + octaves * 12 {
            let name = format!("{}{}", NOTE_NAMES[(midi % 12) as usize], midi / 12 - 1);
            if !name.contains('#') {
                x += WHITE_WIDTH;
                continue;
            }
            blacks.rect(kw! {
                id: format!("key-{name}"),
                class: format!("^.held.n{midi}:={{}} ? 'key black on' : 'key black'"),
                data_midi: midi, x: x - BLACK_WIDTH / 2, y: -4, width: BLACK_WIDTH, height: BLACK_HEIGHT, rx: 3,
            });
        }
    }
    for octave in c_labels {
        pane.dataFormula(kw! {
            result_path: format!(".labels.c{octave}"), formula: format!("'C' + ({octave} + (transpose ?? 0))"),
            transpose: "^.transpose", _init: true,
        });
    }
}
