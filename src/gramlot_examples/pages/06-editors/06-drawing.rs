use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { datapath: "drawing" });
    pane.drawingPane(kw! {
        image: "data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"500\"><rect width=\"800\" height=\"500\" fill=\"white\"/><path d=\"M80 80H720V420H80Z M400 80V280 M80 280H720\" fill=\"none\" stroke=\"%23334155\" stroke-width=\"8\"/></svg>",
        annotations: "^.annotations", height: "480px",
    });
    page
}
