use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use serde_json::json;

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_div = page.div(kw! { class: "example-page stack", datapath: "order" });
    let mut div = page_div.div(kw! { class: "grid lesson-workbench" });
    let mut form = div.form(kw! { class: "card stack" });
    form.html_label(kw! { r#for: "customer" })
        .set_text("Customer");
    form.input(kw! { value: "^.customer", id: "customer" });
    form.html_label(kw! { r#for: "quantity" })
        .set_text("Quantity (default 1)");
    form.input(kw! { r#type: "number", value: "^.quantity", default: 1, id: "quantity" });
    form.html_label(kw! { r#for: "note" })
        .set_text("Note (default_value wins over default)");
    form.input(
        kw! { value: "^.note", default_value: "No note", default: "Never used", id: "note" },
    );
    form.html_label(kw! { r#for: "price" }).set_text("Price");
    form.input(kw! { r#type: "number", value: "^.price", attr_currency: "EUR", id: "price" });
    let mut section = div.section(kw! { class: "card stack" });
    section.h2(kw! {}).set_text("The Data");
    let mut dl = section.formlet(kw! { columns: 2, col_min_width: "12rem" });
    dl.div(kw! { lbl: "Customer", id: "out-customer" }).set_text("^.customer");
    dl.div(kw! { lbl: "Quantity", id: "out-quantity" }).set_text("^.quantity");
    dl.div(kw! { lbl: "Note", id: "out-note" }).set_text("^.note");
    dl.div(kw! { lbl: "Price", id: "out-price" }).set_text("^.price");
    dl.div(kw! { lbl: "Currency (price?currency)", id: "out-currency" })
        .set_text("^.price?currency");
    dl.div(kw! { lbl: "Shipping city", id: "out-city" }).set_text("^.shipping.city");
    page_div.dataSetter(kw! { destination_path: ".customer", value: "Ada Lovelace" });
    page_div.dataSetter(kw! { destination_path: ".price", value: 12.5 });
    let mut section_node = page_div.section(kw! { class: "muted" });
    section_node.dataSetter(kw! { destination_path: ".customer", value: "Grace Hopper" });
    section_node.dataSetter(kw! {
        destination_path: ".shipping",
        value: json!({"city":"London","zone":"EU"}),
    });
    page
}
