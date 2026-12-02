use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main = page.main(kw! { datapath: "sieve", class: "sieve-page" });
    let mut controls = page_main.menu(kw! { presentation: "bar" });
    for (caption, method, disabled) in [
        ("Start", "start", "^.running:=!!{} || {done}"),
        ("Pause", "pause", "^.running:=!{}"),
        ("Step", "step", "^.running:=!!{} || {done}"),
    ] {
        controls.menuline(kw! {
            caption: caption, id: format!("sieve-{method}"), disabled: disabled,
            done: "^.done", action: method,
        });
    }
    controls.menuline(kw! { caption: "Reset", id: "sieve-reset", action: "reset" });
    let mut speed = controls.menuline(kw! { group: true });
    speed.horizontalSlider(kw! {
        value: "^.delay", lbl: "Seconds per step", min: 0.05, max: 1.0, step: 0.05,
        default: 0.25, live: true, class: "sieve-speed",
    });
    speed
        .span(kw! { mask: "{} s", class: "sieve-speed-value" })
        .set_text("^.delay");
    let mut div_node = page_main.div(kw! { class: "sieve-facts" });
    div_node
        .span(kw! { mask: "Current prime: {}", visible: "^.prime:={} > 0" })
        .set_text("^.prime");
    div_node
        .span(kw! { visible: "^.prime:=!{}" })
        .set_text("Current prime: —");
    div_node
        .span(kw! { mask: "Primes found: {}" })
        .set_text("^.count");
    div_node.span(kw! { mask: "Steps: {}" }).set_text("^.steps");
    page_main
        .p(kw! { class: "sieve-message", role: "status", id: "sieve-message" })
        .set_text("^.message");
    let mut grid = page_main.div(kw! { class: "sieve-legend" });
    for (label, class) in [
        ("Not visited", "sieve-key sieve-pending"),
        ("Prime", "sieve-key sieve-prime"),
        ("Composite", "sieve-key sieve-composite"),
        ("1 is not prime", "sieve-key sieve-excluded"),
    ] {
        grid.span(kw! { class: class }).set_text(label);
    }
    let mut div =
        page_main.div(kw! { class: "sieve-grid", role: "group", aria_label: "Numbers 1 to 100" });
    for number in 1..=100 {
        div.span(kw! {
            class: format!("^.cells.n{number}:sieve-cell sieve-{{}}"),
            aria_label: format!("^.cells.n{number}:{number}: {{}}"),
            aria_current: format!("^.current:={{}} === {number} ? 'step' : 'false'"),
        })
        .set_text(number.to_string());
    }
    let mut explanation = page_main.details(kw! { class: "sieve-guide" });
    explanation
        .summary(kw! {})
        .set_text("How the animation works");
    for label in ["The timer calls step() every interval seconds. Zero stops the timer; Pause preserves the Data.","step() changes the cells in the Data Bag. It never finds or edits an HTML element.","Each cell's class is bound to its Data value. The bindings turn those updates into colors.","Step calls exactly the same method as the timer. Reset stops playback and replaces the initial state."]
                     {
explanation.p(kw! {}).set_text(label);
}
    page_main.dataController(kw! { func: "reset", _onStart: true });
    page_main.dataFormula(kw! {
        result_path: ".interval", formula: "running ? delay : 0", running: "^.running",
        delay: "^.delay", _init: true,
    });
    page_main.dataController(kw! { func: "step", _timing: "^.interval" });
    page
}
