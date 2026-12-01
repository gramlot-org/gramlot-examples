use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack", datapath: "player" });
    let mut form = pane.formlet(kw! { class: "card", col_min_width: "14rem" });
    form.textbox(kw! { lbl: "First name", id: "first", live: true, value: "^.first" });
    form.textbox(kw! { lbl: "Last name", id: "last", live: true, value: "^.last" });
    form.horizontalSlider(kw! { lbl: "Score", min: 0, max: 100, live: true, id: "score", value: "^.score" });
    form.checkbox(kw! { label: "I accept the rules", id: "accepted", value: "^.accepted" });
    let mut result = pane.section(kw! { class: "card stack" });
    result
        .h2(kw! { first: "^.first", last: "^.last", id: "full-name" })
        .set_text("==first + ' ' + last");
    result
        .p(kw! {
            score: "^.score", id: "verdict",
            class: "==score >= 50 ? 'status status--success' : 'status status--error'",
            title: "=='Score ' + score + ' of 100'",
        })
        .set_text("==score >= 50 ? 'Passed' : 'Not yet'");
    let mut bar = result.svg(kw! {
        viewBox: "0 0 300 20", role: "img", aria_label: "Score bar",
        class: "example-art",
    });
    bar.rect(kw! {
        x: 0, y: 0, height: 20, width: "==score * 3", score: "^.score",
        fill: "var(--gramlot-action)", id: "bar",
    });
    result
        .button(kw! {
            disabled: "==!accepted", accepted: "^.accepted", id: "start",
            action: "this.SET('.started', true)",
        })
        .set_text("Start");
    result
        .p(kw! { visible: "^.started", id: "started", class: "muted" })
        .set_text("Started");
    page
}
