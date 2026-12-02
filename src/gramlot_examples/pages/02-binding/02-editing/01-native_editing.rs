use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack", datapath: "edit" });
    pane.html_label(kw! { r#for: "live" })
        .set_text("Write at every keystroke (live)");
    pane.input(kw! { r#type: "checkbox", value: "^.live", id: "live", default: false });
    let mut grid = pane.div(kw! { class: "grid" });
    let mut form = grid.form(kw! { class: "card stack" });
    for (label, key, kind) in [
        ("Text", "text", "text"),
        ("Number", "number", "number"),
        ("Range", "range", "range"),
        ("Date", "date", "date"),
        ("Color", "color", "color"),
    ] {
        form.html_label(kw! { r#for: key }).set_text(label);
        form.input(kw! { r#type: kind, value: format!("^.{}", key), live: "^.live", id: key });
    }
    form.html_label(kw! { r#for: "note" }).set_text("Note");
    form.textarea(kw! { value: "^.note", live: "^.live", rows: 3, id: "note" });
    form.html_label(kw! { r#for: "size" }).set_text("Size");
    let mut size = form.select(kw! { value: "^.size", id: "size" });
    for option in ["S", "M", "L"] {
        size.option(kw! { value: option }).set_text(option);
    }
    form.html_label(kw! { r#for: "topics" }).set_text("Topics");
    let mut topics = form.select(kw! { value: "^.topics", multiple: true, size: 3, id: "topics" });
    for option in ["HTML", "SVG", "Data"] {
        topics
            .option(kw! { value: option.to_lowercase() })
            .set_text(option);
    }
    let mut values = grid.section(kw! { class: "card stack" });
    values.h2(kw! {}).set_text("The Data");
    let mut facts = values.formlet(kw! { columns: 2, col_min_width: "12rem" });
    for (label, key, _) in [
        ("Text", "text", "text"),
        ("Number", "number", "number"),
        ("Range", "range", "range"),
        ("Date", "date", "date"),
        ("Color", "color", "color"),
    ] {
        facts.div(kw! { lbl: label, id: format!("out-{}", key) })
            .set_text(format!("^.{}", key));
    }
    for (label, key) in [("Note", "note"), ("Size", "size"), ("Topics", "topics")] {
        facts.div(kw! { lbl: label, id: format!("out-{}", key) })
            .set_text(format!("^.{}", key));
    }
    page
}
