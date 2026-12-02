use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut div_node = page.div(kw! { class: "example-page stack", datapath: "look" });
    let mut div = div_node.formlet(kw! { col_min_width: "22rem" });
    let mut controls = div.formlet(kw! { class: "card" });
    controls.checkbox(kw! { label: "visible", id: "show", value: "^.show" });
    controls.checkbox(kw! { label: "hidden", id: "hide", value: "^.hide" });
    controls.colorpicker(kw! { lbl: "Text color", id: "color", value: "^.color" });
    controls.colorpicker(kw! { lbl: "Background color", id: "background", value: "^.background" });
    controls.filteringSelect(kw! { lbl: "Class", values: "card,card status status--success,card status status--warning", id: "tone", value: "^.tone" });
    controls.filteringSelect(kw! { lbl: "Font size", values: "1rem,1.5rem,2rem", id: "size", value: "^.size" });
    controls.filteringSelect(kw! { lbl: "Corners (rounded)", values: "0,8px,24px", id: "radius", value: "^.radius" });
    controls.textbox(kw! { lbl: "Style", default: "border: 4px dashed #ffc400", id: "style", value: "^.style" });
    let mut div_node_4 = div.div(kw! { class: "stack" });
    div_node_4
        .div(kw! {
            default_rounded: "8px", default_font_size: "1.5rem", default_class: "card",
            default_background_color: "#456bc4", default_color: "#ffffff",
            default_hidden: false, default_visible: true, id: "box", class: "^.tone",
            style: "^.style", color: "^.color", background_color: "^.background",
            font_size: "^.size", rounded: "^.radius", padding: "1rem", visible: "^.show",
            hidden: "^.hide",
        })
        .set_text("A styled box");
    div_node_4
        .p(kw! { class: "muted" })
        .set_text("This line follows the box.");
    page
}
