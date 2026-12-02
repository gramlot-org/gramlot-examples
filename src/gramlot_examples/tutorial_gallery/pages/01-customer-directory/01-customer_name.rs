use gramlot_rust_server::{kw, recipe::{El, Pane}};

pub fn main() -> Vec<El> {
    let mut root = Vec::new();
    let mut form = root.formlet(kw! { datapath: "customer", columns: 1, max_width: "26rem" });
    form.textbox(kw! { lbl: "Customer name", value: "^.name", default: "Ada", live: true });
    form.div(kw! { lbl: "Greeting", mask: "Hello, {}!" }).set_text("^.name");
    root
}
