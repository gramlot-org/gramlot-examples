use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.main(kw! { datapath: "variables", class: "page stack" });
    pane.h1(kw! {}).set_text("Theme CSS variables");
    pane.p(kw! {}).set_text("Double-click a Value cell or press F2 to edit it. Changes preview on this page until you reload.");
    pane.cssVariableEditor(kw! { height: "78dvh" });
    page
}
