use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack", datapath: "methods" });
    let mut actions = pane.menu(kw! { presentation: "bar" });
    for (label, key, script) in [
        (
            "SET: add 1",
            "set",
            "this.SET('.value', this.GET('.value') + 1)",
        ),
        (
            "PUT: add 10 silently",
            "put",
            "this.PUT('.value', this.GET('.value') + 10)",
        ),
        ("FIRE 'now'", "fire", "this.FIRE('.ping', 'now')"),
        (
            "FIRE_AFTER 'later', 1 s",
            "fire-after",
            "this.FIRE_AFTER('.ping', 'later', 1000)",
        ),
    ] {
        actions.menuline(kw! { caption: label, action: script, id: key });
    }
    let mut result = pane.section(kw! { class: "card stack" });
    let mut facts = result.formlet(kw! { columns: 2, col_min_width: "12rem" });
    for (label, pointer, key) in [
        ("value (^.value)", "^.value", "value"),
        ("Changes notified", "^.notified", "notified"),
        ("Pings received", "^.pings", "pings"),
        ("Last ping", "^.last", "last"),
    ] {
        facts.div(kw! { lbl: label, id: key }).set_text(pointer);
    }
    result
        .button(kw! { action: "this.SET('.read', this.GET('.value'))", id: "get" })
        .set_text("GET value");
    result
        .p(kw! { id: "read", class: "muted" })
        .set_text("^.read");
    pane.dataController(kw! {
        script: "this.SET('.notified', notified + 1)", value: "^.value",
        notified: "=.notified",
    });
    pane.dataController(kw! {
        script: "this.SET('.pings', pings + 1); this.SET('.last', ping)", ping: "^.ping",
        pings: "=.pings",
    });
    page
}
