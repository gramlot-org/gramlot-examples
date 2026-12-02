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
    let mut page_main = page.main(kw! { datapath: "imageDemo", padding: "16px" });
    page_main.dataController(kw! { func: "attachBrowserCamera", _onStart: true });
    page_main.h2(kw! {}).set_text("Browser only");
    page_main
        .imageUploader(kw! { id: "local-image", value: "^.localImage", storepath: ".localQueue" });
    page_main.h2(kw! {}).set_text("Application upload");
    page_main.dataFormula(kw! { result_path: ".uploadNotice", func: "uploadNotice", _init: true });
    page_main
        .p(kw! { id: "upload-notice" })
        .set_text("^.uploadNotice");
    page_main.imageUploader(kw! {
        id: "server-image", value: "^.serverImage", storepath: ".serverQueue",
        operation: "save_image",
    });
    page
}

use base64::{engine::general_purpose::STANDARD, Engine};
fn save_image(_: &PageState, _: &Metadata, bytes: Vec<u8>) -> Result<Value, String> {
    Ok(json!(format!(
        "data:image/png;base64,{}",
        STANDARD.encode(bytes)
    )))
}
pub const UPLOADS: &[Upload] = &[Upload {
    name: "save_image",
    max_bytes: 4 * 1024 * 1024,
    prepare: |_, _| Ok(()),
    finish: save_image,
}];
