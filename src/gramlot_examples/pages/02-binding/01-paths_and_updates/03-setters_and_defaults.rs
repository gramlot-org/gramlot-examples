use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use serde_json::json;

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_div = page.div(kw! { class: "example-page stack", datapath: "order" });
    page_div.dataSetter(kw! { destination_path: ".customer", value: "Ada Lovelace" });
    page_div.dataSetter(kw! { destination_path: ".price", value: 12.5 });

    let mut div = page_div.div(kw! { class: "grid lesson-workbench" });
    let mut form = div.formlet(kw! { class: "card stack" });
    form.textbox(kw! { lbl: "Customer", value: "^.customer", id: "customer" });
    form.numberTextBox(kw! { lbl: "Quantity (default 1)", value: "^.quantity", default: 1, id: "quantity" });
    form.textbox(kw! { lbl: "Note (default_value wins over default)", value: "^.note", default_value: "No note", default: "Never used", id: "note" });
    form.numberTextBox(kw! { lbl: "Price", value: "^.price", attr_currency: "EUR", id: "price" });
    let mut section = div.groupBox(kw! { lbl: "The Data" });
    let mut dl = section.formlet(kw! { columns: 2, col_min_width: "12rem" });
    dl.div(kw! { lbl: "Customer", id: "out-customer" }).set_text("^.customer");
    dl.div(kw! { lbl: "Quantity", id: "out-quantity" }).set_text("^.quantity");
    dl.div(kw! { lbl: "Note", id: "out-note" }).set_text("^.note");
    dl.div(kw! { lbl: "Price", id: "out-price" }).set_text("^.price");
    dl.div(kw! { lbl: "Currency (price?currency)", id: "out-currency" })
        .set_text("^.price?currency");
    dl.div(kw! { lbl: "Shipping city", id: "out-city" }).set_text("^.shipping.city");
    section.dataSetter(kw! { destination_path: ".customer", value: "Grace Hopper" });
    section.dataSetter(kw! {
        destination_path: ".shipping",
        value: json!({"city":"London","zone":"EU"}),
    });
    page
}
