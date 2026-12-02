use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    page.input(kw! { value: "^message", default: "Hello, Gramlot!", live: true, lbl: "Message" });
    page.input(kw! {
        r#type: "range", min: 0.2, max: 1, step: 0.1, value: "^opacity", default: 1,
        live: true, lbl: "Opacity",
    });
    page.p(kw! { title: "^message", opacity: "^opacity", font_size: "48px" })
        .set_text("^message");
    page
}
