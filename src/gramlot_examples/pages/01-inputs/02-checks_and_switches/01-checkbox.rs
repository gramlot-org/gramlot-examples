use gramlot_rust_server::{kw, recipe::{El, Pane}};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut fields = page.formlet(kw! {datapath: "preferences", columns: 1, max_width: "32rem"});
    fields.checkbox(kw! {value: "^.newsletter", lbl: "Newsletter", id: "newsletter",
        readonly: "^.readonly", disabled: "^.locked"});
    fields.checkbox(kw! {value: "^.newsletter", lbl: "Email updates", mode: "switch",
        id: "newsletter-copy", readonly: "^.readonly", disabled: "^.locked"});
    fields.div(kw! {lbl: "Stored value"}).set_text("^.newsletter");
    fields.checkbox(kw! {value: "^.readonly", lbl: "Read only"});
    fields.checkbox(kw! {value: "^.locked", lbl: "Disabled"});
    page
}
