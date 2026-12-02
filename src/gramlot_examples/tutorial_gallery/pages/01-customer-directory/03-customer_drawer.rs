use gramlot_rust_server::{kw, recipe::{El, Pane}};

pub fn main() -> Vec<El> {
    let mut root = Vec::new();
    let mut frame = root.framePane(kw! { datapath: "customer", height: "22rem" });
    let mut commands = frame.menu(kw! { region: "top", presentation: "bar", aria_label: "Customer commands" });
    commands.menuline(kw! { caption: "Use shipping for billing", icon: "copy", action: "this.SET('.billing.city', this.GET('.shipping.city'))" });

    let mut body = frame.contentPane(kw! { region: "center", node_label: "center" });
    let mut layout = body.borderContainer(kw! { height: "100%" });
    let mut center = layout.contentPane(kw! { region: "center" });
    let mut editor = center.formlet(kw! { columns: 1 });
    editor.textbox(kw! { lbl: "Customer name", value: "^.name", default: "Ada", live: true });
    editor.textbox(kw! { lbl: "Shipping city", value: "^.shipping.city", default: "Rome", live: true });

    let mut summary = layout.contentPane(kw! { region: "bottom", height: "9rem", drawer: true, drawer_label: "Summary" });
    let mut facts = summary.formlet(kw! { columns: 1 });
    facts.div(kw! { lbl: "Customer" }).set_text("^.name");
    facts.div(kw! { lbl: "Ship to" }).set_text("^.shipping.city");
    facts.div(kw! { lbl: "Bill to" }).set_text("^.billing.city");
    root
}
