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
    let mut page_main = page.main(kw! { datapath: "attachmentsDemo", padding: "16px" });
    page_main.dataFormula(kw! { result_path: ".uploadNotice", func: "uploadNotice", _init: true });
    page_main
        .p(kw! { id: "upload-notice" })
        .set_text("^.uploadNotice");
    page_main.dataFormula(kw! {
        result_path: ".ready", formula: "recordId != null",
        recordId: "^.context.recordId", _init: true,
    });
    let mut button = page_main.button(kw! { id: "save-record" });
    button.set_text("Save record");
    button.dataRpc(kw! { method: "save_record", result_path: ".context.recordId" });
    page_main
        .p(kw! { id: "record-id" })
        .set_text("^.context.recordId");
    page_main.attachmentManager(kw! {
        id: "attachment-manager", operation: "attach_file", storepath: ".queue",
        contextPath: ".context", ready: "^.ready", listMethod: "list_attachments",
        readMethod: "preview_attachment", removeMethod: "remove_attachment",
    });
    page
}

use base64::{engine::general_purpose::STANDARD, Engine};
use gramlot_rust_server::{
    bag::{Bag, BagNode, DataValue},
    Endpoint,
};

struct Attachment {
    id: String,
    name: String,
    media_type: String,
    content: Vec<u8>,
}
#[derive(Default)]
struct Record {
    id: Option<String>,
    attachments: Vec<Attachment>,
}

fn new_id(prefix: &str) -> String {
    let mut bytes = [0u8; 16];
    getrandom::fill(&mut bytes).expect("OS randomness");
    let hex: String = bytes.iter().map(|b| format!("{b:02x}")).collect();
    format!("{prefix}_{hex}")
}
fn save_record(state: &PageState, _: &Value) -> Result<DataValue, String> {
    state.with(|record: &mut Record| Ok(json!(record.id.get_or_insert_with(|| new_id("r"))).into()))
}
fn check_record(record: &Record, id: Option<&str>) -> Result<(), String> {
    if record.id.is_none() || record.id.as_deref() != id {
        return Err("Record does not match attachment context".into());
    }
    Ok(())
}
fn prepare_attachment(state: &PageState, m: &Metadata) -> Result<(), String> {
    state.with(|record: &mut Record| {
        if record.id.is_none() {
            return Err("Save the record before uploading".into());
        }
        check_record(record, m.context.get("recordId").and_then(Value::as_str))
    })
}
fn attach_file(state: &PageState, m: &Metadata, content: Vec<u8>) -> Result<Value, String> {
    state.with(|record: &mut Record| {
        check_record(record, m.context.get("recordId").and_then(Value::as_str))?;
        let id = new_id("a");
        record.attachments.push(Attachment {
            id: id.clone(),
            name: m.name.clone(),
            media_type: m.media_type.clone(),
            content,
        });
        Ok(json!({"attachmentId":id}))
    })
}
fn list_attachments(state: &PageState, p: &Value) -> Result<DataValue, String> {
    state.with(|r: &mut Record| {
        check_record(r, p["context"]["recordId"].as_str())?;
        let rows: Bag = r
            .attachments
            .iter()
            .map(|a| {
                BagNode::new(&a.id, Value::Null)
                    .attr("caption", a.name.clone())
                    .attr("size", a.content.len())
            })
            .collect();
        Ok(rows.into())
    })
}
fn preview(kind: &str, text: &str, src: &str) -> DataValue {
    Bag::from([
        BagNode::new("kind", json!(kind)),
        BagNode::new("text", json!(text)),
        BagNode::new("src", json!(src)),
    ])
    .into()
}
fn preview_attachment(state: &PageState, p: &Value) -> Result<DataValue, String> {
    state.with(|r: &mut Record| {
        check_record(r, p["context"]["recordId"].as_str())?;
        let Some(a) = r.attachments.iter().find(|a| p["selected"] == a.id) else {
            return Ok(preview(
                "message",
                "Select an attachment to preview it.",
                "",
            ));
        };
        let media = a.media_type.to_ascii_lowercase();
        if matches!(
            media.as_str(),
            "image/png" | "image/jpeg" | "image/gif" | "image/webp"
        ) {
            return Ok(preview(
                "image",
                "",
                &format!("data:{media};base64,{}", STANDARD.encode(&a.content)),
            ));
        }
        if media.starts_with("text/") {
            if let Ok(text) = std::str::from_utf8(&a.content) {
                return Ok(preview("text", text, ""));
            }
        }
        Ok(preview("message", "Preview unavailable.", ""))
    })
}
fn remove_attachment(state: &PageState, p: &Value) -> Result<DataValue, String> {
    state.with(|r: &mut Record| {
        check_record(r, p["context"]["recordId"].as_str())?;
        let before = r.attachments.len();
        r.attachments.retain(|a| p["selected"] != a.id);
        Ok(json!(before != r.attachments.len()).into())
    })
}
pub const ENDPOINTS: &[Endpoint] = &[
    Endpoint::new("save_record", save_record),
    Endpoint::new("list_attachments", list_attachments),
    Endpoint::new("preview_attachment", preview_attachment),
    Endpoint::new("remove_attachment", remove_attachment),
];
pub const UPLOADS: &[Upload] = &[Upload {
    name: "attach_file",
    max_bytes: 1024 * 1024,
    prepare: prepare_attachment,
    finish: attach_file,
}];
