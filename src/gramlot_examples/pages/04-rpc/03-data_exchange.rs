use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack", datapath: "exchange" });
    let mut form = pane.formlet(kw! { class: "card", col_min_width: "14rem", datapath: ".record" });
    form.textbox(kw! { lbl: "Name", id: "name", value: "^.name" });
    form.numberTextBox(kw! { lbl: "Seats", id: "seats", dtype: "L", value: "^.seats" });
    form.checkbox(kw! { label: "Confirmed", id: "confirmed", value: "^.confirmed" });
    let mut actions = pane.menu(kw! { presentation: "bar" });
    for (label, method) in [
        ("Inspect types", "inspect"),
        ("Save TYTX", "save"),
        ("Restore TYTX", "restore"),
        ("Export JSON", "exportJson"),
        ("Export XML", "exportXml"),
        ("Preview email text", "previewMail"),
    ] {
        actions.menuline(kw! { caption: label, id: method, action: method });
    }
    pane.p(kw! { id: "status" }).set_text("^.status");
    pane.pre(kw! { id: "types" }).set_text("^.types");
    pane.pre(kw! { id: "mail" }).set_text("^.mail");
    page
}
