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

    let mut pads = levels.formlet(kw! {columns: 2, col_min_width: "8rem", max_width: "24rem"});
    pads.slider2d(kw! {id: "plane", lbl: "2D slider", point: "^.point", curve: "quadratic", min: -30, max: 30, step: 0.1, disabled: "^.locked"});
    pads.slider2d(kw! {id: "stick", lbl: "Joystick", point: "^.stick", variant: "joystick", min: -4, max: 4, step: 0.1, returnSpeed: "^.speed", returnEasing: "^.easing", disabled: "^.locked"});
    pads.span(kw! {mask: "X: {}%"}).set_text("^.point.x");
    pads.span(kw! {mask: "X: {}"}).set_text("^.stick.x");
    pads.span(kw! {mask: "Y: {}%"}).set_text("^.point.y");
    pads.span(kw! {mask: "Y: {}"}).set_text("^.stick.y");
    levels.dataFormula(kw! {result_path: ".curves", formula: "'linear:' + linear + ',ease-in:' + easeIn + ',ease-out:' + easeOut + ',ease-in-out:' + easeInOut", linear: "Linear::[en]", easeIn: "Ease in::[en]", easeOut: "Ease out::[en]", easeInOut: "Ease in and out::[en]", _init: true});
    let mut settings = levels.formlet(kw! {columns: 1, lbl_position: "L", max_width: "22rem"});
    settings.horizontalSlider(kw! {lbl: "Return speed", value: "^.speed", min: 1, max: 16, default: 8, step: 1, thin: true, live: true, showValue: true, width: "min(100%, 10rem)"});
    settings.filteringSelect(kw! {lbl: "Return curve", value: "^.easing", default: "ease-out", values: "^.curves", width: "min(100%, 12rem)", validate_notnull: true});
    root
}
