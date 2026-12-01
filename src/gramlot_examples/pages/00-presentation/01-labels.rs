use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut form = page.formlet(kw! { datapath: "labels", columns: 1, max_width: "30rem" });
    form.radioButtonText(kw! { lbl: "Label position", value: "^.position", cols: 2,
    values: "TL:Above,L:Left" });
    form.input(
        kw! { r#type: "text", lbl: "First name", lbl_position: "^.position", value: "^.first" },
    );
    form.textbox(kw! { lbl: "Last name", lbl_position: "^.position", value: "^.last" });
    page
}
