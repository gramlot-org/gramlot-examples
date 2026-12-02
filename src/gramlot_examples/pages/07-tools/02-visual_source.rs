use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
    upload::{Upload, SOURCE_IMPORT},
};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    page.VisualEditor(kw! { datapath: "__editor", dataRoot: "", height: "100dvh" });
    page
}

pub const UPLOADS: &[Upload] = &[SOURCE_IMPORT];
