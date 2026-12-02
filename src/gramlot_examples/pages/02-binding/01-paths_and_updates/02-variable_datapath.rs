use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack" });
    pane.html_label(kw! { r#for: "record" }).set_text("Record");
    let mut choice = pane.select(kw! { id: "record", value: "^current", default: "people.ada" });
    for (key, caption) in [
        ("ada", "Ada Lovelace"),
        ("alan", "Alan Turing"),
        ("grace", "Grace Hopper"),
    ] {
        choice
            .option(kw! { value: format!("people.{}", key) })
            .set_text(caption);
    }
    let mut card = pane.article(kw! { datapath: "^current", class: "card stack" });
    card.h2(kw! { id: "name" }).set_text("^.name");
    card.p(kw! { id: "field" }).set_text("^.field");
    card.p(kw! { id: "born", class: "muted" })
        .set_text("^.born");
    card.html_label(kw! { r#for: "name-field" })
        .set_text("Edit the name of this record");
    card.input(kw! { value: "^.name", id: "name-field" });
    pane.p(kw! { id: "current", class: "muted" })
        .set_text("^current");
    page
}
