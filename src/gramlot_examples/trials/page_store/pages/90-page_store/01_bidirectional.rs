use gramlot_rust_server::page_store::{Bag, BagError, Controller, Factory, PageStore, Value};
use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use genro_bag::genro_tytx::Value as Scalar;
use rust_decimal::Decimal;

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.main(kw! { datapath: "view", class: "stack", padding: "24px", max_width: "720px" });
    pane.dataBinder(kw! { destination_path: ".order", server_path: "order" });
    pane.dataBinder(kw! { destination_path: ".mirror", server_path: "order" });
    let mut fields = pane.formlet(kw! { col_min_width: "14rem" });
    fields.numberTextBox(kw! { id: "quantity", lbl: "First client copy", dtype: "L", value: "^.order.quantity" });
    fields.numberTextBox(kw! { id: "mirror-quantity", lbl: "Second client copy", dtype: "L", value: "^.mirror.quantity" });
    let mut results = pane.formlet(kw! { columns: 3, col_min_width: "12rem" });
    results.div(kw! { lbl: "Unit price" }).set_text("^.order.unit_price");
    results.div(kw! { lbl: "Server total", id: "total" }).set_text("^.order.total");
    results.div(kw! { lbl: "Status", id: "status" }).set_text("^.order.status");
    page
}

pub const PAGE_STORE: Option<Factory> = Some(order_store);

fn order_store() -> PageStore {
    let mut data = Bag::new();
    data.set_item("order.quantity", 2).unwrap();
    data.set_item("order.unit_price", Value::from(Scalar::Decimal(Decimal::new(1250, 2)))).unwrap();
    data.set_item("order.total", Value::from(Scalar::Decimal(Decimal::new(2500, 2)))).unwrap();
    data.set_item("order.status", "Ready").unwrap();
    PageStore::new(
        data,
        &[Controller {
            path: "order.quantity",
            run: calculate,
        }],
    )
}

fn calculate(data: &mut Bag) -> Result<(), BagError> {
    let quantity = match data.get_item_static("order.quantity") {
        Some(Value::Scalar(Scalar::Int(n))) if n >= 0 => Some(Decimal::from(n)),
        Some(Value::Scalar(Scalar::Str(s))) => {
            let digits = s.trim().trim_start_matches('+');
            if digits.bytes().all(|c| c.is_ascii_digit()) {
                Decimal::from_str_exact(s.trim()).ok()
            } else {
                None
            }
        }
        _ => None,
    };
    let Some(quantity) = quantity else {
        return data.set_item("order.status", "Enter a non-negative whole quantity");
    };
    let Some(Value::Scalar(Scalar::Decimal(price))) = data.get_item_static("order.unit_price") else {
        return data.set_item("order.status", "Invalid unit price");
    };
    let Some(total) = quantity.checked_mul(price) else {
        return data.set_item("order.status", "Total exceeds decimal precision");
    };
    data.set_item("order.total", Value::from(Scalar::Decimal(total)))?;
    data.set_item("order.status", "Calculated on the server")
}
