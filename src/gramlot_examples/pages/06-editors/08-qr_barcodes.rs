use gramlot_rust_server::{
    kw,
    recipe::{el, El, Pane},
};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page
        .main(kw! { datapath: "codes", class: "example-page grid code-samples", padding: "1rem" });

    let mut qr = pane.groupBox(kw! { lbl: "QR code", datapath: ".qr", class: "stack" });
    qr.append_element(el("qrCode").attrs(kw! { class: "code-preview", value: "^.value", size: 198 }));
    qr.textbox(kw! { lbl: "Text or URL", value: "^.value", live: true, width: "100%" });
    qr.p(kw! {})
        .set_text("Edit the text, then scan the code with your phone.");

    let mut linear = pane.groupBox(kw! { lbl: "Barcode", datapath: ".linear", class: "stack" });
    let options = "=_gramlot.widgets.enum?widget=barCode&property=format";
    linear.filteringSelect(kw! { lbl: "Format", value: "^.format", values: options, default: "CODE128" });
    linear.menu(kw! { value: "^.format", values: options });
    linear.append_element(el("barCode").attrs(kw! { value: "^.value", format: "^.format", class: "code-preview" }));
    linear.textbox(kw! { lbl: "Value", value: "^.value", live: true, width: "100%" });
    linear
        .button(kw! { fire: ".restore" })
        .set_text("Restore sample");
    linear.dataController(kw! {
        script: "this.SET('.value', samples.getItem(format))",
        format: "^.format", samples: "=.samples", restore: "^.restore", _onStart: true,
    });
    page
}
