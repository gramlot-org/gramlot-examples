use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack", datapath: "events" });
    let mut clicks = pane.section(kw! {
        class: "card stack", id: "click-area",
        connect_onclick: "this.SET('.clicked', event.target.id || event.target.localName)",
    });
    clicks.h2(kw! {}).set_text("connect_onclick on a section");
    let mut chips = clicks.div(kw! { class: "actions event-chips" });
    for name in ["red", "green", "blue"] {
        chips
            .span(kw! { id: format!("chip-{}", name), class: "status" })
            .set_text(name);
    }
    clicks
        .p(kw! { id: "clicked", class: "muted" })
        .set_text("^.clicked");
    let mut typing = pane.section(kw! { class: "card stack" });
    typing
        .h2(kw! {})
        .set_text("connect_oninput and connect_onkeydown");
    typing
        .html_label(kw! { r#for: "typing" })
        .set_text("Type here");
    typing.input(kw! {
        id: "typing", connect_oninput: "this.SET('.length', event.target.value.length)",
        connect_onkeydown: "this.SET('.key', event.key)",
    });
    let mut facts = typing.formlet(kw! { columns: 2, col_min_width: "12rem" });
    for (label, key) in [("Length", "length"), ("Last key", "key")] {
        facts.div(kw! { lbl: label, id: key }).set_text(format!("^.{}", key));
    }
    let mut hover = pane.section(kw! { class: "card stack" });
    hover
        .h2(kw! {})
        .set_text("connect_onmouseover and connect_onmouseout");
    hover
        .div(kw! {
            id: "hover-box", class: "^.hover_class",
            connect_onmouseover: "this.SET('.hover_class', 'card status status--success')",
            connect_onmouseout: "this.SET('.hover_class', 'card')",
        })
        .set_text("Move the pointer over this box");
    page
}
