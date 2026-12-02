use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main = page.main(kw! { datapath: "maker", class: "color-maker" });
    let mut div_node = page_main.menu(kw! { presentation: "bar", class: "maker-header" });
    let mut button_group = div_node.menuline(kw! { group: true });
    let mut button = button_group.button(kw! {
        aria_label: "Open color palette", title: "Open color palette",
        action: "this.SET('.paletteOpen', true)",
    });
    let mut svg = button.svg(kw! {
        viewBox: "0 0 24 24", width: 22, height: 22, fill: "none",
        stroke: "currentColor", stroke_width: 1.7,
    });
    svg.path(kw! {
        d: "M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.6-3.2 1.5 1.5 0 0 1 1.2-2.4H18a4 4 0 0 0 4-4C22 7 17.5 3 12 3Z",
    });
    svg.circle(kw! { cx: 7, cy: 9, r: 1, fill: "currentColor", stroke: "none" });
    svg.circle(kw! { cx: 10, cy: 6, r: 1, fill: "currentColor", stroke: "none" });
    svg.circle(kw! { cx: 15, cy: 7, r: 1, fill: "currentColor", stroke: "none" });
    let mut preview =
        page_main.section(kw! { class: "maker-stage", aria_label: "Live color preview" });
    preview
        .span(kw! { class: "maker-kicker" })
        .set_text("LIVE PREVIEW");
    let mut div_node_2 = preview
        .div(kw! { class: "maker-shadow", style: "^.shadow.rgb:box-shadow: 0 20px 48px -12px {}" });
    let mut article = div_node_2.article(kw! {
        class: "maker-poster", background_color: "^.background.rgb", color: "^.ink.rgb",
    });
    article
        .span(kw! { class: "maker-kicker" })
        .set_text("COLOR STUDIES / 01");
    article
        .h2(kw! {})
        .set_text("A little color.\nA different mood.");
    article
        .p(kw! {})
        .set_text("Background, type and shadow — composed by you.");
    article
        .div(kw! { class: "maker-specimen", aria_hidden: "true" })
        .set_text("Aa");
    let mut palette = page_main.floatingPane(kw! {
        title: "Color palette", open: "^.paletteOpen", width: "320px", height: "550px",
        resizable: false, collapsible: false,
    });
    let mut frame = palette.framePane(kw! { node_label: "frame" });
    let mut content_pane = frame.contentPane(
        kw! { region: "top", node_label: "top", display: "flex", flex_direction: "column" },
    );
    let mut div_node_3 = content_pane.menu(kw! {
        presentation: "bar", class: "maker-palette-bar", selected: "^.selected",
        default_selected: "background",
    });
    div_node_3.menuline(kw! { group: true })
        .span(kw! { mask: "Selected: {}" })
        .set_text("^.selected");
    div_node_3.menuline(kw! { group: true }).button(kw! {
        action: "for (const channel of ['red', 'green', 'blue']) this.SET('.' + this.GET('.selected') + '.' + channel, Math.floor(Math.random() * 256));",
    }).set_text("Random");
    let mut center = frame.contentPane(kw! { region: "center", node_label: "center" });
    let mut div_4 = center.div(kw! { class: "maker-controls" });
    for (name, title, rgb) in [
        ("background", "Background", [242, 184, 110]),
        ("ink", "Text", [49, 47, 78]),
        ("shadow", "Shadow", [117, 79, 131]),
    ] {
        let mut panel = div_4.section(kw! {
            panel: name, tabindex: 0, aria_label: title,
            class: "^.selected:='maker-panel' + ({} === {panel} ? ' maker-selected' : '')",
            connect_onclick: "this.SET('.selected', this.getAttr('panel'))",
            connect_onfocusin: "this.SET('.selected', this.getAttr('panel'))",
        });
        let mut color = panel.div(kw! { datapath: format!(".{name}") });
        let mut heading = color.div(kw! { class: "maker-panel-heading" });
        heading.h2(kw! {}).set_text(title);
        heading.span(kw! { class: "maker-swatch", background_color: "^.rgb", aria_hidden: "true" });
        let mut fields = color.formlet(kw! { columns: "minmax(0, 1fr) auto", lbl_position: "L", lbl_width: "3rem" });
        for ((channel, label), initial) in [("red","Red"), ("green","Green"), ("blue","Blue")].into_iter().zip(rgb) {
            fields.horizontalSlider(kw! { value: format!("^.{channel}"), lbl: label, min: 0, max: 255, step: 1, live: true, default: initial });
            fields.span(kw! { class: "maker-value" }).set_text(format!("^.{channel}"));
        }
        color.dataFormula(kw! {
            result_path: ".rgb", formula: "'rgb(' + red + ', ' + green + ', ' + blue + ')'",
            red: "^.red", green: "^.green", blue: "^.blue", _init: true,
        });
        color.code(kw! { class: "maker-code" }).set_text("^.rgb");
    }
    page
}
