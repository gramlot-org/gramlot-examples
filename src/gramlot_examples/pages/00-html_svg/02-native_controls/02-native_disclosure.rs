use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    for (question, answer) in [
        ("What is Source?", "A declarative tree describing the page."),
        (
            "Can a page contain SVG?",
            "Yes. The SVG dialect nests under an HTML Source node.",
        ),
    ] {
        let mut details = page.details(kw! { class: "card" });
        details.summary(kw! {}).set_text(question);
        details.p(kw! {}).set_text(answer);
    }
    let mut measures = page.section(kw! { class: "card stack" });
    measures.h2(kw! {}).set_text("Measured values");
    measures
        .html_label(kw! { for_: "preparation" })
        .set_text("Preparation: 70%");
    measures.progress(kw! { id: "preparation", value: 70, max: 100 });
    measures
        .html_label(kw! { for_: "quality" })
        .set_text("Quality score: 8 of 10");
    measures.meter(kw! { id:"quality", min:0, max:10, low:4, high:8, optimum:10, value:8 });
    page
}
