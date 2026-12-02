//! The same bound conversation and correlated replies for the three Advanced pages.
use genro_bag::BagClass;
use genro_bag::{Attrs, Bag, BagError, Value, WriteOptions};
use serde_json::json;

pub type Reply = Result<Value, String>;
pub const REQUEST: &str = "chats.main.request";

pub fn bag(fields: &[(&str, Value)]) -> Bag {
    let mut b = Bag::new();
    for (key, value) in fields {
        b.set_item(key, value.clone()).expect("valid field name");
    }
    b
}
pub fn initial() -> Bag {
    let mut data = Bag::new();
    data.set_item(
        "chats.main",
        bag(&[
            ("messages", Bag::new().into()),
            ("ready", true.into()),
            ("request", Value::default()),
            ("response", Value::default()),
            ("feedback", "".into()),
        ]),
    )
    .unwrap();
    data
}
pub fn string<'a>(data: &'a Bag, path: &str) -> Option<&'a str> {
    match &data.get_node(path)?.value {
        Value::Scalar(genro_bag::genro_tytx::Value::Str(s)) => Some(s),
        _ => None,
    }
}
pub fn text<'a>(data: &'a Bag, path: &str) -> &'a str {
    string(data, path).unwrap_or("")
}
pub fn feedback(data: &mut Bag, value: &str) -> Result<(), String> {
    data.set_item("chats.main.feedback", value)
        .map_err(|e| e.to_string())
}
pub use gramlot_rust_server::attachments::{Attachment as File, ChatFiles};

fn files(request: &Bag, storage: &ChatFiles) -> Result<Vec<File>, String> {
    let items = request.get_node("attachments").and_then(|n| n.value.as_bag()).ok_or("Missing attachments")?;
    if items.len() > 5 { return Err("Too many attachments".into()); }
    items.nodes().iter().map(|node| {
        let file = node.value.as_bag().ok_or("Invalid attachment")?;
        storage.get(text(file,"ref"))
    }).collect()
}
fn source_node(source: &mut Bag, tag: &str, value: Value, attrs: &[(&str, String)]) {
    let label = format!(
        "{}_{}",
        tag,
        source
            .nodes()
            .iter()
            .filter(|n| n.node_tag.as_deref() == Some(tag))
            .count()
    );
    let attrs = attrs
        .iter()
        .map(|(k, v)| (k.to_string(), Value::from(v.clone())))
        .collect();
    source
        .set_item_with(
            &label,
            value,
            WriteOptions {
                attrs: Some(attrs),
                ..Default::default()
            },
        )
        .unwrap();
    source.get_node_mut(&label).unwrap().node_tag = Some(tag.into());
}
fn literal(s: &str) -> String {
    format!("=={}", json!(s))
}
fn message_source(text: &str) -> Bag {
    let mut source = Bag::with_class(BagClass::subclass("GramlotBuilderBag", "X"));
    source_node(
        &mut source,
        "div",
        literal(text).into(),
        &[("white_space", "pre-wrap".into())],
    );
    source
}
pub fn image_reply(text: &str, image: &str) -> Value {
    let mut source = message_source(text);
    source_node(
        &mut source,
        "img",
        Value::default(),
        &[
            ("src", image.into()),
            ("alt", "Generated image".into()),
            ("width", "100%".into()),
            ("max_width", "640px".into()),
            ("height", "auto".into()),
            ("border_radius", "14px".into()),
        ],
    );
    source.into()
}
fn user_message(text: &str, files: &[File]) -> Value {
    if files.is_empty() {
        return text.into();
    }
    let mut source = message_source(text);
    for f in files {
        source_node(
            &mut source,
            "div",
            literal(&f.name).into(),
            &[("font_size", "13px".into())],
        );
        if f.media.starts_with("image/") {
            source_node(
                &mut source,
                "img",
                Value::default(),
                &[
                    ("src", f.url.clone()),
                    ("alt", literal(&f.name)),
                    ("max_width", "240px".into()),
                    ("max_height", "160px".into()),
                ],
            );
        }
    }
    source.into()
}
pub fn append(data: &mut Bag, role: &str, value: Value) -> Result<(), BagError> {
    let mut nonce = [0; 16];
    getrandom::fill(&mut nonce).expect("system randomness");
    let id = u128::from_be_bytes(nonce);
    let attrs = Attrs::from([
        ("role".into(), role.into()),
        (
            "author".into(),
            (if role == "user" { "You" } else { "Assistant" }).into(),
        ),
    ]);
    data.set_item_with(
        &format!("chats.main.messages.m_{id:032x}"),
        value,
        WriteOptions {
            attrs: Some(attrs),
            ..Default::default()
        },
    )
}
pub fn receive(
    storage: &ChatFiles,
    data: &mut Bag,
    mut process: impl FnMut(&mut Bag, &str, &[File]) -> Reply,
    mut reset: impl FnMut(&mut Bag) -> Result<(), BagError>,
) -> Result<(), BagError> {
    let Some(Value::Bag(request)) = data.get_item_static(REQUEST) else {
        return Ok(());
    };
    let id = text(&request, "id");
    if id.is_empty() || string(data, "chats.main.response.id") == Some(id) {
        return Ok(());
    }
    let submitted = text(&request, "text");
    let error = match text(&request, "action") {
        "reset" => {
            data.set_item("chats.main.messages", Bag::new())?;
            reset(data)?;
            ""
        }
        "send"
            if string(&request, "text").is_none()
                || (submitted.trim().is_empty()
                    && request
                        .get_node("attachments")
                        .and_then(|n| n.value.as_bag())
                        .is_none_or(|b| b.is_empty())) =>
        {
            "Enter a message."
        }
        "send" => match files(&request, storage).and_then(|files| {
            process(data, submitted, &files).map(|answer| (user_message(submitted, &files), answer))
        }) {
            Ok((user, answer)) => {
                append(data, "user", user)?;
                append(data, "assistant", answer)?;
                ""
            }
            Err(_) => "The server could not process the message. Your draft has been kept.",
        },
        _ => "Unknown chat action.",
    };
    data.set_item("chats.main.feedback", "")?;
    data.set_item(
        "chats.main.response",
        bag(&[
            ("id", id.into()),
            (
                "submitted",
                request.get_item_static("text").unwrap_or_default(),
            ),
            ("accepted", error.is_empty().into()),
            ("error", error.into()),
        ]),
    )
}
