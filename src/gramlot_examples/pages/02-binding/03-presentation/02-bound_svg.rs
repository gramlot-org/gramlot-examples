use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack", datapath: "drawing" });
    let mut work = pane.formlet(kw! { col_min_width: "22rem" });
    let mut controls = work.formlet(kw! { class: "card" });
    controls.horizontalSlider(kw! { lbl: "Radius", min: 5, max: 80, live: true, default: 40, id: "radius", value: "^.radius" });
    controls.colorpicker(kw! { lbl: "Circle fill", default: "#ffc400", id: "fill", value: "^.fill" });
    controls.horizontalSlider(kw! { lbl: "Bar width", min: 10, max: 260, live: true, default: 160, id: "width", value: "^.width" });
    controls.colorpicker(kw! { lbl: "Bar fill", default: "#456bc4", id: "bar", value: "^.bar" });
    let mut figure = work.figure(kw! { class: "card" });
    let mut art = figure.svg(kw! {
        viewBox: "0 0 480 200", role: "img", aria_label: "A circle and a bar",
        class: "example-art",
    });
    art.circle(kw! { cx: 100, cy: 100, r: "^.radius", fill: "^.fill", id: "circle" });
    art.rect(kw! {
        x: 200, y: 80, height: 40, rx: 6, width: "^.width", fill: "^.bar",
        id: "bar-shape",
    });
    art.text(kw! {
        x: 100, y: 190, text_anchor: "middle", fill: "currentColor", id: "radius-label",
    })
    .set_text("^.radius");
    figure
        .figcaption(kw! {})
        .set_text("The circle and the bar read their geometry and paint from the Data.");
    page
}
