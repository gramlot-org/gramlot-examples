use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
#[path = "../../gallery/catalog.rs"]
mod catalog;
use catalog::{url, CATALOG};
use gramlot_rust_server::bag::{Bag, BagNode};
use serde_json::json;

pub fn main() -> Vec<El> {
    let demos: Vec<_> = CATALOG
        .families
        .iter()
        .flat_map(|f| {
            f.examples
                .iter()
                .filter(|l| l.key != "l08")
                .map(move |l| (f, l))
        })
        .collect();
    let first = demos[0].1;
    let urls: Bag = demos
        .iter()
        .map(|(f, l)| BagNode::new(&l.key, json!(url(f, l))))
        .collect();
    let titles: Bag = demos
        .iter()
        .map(|(_, l)| BagNode::new(&l.key, json!(l.title)))
        .collect();
    let keys: Vec<_> = demos.iter().map(|(_, l)| &l.key).collect();
    let last = demos.len() as i64 - 1;

    let mut page_node = Vec::new();
    let mut page = page_node.main(kw! { class: "example-page stack", datapath: "stackDemo" });
    page.dataSetter(kw! { destination_path: ".active", value: first.key.as_str() });
    page.dataSetter(kw! { destination_path: ".activeCaption", value: first.title.as_str() });
    page.dataSetter(kw! { destination_path: ".urls", value: urls });
    page.dataSetter(kw! { destination_path: ".titles", value: titles });
    page.dataController(kw! {
        script: "const demo = keys[panel]; this.SET('.opened.' + demo, this.GET('.urls.' + demo)); this.SET('.active', demo); this.SET('.activeCaption', this.GET('.titles.' + demo));",
        panel: "^.panel", keys: json!(keys), _delay: 350,
        _onStart: true,
    });
    page.p(kw! {}).set_text(format!("Use the slider to choose among {} demos. Pause briefly to open your choice in the single central view.",demos.len()));
    let mut border = page.borderContainer(kw! {
        id: "carousel-layout", height: "min(76vh, 680px)", min_height: "320px",
        rounded: 6, border: "1px solid var(--gramlot-border-control, #aaa)",
    });
    let mut controls = border.contentPane(kw! {
        region: "top", height: "76px", padding: "6px 12px",
        border_bottom: "1px solid var(--gramlot-border, #ccc)",
        background: "var(--gramlot-surface-subtle, #eef1f5)",
    });
    controls
        .strong(kw! { id: "stack-active-title", display: "block", margin_bottom: "4px" })
        .set_text("^.activeCaption");
    controls.horizontalSlider(kw! {
        id: "stack-panel", value: "^.panel", default: 0,
        lbl: format!("Demo index (0–{last})"), lbl_position: "L", min: 0.0, max: last,
        step: 1.0, live: true, width: "100%", min_width: 0,
    });
    let mut content_pane =
        border.contentPane(kw! { region: "center", background: "var(--gramlot-surface, #fff)" });
    let mut stack = content_pane
        .stackContainer(kw! { id: "stack-full", selectedPage: "^.active", height: "100%" });
    for (_, l) in demos.iter() {
        let mut content_pane_2 = stack.contentPane(kw! { pageName: l.key.as_str() });
        content_pane_2.iframe(kw! {
            id: format!("live-{}", l.key), src: format!("^.opened.{}", l.key),
            title: l.title.as_str(), width: "100%", height: "100%", border: 0, display: "block",
        });
    }
    page_node
}
