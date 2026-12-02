use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack", datapath: "projection" });
    pane.h2(kw! {}).set_text("One value, several presentations");
    pane.html_label(kw! { r#for: "name" }).set_text("Name");
    pane.input(kw! { value: "^.name", live: true, id: "name" });
    pane.p(kw! { mask: "Hello, {}", id: "greeting" })
        .set_text("^.name");
    pane.div(kw! { customer: "^.name", title: "^.name:Customer: {customer}", id: "card" })
        .set_text("Hover to read the title");
    pane.h2(kw! {}).set_text("A separate HTML preview");
    pane.html_label(kw! { r#for: "html" })
        .set_text("Preview HTML");
    pane.textarea(kw! { value: "^.html", live: true, id: "html" });
    pane.iframe(kw! { srcdoc: "^.html", title: "Sandboxed preview", id: "preview" });
    page
}
