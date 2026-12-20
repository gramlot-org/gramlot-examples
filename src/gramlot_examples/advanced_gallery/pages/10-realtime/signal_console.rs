use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.main(kw! {datapath:"lab",padding:"12px"});
    pane.h1(kw! {}).set_text("Signal remote control");
    pane.p(kw!{}).set_text("Drive the lab below. Its own controls still work. The console sends changes in one direction and reads back the mixed peak.");
    let mut bar = pane.formlet(kw! {col_min_width:"9rem"});
    bar.horizontalSlider(kw!{lbl:"A frequency (Hz)",value:"^.a.params.frequency",min:0,max:16,step:1,showValue:true,live:true});
    bar.horizontalSlider(kw!{lbl:"B phase (°)",value:"^.b.params.phase",min:0,max:360,step:15,showValue:true,live:true});
    let mut mode = bar.select(kw! {lbl:"Operation",value:"^.mix.operation"});
    for (key, label) in [
        ("sum", "Sum"),
        ("difference", "Subtract from A"),
        ("product", "Multiply"),
        ("mean", "Average"),
    ] {
        mode.option(kw! {value:key}).set_text(label);
    }
    bar.checkbox(kw! {value:"^.running",lbl:"Time",label:"Animate"});
    pane.p(kw! {mask:"Peak reported by the lab  {}",role:"status"})
        .set_text("^.readback");
    pane.iframe(kw!{id:"instrument",src:"./signal_lab",title:"Interactive signal laboratory",copy_paths:"lab.a.params.frequency,lab.b.params.phase,lab.mix.operation,lab.running",width:"100%",height:"860px",border:"0"});
    pane.dataSubscriber(
        kw! {destination_path:".readback",ext_path:"lab.result.peak",iframe:"instrument"},
    );
    page
}
