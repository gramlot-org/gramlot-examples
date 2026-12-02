use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};

pub fn main() -> Vec<El> {
    let mut root = Vec::new();
    let mut levels = root.contentPane(kw! {datapath: "sliders"});
    let mut options = levels.details(kw! {});
    options.summary(kw! {}).set_text("Options");
    let mut controls =
        options.formlet(kw! {columns: 2, col_min_width: "10rem", max_width: "32rem"});
    controls
        .checkbox(kw! {id: "live", value: "^.live", label: "Update while dragging", default: true});
    controls
        .checkbox(kw! {id: "locked", value: "^.locked", label: "Disable sliders", default: false});
    controls.checkbox(kw! {id: "thin", value: "^.thin", label: "Thin track", default: false});
    controls.checkbox(
        kw! {id: "showValue", value: "^.showValue", label: "Show value on thumb", default: true},
    );

    let mut fields = levels.formlet(kw! {columns: 2, col_min_width: "8rem", max_width: "32rem"});
    fields.horizontalSlider(kw! {id: "level", value: "^.level", lbl: "Horizontal level", min: 0, max: 100, step: 5, live: "^.live", disabled: "^.locked", thin: "^.thin", showValue: "^.showValue", default: 50});
    fields.verticalSlider(kw! {id: "level-copy", value: "^.level", lbl: "Vertical level", min: 0, max: 100, step: 5, live: "^.live", disabled: "^.locked", thin: "^.thin", showValue: "^.showValue"});
    levels.p(kw! {id: "level-value", mask: "Level: {}"})
        .set_text("^.level");
    root
}
