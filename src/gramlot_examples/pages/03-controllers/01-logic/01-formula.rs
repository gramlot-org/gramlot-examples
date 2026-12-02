use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack", datapath: "order" });
    let mut form = pane.formlet(kw! { class: "card", col_min_width: "14rem" });
    form.numberTextBox(kw! { lbl: "Price", id: "price", dtype: "R", live: true, value: "^.price" });
    form.numberTextBox(kw! { lbl: "Quantity", id: "quantity", dtype: "R", live: true, value: "^.quantity" });
    form.numberTextBox(kw! { lbl: "VAT rate", id: "vat", dtype: "R", live: true, value: "^.vat" });
    let mut result = pane.section(kw! { class: "card stack" });
    result.h2(kw! {}).set_text("Results");
    let mut facts = result.formlet(kw! { columns: 2, col_min_width: "12rem" });
    for (label, key) in [
        ("Total (price × quantity)", "total"),
        ("Gross (total × (1 + VAT), = vat)", "gross"),
        ("Size (_if / _else)", "size"),
    ] {
        facts.div(kw! { lbl: label, id: key }).set_text(format!("^.{}", key));
    }
    pane.dataFormula(kw! {
        result_path: ".total", formula: "price * quantity", price: "^.price",
        quantity: "^.quantity", _init: true,
    });
    pane.dataFormula(kw! {
        result_path: ".gross", formula: "Math.round(total * (1 + vat) * 100) / 100",
        total: "^.total", vat: "=.vat", _init: true,
    });
    pane.dataFormula(kw! {
        result_path: ".size", formula: "'large order'", total: "^.total",
        _if: "total > 100", _else: "'small order'", _init: true,
    });
    page
}
