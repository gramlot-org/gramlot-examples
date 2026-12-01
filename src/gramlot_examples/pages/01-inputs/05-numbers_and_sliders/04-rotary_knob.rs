use gramlot_rust_server::{kw, recipe::{El, Pane}};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut form = page.formlet(kw! { datapath:"level", columns:2, col_min_width:"9rem", max_width:"32rem" });
    form.checkbox(kw! { lbl:"Slider style", label:"Thin track", value:"^.thin", default:true });
    form.checkbox(kw! { lbl:"Readout", label:"Show value", value:"^.showValue", default:true });
    form.knob(kw! { lbl:"Dial", value:"^.amount", default:2.5, min:0, max:5, step:0.25, live:true, showValue:"^.showValue" });
    form.horizontalSlider(kw! { lbl:"Level", value:"^.amount", min:0, max:5, step:0.25, live:true, showValue:"^.showValue", thin:"^.thin" });
    page
}
