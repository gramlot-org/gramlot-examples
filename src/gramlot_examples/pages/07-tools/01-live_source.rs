use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main = page.main(kw! { node_label: "main_content", class: "example-page stack" });
    page_main
        .h1(kw! { node_label: "heading" })
        .set_text("Editable heading");
    let mut workspace = page_main.section(kw! { node_label: "work", class: "card stack" });
    workspace.h2(kw! {}).set_text("Build a list live");
    let mut div = workspace.menu(kw! { presentation: "bar" });
    for (caption, action) in [
        ("Add item", "this.builder.wrapSource(this.builder.source.getNode('main.main_content.work.items')).li('A new item', {class: 'card'})"),
        ("Remove last", "const items = this.builder.source.getItem('main.main_content.work.items'); const last = items.getNodes().at(-1); if (last) items.popNode(last.label)"),
        ("Clear list", "this.builder.source.getItem('main.main_content.work.items').clear()"),
        ("Change heading", "this.builder.source.getNode('main.main_content.heading').setValue('Source is alive!')"),
    ] {
        div.menuline(kw! { caption: caption, action: action });
    }
    let mut ul = workspace.ul(kw! { node_label: "items", class: "live-items" });
    ul.li(kw! { class: "card" }).set_text("Explore the Source");
    ul.li(kw! { class: "card" }).set_text("Try a live change");
    let mut motion = page_main.section(kw! { node_label: "motion", class: "card stack" });
    motion.h2(kw! {}).set_text("An animated Source attribute");
    motion.dataController(kw! { func: "animate", _timing: 0.05 });
    let mut svg = motion.svg(kw! {
        node_label: "scene", viewBox: "0 0 320 100", role: "img",
        aria_label: "A circle moving from side to side",
    });
    svg.line(kw! {
        x1: 30, y1: 50, x2: 290, y2: 50, stroke: "var(--gramlot-action)",
        stroke_width: 2,
    });
    svg.circle(kw! { node_label: "ball", cx: 160, cy: 50, r: 16, fill: "var(--gramlot-action)" });
    let mut div_2 = motion.menu(kw! { presentation: "bar" });
    div_2.menuline(kw! { caption: "Change ball color", action: "this.builder.source.getNode('main.main_content.motion.scene.ball').setAttr({fill: 'var(--gramlot-warning)'})" });
    div_2.menuline(kw! { caption: "Remove animation", action: "this.builder.source.getItem('main.main_content').popNode('motion')" });
    page
}
