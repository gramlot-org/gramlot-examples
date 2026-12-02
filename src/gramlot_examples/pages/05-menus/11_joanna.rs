use gramlot_rust_server::{kw, recipe::{El, Pane}};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut frame = page.framePane(kw! {datapath: "preview", height: "18rem", max_width: "40rem"});
    let mut top = frame.contentPane(kw! {region: "top", node_label: "top", display: "flex", flex_direction: "column"});
    let mut bar = top.menu(kw! {presentation: "bar", aria_label: "Customer commands"});
    bar.menuline(kw! {caption: "Save locally", icon: "save", disabled: "^.locked",
        action: "this.SET('.saved', this.GET('.name'))"});
    let mut center = frame.contentPane(kw! {region: "center", node_label: "center"});
    let mut fields = center.formlet(kw! {columns: 1});
    fields.textbox(kw! {value: "^.name", lbl: "Customer", live: true, id: "theme-name"});
    fields.checkbox(kw! {value: "^.locked", lbl: "Disable Save"});
    fields.div(kw! {lbl: "Last saved name", id: "theme-saved"}).set_text("^.saved");
    page
}
