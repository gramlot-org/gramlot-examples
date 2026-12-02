use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack", datapath: "lifecycle" });
    let mut actions = pane.menu(kw! { presentation: "bar" });
    for (label, method) in [
        ("Freeze", "freeze"),
        ("Thaw", "thaw"),
        ("Inspect Source and DOM", "inspect"),
        ("Remove branch", "remove"),
    ] {
        actions.menuline(kw! { caption: label, id: method, action: method });
    }
    for (label, key) in [
        ("Hook trace", "trace"),
        ("Data ticks", "ticks"),
        ("Lookup", "lookup"),
    ] {
        pane.h2(kw! {}).set_text(label);
        pane.p(kw! { id: key }).set_text(format!("^.{}", key));
    }
    let mut observed =
        pane.section(kw! { nodeId: "observed", id: "observed", class: "card stack" });
    observed.h2(kw! {}).set_text("Observed branch");
    observed.p(kw! { id: "branch-ticks" }).set_text("^.ticks");
    observed.dataController(kw! { func: "record", stage: "init", _init: true });
    observed.dataController(kw! { func: "record", stage: "built", _onBuilt: true });
    observed.dataController(kw! { func: "record", stage: "start", _onStart: true });
    observed.dataController(kw! { func: "tick", _timing: 1, _onStart: true });
    page
}
