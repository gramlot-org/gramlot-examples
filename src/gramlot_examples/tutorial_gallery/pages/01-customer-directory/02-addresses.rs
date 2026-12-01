use gramlot_rust_server::{kw, recipe::{El, Pane}};

pub fn main() -> Vec<El> {
    let mut root = Vec::new();
    let mut customer = root.formlet(kw! { datapath: "customer", columns: 1, max_width: "26rem" });
    customer.textbox(kw! { lbl: "Customer name", value: "^.name", default: "Ada", live: true });
    address(&mut customer.formlet(kw! { datapath: ".shipping", columns: 1 }), "Shipping city");
    address(&mut customer.formlet(kw! { datapath: ".billing", columns: 1 }), "Billing city");
    root
}

fn address(fields: &mut impl Pane, label: &str) {
    fields.textbox(kw! { lbl: label, value: "^.city", live: true });
    fields.div(kw! { lbl: "Preview" }).set_text("^.city");
}
