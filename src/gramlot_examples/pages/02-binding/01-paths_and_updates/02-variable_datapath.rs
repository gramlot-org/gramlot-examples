use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack" });
    pane.filteringSelect(kw! { lbl: "Record", id: "record", value: "^current", default: "people.ada",
        values: "people.ada:Ada Lovelace,people.alan:Alan Turing,people.grace:Grace Hopper" });
    let mut card = pane.article(kw! { datapath: "^current", class: "card stack" });
    card.h2(kw! { id: "name" }).set_text("^.name");
    card.p(kw! { id: "field" }).set_text("^.field");
    card.p(kw! { id: "born", class: "muted" })
        .set_text("^.born");
    card.textbox(kw! { lbl: "Edit the name of this record", value: "^.name", id: "name-field" });
    pane.p(kw! { id: "current", class: "muted" })
        .set_text("^current");
    page
}
