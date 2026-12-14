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
    let mut facts = pane.formlet(kw! { columns: 3, col_min_width: "12rem" });
    for (label, key) in [
        ("Hook trace", "trace"),
        ("Data ticks", "ticks"),
        ("Lookup", "lookup"),
    ] {
        facts.div(kw! { lbl: label, id: key }).set_text(format!("^.{}", key));
    }
    let mut observed =
        pane.groupBox(kw! { lbl: "Observed branch", nodeId: "observed", id: "observed" });
    observed.p(kw! { id: "branch-ticks" }).set_text("^.ticks");
    observed.dataController(kw! { func: "record", stage: "init", _init: true });
    observed.dataController(kw! { func: "record", stage: "built", _onBuilt: true });
    observed.dataController(kw! { func: "record", stage: "start", _onStart: true });
    observed.dataController(kw! { func: "tick", _timing: 1, _onStart: true });
    page
}
