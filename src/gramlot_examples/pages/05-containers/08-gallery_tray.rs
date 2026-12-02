use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
#[path = "../../gallery/catalog.rs"]
mod catalog;
use catalog::{url, Lesson, CATALOG};
use gramlot_rust_server::bag::{Bag, BagNode};
use serde_json::json;
fn available(l: &Lesson) -> bool {
    !matches!(l.key.as_str(), "l08" | "gallery-tray")
}
pub fn main() -> Vec<El> {
    let examples: Bag = CATALOG
        .families
        .iter()
        .flat_map(|f| {
            f.examples.iter().filter(|l| available(l)).map(move |l| {
                BagNode::new(
                    &l.key,
                    Bag::from([
                        BagNode::new("title", json!(l.title)),
                        BagNode::new("url", json!(url(f, l))),
                    ]),
                )
            })
        })
        .collect();

    let mut page_node = Vec::new();
    let mut page = page_node.main(kw! {
        datapath: "galleryTray", class: "example-page stack", padding: "12px",
        max_width: "none", width: "100%",
    });
    page.dataSetter(kw! { destination_path: ".examples", value: examples });
    let mut frame = page.framePane(kw! {
        height: "max(660px, calc(100dvh - 100px))",
        border: "1px solid var(--gramlot-border)", border_radius: "8px",
    });
    let mut content_pane = frame.contentPane(
        kw! { region: "top", node_label: "top", display: "flex", flex_direction: "column" },
    );
    let mut bar = content_pane.menu(kw! {
        presentation: "bar", height: "42px",
        border_bottom: "1px solid var(--gramlot-border)",
    });
    let mut tools = bar
        .contentPane(kw! { display: "flex", align_items: "center", gap: "8px", padding: "0 8px" });
    let mut picker = tools.select(kw! {
        id: "tray-example", value: "^.choice", default: "", lbl: "Example",
        width: "min(440px, 55vw)",
    });
    picker
        .option(kw! { value: "" })
        .set_text("Choose an example…");
    for f in CATALOG.families.iter() {
        let mut optgroup = picker.optgroup(kw! { label: f.title.as_str() });
        for l in f.examples.iter().filter(|l| available(l)) {
            optgroup
                .option(kw! { value: l.key.as_str() })
                .set_text(&l.title);
        }
    }
    let mut button = tools.button(kw! { id: "tray-add", disabled: "^.choice:=!{}" });
    button.set_text("Add");
    button.dataController(kw! { func: "addExample" });
    bar.spacer(kw! { flex: 1.0 });
    let mut content_pane_2 = bar.contentPane(kw! {});
    content_pane_2
        .span(kw! { mask: "{} cards", padding: "0 10px" })
        .set_text("^.count");
    let mut content_pane_3 =
        frame.contentPane(kw! { region: "center", node_label: "center", overflow: "auto" });
    content_pane_3.trayPane(kw! {
        nodeId: "galleryTray", id: "gallery-tray", storepath: ".layout",
        min_width: "1100px", height: "100%", min_height: "700px",
        background: "var(--gramlot-surface-subtle)",
    });
    page.dataFormula(kw! {
        result_path: ".count", formula: "layout.getNodes().length", layout: "^.layout",
        _init: true,
    });
    page_node
}
