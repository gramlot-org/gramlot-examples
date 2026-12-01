use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    page.h1(kw! {}).set_text("Hello, Gramlot!");
    page.p(kw! {})
        .set_text("This heading and paragraph come from a Source tree.");
    page
}
