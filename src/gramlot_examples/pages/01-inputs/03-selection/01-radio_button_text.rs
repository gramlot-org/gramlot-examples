use gramlot_rust_server::{kw, recipe::{El, Pane}};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut fields = page.formlet(kw! {datapath: "delivery", columns: 1, max_width: "36rem"});
    fields.radioButtonText(kw! {value: "^.method", lbl: "Delivery", id: "shipping",
        values: "standard:Standard,express:Express,pickup:Pick up"});
    fields.div(kw! {lbl: "Delivery code"}).set_text("^.method");
    fields.radioButton(kw! {value: "^.box", group: "packaging", label: "Box", lbl: "Packaging", id: "box"});
    fields.radioButton(kw! {value: "^.pouch", group: "packaging", label: "Pouch", id: "pouch"});
    fields.div(kw! {lbl: "Box flag"}).set_text("^.box");
    fields.div(kw! {lbl: "Pouch flag"}).set_text("^.pouch");
    page
}
