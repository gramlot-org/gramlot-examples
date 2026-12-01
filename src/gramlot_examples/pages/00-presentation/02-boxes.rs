use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut form = page.formlet(kw! { datapath: "boxes", columns: 1, max_width: "30rem" });
    form.radioButtonText(kw! { lbl: "Width", value: "^.width", cols: 2,
    values: "16rem:Narrow,26rem:Wide" });
    form.radioButtonText(kw! { lbl: "Padding", value: "^.padding", cols: 2,
    values: "4px:Compact,16px:Roomy" });
    form.radioButtonText(kw! { lbl: "Surface", value: "^.surface", cols: 2,
    values: "var(--gramlot-surface-subtle):Subtle,var(--gramlot-selected):Selected" });
    let mut summary = form.div(
        kw! { lbl: "Dispatch note", box_width: "^.width", box_max_width: "100%",
        box_padding: "^.padding", box_background: "^.surface" },
    );
    summary.p(kw! {}).set_text("Delivery instructions");
    summary
        .p(kw! {})
        .set_text("Leave the parcel at the service desk beside the main entrance.");
    page
}
