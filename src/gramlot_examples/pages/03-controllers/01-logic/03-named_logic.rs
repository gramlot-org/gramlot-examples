use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack", datapath: "cart" });
    let mut form = pane.form(kw! { class: "card stack" });
    form.html_label(kw! { r#for: "price" }).set_text("Price");
    form.input(kw! { r#type: "number", value: "^.price", live: true, id: "price" });
    let mut result = pane.section(kw! { class: "card stack" });
    let mut facts = result.formlet(kw! { columns: 2, col_min_width: "12rem" });
    for (label, key) in [
        ("Final price (func='finalPrice')", "final"),
        ("Changes seen (func='countChange')", "changes"),
        ("Last reason", "reason"),
    ] {
        facts.div(kw! { lbl: label, id: key }).set_text(format!("^.{}", key));
    }
    pane.dataFormula(kw! {
        result_path: ".final", func: "finalPrice", price: "^.price", threshold: 100,
        _init: true,
    });
    pane.dataController(kw! { func: "countChange", price: "^.price" });
    page
}
