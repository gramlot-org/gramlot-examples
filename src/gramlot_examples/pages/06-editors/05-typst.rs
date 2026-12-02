use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main =
        page.main(kw! { datapath: "typstDemo", padding: "24px", class: "example-page stack" });
    let mut div = page_main.div(kw! { class: "grid typst-workbench" });
    div.codeMirror(kw! { value: "^.content", language: "typst", height: "min(650px, 70dvh)" });
    div.typstPreview(kw! {
        value: "^.content", filename: "gramlot-typst.pdf", height: "min(650px, 70dvh)",
    });
    page
}
