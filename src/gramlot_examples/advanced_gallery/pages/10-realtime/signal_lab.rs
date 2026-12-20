use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};

fn choice(parent: &mut impl Pane, label: &str, path: &str, options: &[(&str, &str)]) {
    let mut select = parent.select(kw! {lbl:label,value:path});
    for &(key, caption) in options {
        select.option(kw! {value:key}).set_text(caption);
    }
}
fn plot(pane: &mut impl Pane, result: bool) {
    let mut chart=pane.chartView(kw!{engine:"uplot",chartType:"line",rowMode:"samples",storepath:".samples",
        captionField:"seconds",valueFields:"level",sampleStep:"^lab.step",seriesOptions:"^.styles",
        engineOptions:"^lab.cursor",legend:false,width:"100%",height:if result {"190px"} else {"150px"}});
    if !result {
        chart.set_attrs(kw! {sampleMin:-1.5,sampleMax:1.5});
    }
}
fn generator(pane: &mut impl Pane, name: &str, seed: i32) {
    let mut header = pane.div(kw! {class:"lab-head"});
    let mut caption = header.div(kw! {});
    caption.h2(kw! {}).set_text(format!("Signal {name}"));
    caption
        .span(kw! {class:"lab-reading"})
        .set_text("^.summary");
    choice(
        &mut header,
        "Waveform",
        "^.params.wave",
        &[
            ("sine", "Sine"),
            ("square", "Square"),
            ("triangle", "Triangle"),
            ("saw", "Sawtooth"),
        ],
    );
    pane.dataFormula(kw! {result_path:".summary",func:"reading",params:"^.params",_init:true});
    let mut knobs = pane.formlet(kw! {columns:2,class:"lab-knobs"});
    for (label, path, max, step) in [
        ("Frequency (Hz)", "^.params.frequency", 16., 1.),
        ("Amplitude", "^.params.amplitude", 1., 0.05),
        ("Phase (°)", "^.params.phase", 360., 15.),
        ("Noise", "^.params.noise", 0.5, 0.05),
    ] {
        knobs.horizontalSlider(
            kw! {lbl:label,value:path,min:0,max:max,step:step,live:true,showValue:true},
        );
    }
    pane.dataFormula(kw!{result_path:".samples",func:"waveSamples",params:"^.params",seed:seed,rate:"^lab.mix.rate",offset:"^lab.offset",_init:true});
    plot(pane, false);
}
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut lab = page.main(kw! {datapath:"lab",class:"signal-lab"});
    lab.h1(kw! {}).set_text("Interactive signal laboratory");
    lab.p(kw! {}).set_text(
        "Mix up to four signals. Move across a plot to compare the same instant on every trace.",
    );
    let mut bar = lab.formlet(kw! {col_min_width:"8rem",class:"lab-bar"});
    choice(
        &mut bar,
        "Generators",
        "^.mix.count",
        &[
            ("1", "A"),
            ("2", "A and B"),
            ("3", "A to C"),
            ("4", "A to D"),
        ],
    );
    choice(
        &mut bar,
        "Operation",
        "^.mix.operation",
        &[
            ("sum", "Sum"),
            ("difference", "Subtract from A"),
            ("product", "Multiply"),
            ("mean", "Average"),
        ],
    );
    choice(
        &mut bar,
        "Samples / s",
        "^.mix.rate",
        &[("64", "64"), ("128", "128"), ("256", "256"), ("512", "512")],
    );
    bar.checkbox(kw! {value:"^.running",lbl:"Time",label:"Animate"});
    lab.dataFormula(
        kw! {result_path:".step",formula:"1 / Number(rate)",rate:"^.mix.rate",_init:true},
    );
    lab.dataFormula(
        kw! {result_path:".interval",formula:"running ? 0.1 : 0",running:"^.running",_init:true},
    );
    lab.dataController(kw!{script:"this.SET('.offset', (offset + 1) % 100)",offset:"=.offset",_timing:"^.interval"});
    let mut sources = lab.div(kw! {class:"lab-sources"});
    for (index, name) in ["A", "B", "C", "D"].iter().enumerate() {
        let mut pane=sources.section(kw!{datapath:format!(".{}",name.to_lowercase()),class:"lab-card",hidden:format!("^lab.mix.count:={{}} <= {index}")});
        generator(&mut pane, name, index as i32 + 1);
    }
    lab.dataFormula(kw!{result_path:".result.samples",func:"mixSamples",operation:"^.mix.operation",count:"^.mix.count",a:"^.a.samples",b:"^.b.samples",c:"^.c.samples",d:"^.d.samples",_init:true});
    let mut result = lab.section(kw! {datapath:".result",class:"lab-card lab-result"});
    let mut heading = result.div(kw! {class:"lab-head"});
    heading.h2(kw! {}).set_text("Mixed signal");
    heading
        .span(kw! {mask:"Peak  {}",class:"lab-peak"})
        .set_text("^.peak");
    result.dataFormula(kw! {result_path:".peak",func:"peak",samples:"^.samples",_init:true});
    plot(&mut result, true);
    let mut presets = lab.div(kw! {class:"lab-presets"});
    choice(
        &mut presets,
        "Preset",
        "^.slot",
        &[("1", "Slot 1"), ("2", "Slot 2"), ("3", "Slot 3")],
    );
    presets.button(kw! {fire:".save"}).set_text("Save");
    presets.button(kw! {fire:".restore"}).set_text("Restore");
    presets.span(kw! {role:"status"}).set_text("^.message");
    lab.dataController(kw! {func:"saveSignal",_fired:"^.save",slot:"=.slot"});
    lab.dataController(kw! {func:"restoreSignal",_fired:"^.restore",slot:"=.slot"});
    page
}
