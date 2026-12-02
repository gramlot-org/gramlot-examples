use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut svg = page.svg(kw! {
        viewBox: "0 0 200 100", width: "300", role: "img",
        aria_label: "A circle and a rectangle",
    });
    svg.circle(kw! { cx: 50, cy: 50, r: 30, fill: "red" });
    svg.rect(kw! { x: 110, y: 20, width: 60, height: 60, fill: "navy" });
    page
}
