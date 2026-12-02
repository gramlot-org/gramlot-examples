use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack", datapath: "shapes" });
    let mut work = pane.formlet(kw! { col_min_width: "22rem" });
    let mut controls = work.formlet(kw! { class: "card" });
    controls.horizontalSlider(kw! { lbl: "Rectangle width", min: 20, max: 95, live: true, id: "width", value: "^.width" });
    controls.horizontalSlider(kw! { lbl: "Circle radius", min: 10, max: 45, live: true, id: "radius", value: "^.radius" });
    controls.horizontalSlider(kw! { lbl: "Ellipse height", min: 10, max: 45, live: true, id: "ry", value: "^.ry" });
    controls.horizontalSlider(kw! { lbl: "Stroke width", min: 1, max: 14, live: true, id: "stroke", value: "^.stroke" });
    controls.colorpicker(kw! { lbl: "Triangle color", default: "#456bc4", id: "triangle", value: "^.triangle" });
    controls.textbox(kw! { lbl: "Label", default: "rectangle · circle · ellipse · line · polyline · polygon", id: "label", live: true, value: "^.label" });
    let mut figure = work.figure(kw! { class: "card" });
    let mut art = figure.svg(kw! {
        viewBox: "0 0 480 200", role: "img", aria_labelledby: "shapes-title",
        class: "example-art",
    });
    art.title(kw! { id: "shapes-title" })
        .set_text("Six geometric shapes");
    art.rect(kw! {
        x: 15, y: 20, width: "^.width", height: 75, rx: 14,
        fill: "var(--gramlot-action)", id: "rect", default_width: 95,
    });
    art.circle(kw! {
        cx: 172, cy: 58, r: "^.radius", fill: "var(--gramlot-warning)", id: "circle",
        default_r: 38,
    });
    art.ellipse(kw! {
        cx: 263, cy: 58, rx: 26, ry: "^.ry", fill: "var(--gramlot-selected)",
        stroke: "var(--gramlot-action)", stroke_width: 2, id: "ellipse", default_ry: 38,
    });
    art.line(kw! {
        x1: 294, y1: 20, x2: 315, y2: 98, stroke: "currentColor",
        stroke_width: "^.stroke", stroke_linecap: "round", default_stroke_width: 7,
    });
    art.polyline(kw! {
        points: "325,95 345,25 365,70 385,25 405,95", fill: "none",
        stroke: "var(--gramlot-success)", stroke_width: "^.stroke",
        stroke_linejoin: "round", id: "polyline",
    });
    art.polygon(kw! { points: "430,95 450,20 470,95", fill: "^.triangle", id: "polygon" });
    art.text(kw! { x: 18, y: 150, fill: "currentColor", font_size: 17, id: "caption" })
        .set_text("^.label");
    figure
        .figcaption(kw! {})
        .set_text("The shape attributes are pointers into the Data.");
    page
}
