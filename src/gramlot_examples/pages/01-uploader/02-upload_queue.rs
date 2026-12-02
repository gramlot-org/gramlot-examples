use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use gramlot_rust_server::{
    upload::{Metadata, Upload},
    PageState,
};
use serde_json::{json, Value};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main = page.main(kw! { datapath: "uploadDemo", padding: "16px" });
    page_main.dataFormula(kw! { result_path: ".uploadNotice", func: "uploadNotice", _init: true });
    page_main
        .p(kw! { id: "upload-notice" })
        .set_text("^.uploadNotice");
    page_main.uploader(kw! {
        id: "upload-demo", operation: "inspect_file", storepath: ".queue",
        selectedPath: "^.selected", multiple: true, autoUpload: false,
        onComplete: "uploadCompleted",
    });
    page_main.dataFormula(kw! {
        result_path: ".editPath",
        formula: "selected ? 'uploadDemo.queue.' + selected : 'uploadDemo.empty'",
        selected: "^.selected", _init: true,
    });
    page_main.p(kw! {}).set_text("^.lastCompleted");
    let mut div = page_main.div(kw! { datapath: "^.editPath" });
    div.h2(kw! {}).set_text("Selected file metadata");
    div.textbox(kw! {
        id: "upload-title", value: "^.metadata.title", lbl: "Title", live: true,
        disabled: "^.status:={} !== 'queued'",
    });
    div.textbox(kw! {
        id: "upload-description", value: "^.metadata.description", lbl: "Description",
        live: true, disabled: "^.status:={} !== 'queued'",
    });
    page
}

fn inspect_fields(_: &PageState, metadata: &Metadata) -> Result<(), String> {
    for key in ["title", "description"] {
        if metadata
            .fields
            .get(key)
            .is_some_and(|v| !v.is_null() && !v.is_string())
        {
            return Err("Metadata fields must be text".into());
        }
    }
    Ok(())
}
fn inspect_file(_: &PageState, metadata: &Metadata, bytes: Vec<u8>) -> Result<Value, String> {
    Ok(json!({"size":bytes.len(),"fields":metadata.fields}))
}
pub const UPLOADS: &[Upload] = &[Upload {
    name: "inspect_file",
    max_bytes: 1024 * 1024,
    prepare: inspect_fields,
    finish: inspect_file,
}];
