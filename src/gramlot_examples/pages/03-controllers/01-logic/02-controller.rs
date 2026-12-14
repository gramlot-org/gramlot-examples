use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack", datapath: "demo" });
    let mut triggers = pane.div(kw! { class: "grid controller-triggers" });
    value_changes(&mut triggers);
    fired_events(&mut triggers);
    delayed_search(&mut triggers);
    timed_updates(&mut triggers);
    path_filters(&mut pane);
    page
}

fn value_changes(parent: &mut impl Pane) {
    let mut check = parent.section(kw! { class: "card stack" });
    check.h2(kw! {}).set_text("React to a value");
    check.textbox(kw! { lbl: "Name", value: "^.name", live: true, id: "name" });
    check
        .p(kw! { id: "warning", class: "status status--warning", visible: "^.invalid" })
        .set_text("The name is empty");
    check.dataController(
        kw! { script: "this.SET('.invalid', !name.trim())", name: "^.name", _init: true },
    );
}

fn fired_events(parent: &mut impl Pane) {
    let mut fired = parent.section(kw! { class: "card stack" });
    fired.h2(kw! {}).set_text("React to a fired path");
    fired
        .button(kw! { fire: ".request", id: "request" })
        .set_text("Send a request");
    fired.p(kw! { id: "requests" }).set_text("^.requests");
    fired.dataController(kw! {
        script: "this.SET('.requests', requests + 1)", _fired: "^.request",
        requests: "=.requests",
    });
}

fn delayed_search(parent: &mut impl Pane) {
    let mut delayed = parent.section(kw! { class: "card stack" });
    delayed.h2(kw! {}).set_text("Wait for a pause (_delay)");
    delayed.textbox(kw! { lbl: "Search", value: "^.query", live: true, variant: "search", id: "query" });
    delayed.p(kw! { id: "searched" }).set_text("^.searched");
    delayed.dataController(kw! {
        script: "this.SET('.searched', 'Searching for ' + query)", query: "^.query",
        _delay: 400,
    });
}

fn timed_updates(parent: &mut impl Pane) {
    let mut timed = parent.section(kw! { class: "card stack" });
    timed
        .h2(kw! {})
        .set_text("Run at start and at intervals (_onStart, _timing)");
    timed.filteringSelect(kw! { lbl: "Interval in seconds", values: "0,1,5", value: "^.interval", id: "interval", default: "1" });
    timed.p(kw! { id: "ticks" }).set_text("^.ticks");
    timed.dataController(kw! {
        script: "this.SET('.ticks', (ticks ?? 0) + 1)", ticks: "=.ticks",
        _timing: "^.interval", _onStart: true,
    });
}

fn path_filters(parent: &mut impl Pane) {
    let mut filtered = parent.section(kw! { class: "card stack" });
    filtered
        .h2(kw! {})
        .set_text("Advanced: _userChanges filters paths, not input origin");
    filtered.textbox(kw! { lbl: "Tracked name", value: "^.filter.name", id: "tracked-name" });
    for (label, method) in [
        ("SET the name", "setName"),
        ("Replace containing Bag", "replaceFilter"),
        ("Change address child", "changeCity"),
    ] {
        let mut button = filtered.button(kw! { id: method, r#type: "button" });
        button.set_text(label);
        button.dataController(kw! { func: method });
    }
    for (key, path, exact) in [
        ("name_exact", ".filter.name", true),
        ("name_all", ".filter.name", false),
        ("address_exact", ".filter.address", true),
        ("address_all", ".filter.address", false),
    ] {
        filtered
            .p(kw! { mask: format!("{}{}", key, ": {}"), id: key })
            .set_text(format!("^.{}", key));
        filtered.dataController(kw! {
            func: "countPath", watched: format!("{}{}", "^", path),
            counter: format!("{}{}", ".", key), _userChanges: exact,
        });
    }
}
