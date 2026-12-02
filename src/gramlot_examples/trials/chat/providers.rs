//! Server-side Anthropic and OpenAI clients. Only model descriptions enter the page.
use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use serde_json::{json, Value as Json};
use std::{env, sync::OnceLock, time::Duration};

pub const BASE_PROMPT: &str = include_str!("base_prompt.txt");
const UNCONFIGURED: &str = "AI examples are not configured on this server.";
pub struct Model {
    pub id: String,
    pub name: String,
    pub efforts: Vec<String>,
}
pub struct Models {
    pub chat: Vec<Model>,
    pub images: Vec<(String, String)>,
}
impl Models {
    pub fn effort_binding(&self, level: &str) -> String {
        let ids: Vec<_> = self
            .chat
            .iter()
            .filter(|m| m.efforts.iter().any(|e| e == level))
            .map(|m| &m.id)
            .collect();
        format!("^.settings.model:=!{}.includes({{}})", json!(ids))
    }
}
pub fn unavailable(message: &str) -> Vec<El> {
    let mut page = Vec::new();
    let mut area=page.div(kw!{class_:"ai-unavailable",min_height:"100dvh",box_sizing:"border-box",padding:"32px",background:"var(--gramlot-surface)",color:"var(--gramlot-ink)"});
    let mut status = area.div(kw! {role:"status",max_width:"640px"});
    status.h2(kw! {}).set_text("AI lesson unavailable");
    status.p(kw! {}).set_text(message);
    status.p(kw!{}).set_text("The server administrator provides the API keys in the server environment. The other lessons of the gallery are not affected.");
    page
}
fn credential(name: &str) -> Result<String, String> {
    env::var(name)
        .ok()
        .filter(|s| !s.is_empty())
        .ok_or_else(|| UNCONFIGURED.into())
}
pub fn api(anthropic: bool, path: &str, body: Option<&Json>) -> Result<Json, String> {
    let (provider, server, key) = if anthropic {
        (
            "Anthropic",
            env::var("ANTHROPIC_BASE_URL").unwrap_or_else(|_| "https://api.anthropic.com".into()),
            credential("ANTHROPIC_API_KEY")?,
        )
    } else {
        (
            "OpenAI",
            env::var("OPENAI_BASE_URL").unwrap_or_else(|_| "https://api.openai.com/v1".into()),
            credential("OPENAI_API_KEY")?,
        )
    };
    let url = format!("{}/{}", server.trim_end_matches('/'), path);
    let agent: ureq::Agent = ureq::Agent::config_builder()
        .timeout_global(Some(Duration::from_secs(if anthropic { 60 } else { 120 })))
        .max_redirects(0)
        .build()
        .into();
    let (auth, value) = if anthropic {
        ("x-api-key", key)
    } else {
        ("authorization", format!("Bearer {key}"))
    };
    let result = if let Some(body) = body {
        let mut r = agent.post(&url).header(auth, &value);
        if anthropic {
            r = r.header("anthropic-version", "2023-06-01")
        }
        r.send_json(body)
    } else {
        let mut r = agent.get(&url).header(auth, &value);
        if anthropic {
            r = r.header("anthropic-version", "2023-06-01")
        }
        r.call()
    };
    let mut r = result.map_err(|e| match e {
        ureq::Error::StatusCode(401) => format!("{provider} rejected the server credential."),
        ureq::Error::StatusCode(403) if !anthropic => "OpenAI image access denied. Check project permissions and organization verification.".into(),
        ureq::Error::StatusCode(429) if !anthropic => "OpenAI image quota or rate limit reached. Check API billing and project limits.".into(),
        ureq::Error::Timeout(_) if !anthropic => "OpenAI timed out. No image was saved; the request may still have been billed.".into(),
        ureq::Error::StatusCode(429) => format!("{provider} usage limit reached. Try again later."),
        ureq::Error::Timeout(_) => {
            format!("{provider} timed out. Your draft and previous context are preserved.")
        }
        _ if !anthropic && path=="images/generations" => "OpenAI could not generate this image. Check model access or try a different description.".into(),
        _ => format!("{provider} could not complete this request. Check model and account access."),
    })?;
    r.body_mut()
        .with_config()
        .limit(32 << 20)
        .read_json()
        .map_err(|_| format!("{provider} returned an invalid response."))
}
pub fn models(images: bool) -> Result<&'static Models, String> {
    static CHAT: OnceLock<Models> = OnceLock::new();
    static EDITOR: OnceLock<Models> = OnceLock::new();
    let slot = if images { &CHAT } else { &EDITOR };
    if let Some(m) = slot.get() {
        return Ok(m);
    }
    credential("ANTHROPIC_API_KEY")?;
    credential(if images {
        "OPENAI_API_KEY"
    } else {
        "GRAMLOT_DOCS_ROOT"
    })?;
    let allowed = env::var("GRAMLOT_AI_MODELS").ok();
    let mut chat = Vec::new();
    let mut path = "v1/models?limit=100".to_string();
    loop {
        let result = api(true, &path, None)?;
        let data = result["data"]
            .as_array()
            .ok_or("Invalid Anthropic model catalog")?;
        for m in data {
            let id = m["id"].as_str().ok_or("Missing model ID")?;
            if m["lifecycle"] != "active"
                || allowed
                    .as_ref()
                    .is_some_and(|s| !s.split(',').any(|v| v.trim() == id))
            {
                continue;
            }
            let effort = &m["capabilities"]["effort"];
            chat.push(Model {
                id: id.into(),
                name: m["display_name"].as_str().unwrap_or(id).into(),
                efforts: ["low", "medium", "high", "xhigh", "max"]
                    .into_iter()
                    .filter(|level| {
                        effort["supported"] == true && effort[*level]["supported"] == true
                    })
                    .map(String::from)
                    .collect(),
            });
        }
        if result["has_more"] != true {
            break;
        }
        let next = result["last_id"]
            .as_str()
            .filter(|s| {
                !s.is_empty()
                    && s.bytes()
                        .all(|b| b.is_ascii_alphanumeric() || b"-_.".contains(&b))
            })
            .ok_or("Invalid model cursor")?;
        let following = format!("v1/models?limit=100&after_id={next}");
        if following == path {
            return Err("Invalid model cursor".into());
        }
        path = following;
    }
    if chat.is_empty() {
        return Err("No active Anthropic models are available for this key.".into());
    }
    let mut selected = Vec::new();
    if images {
        let result = api(false, "models", None)?;
        let data = result["data"]
            .as_array()
            .ok_or("Invalid OpenAI model catalog")?;
        for (id, name) in [
            ("gpt-image-2.5-sunburst", "Sunburst 2.5"),
            ("gpt-image-2.5-flare", "Flare 2.5"),
        ] {
            if data.iter().any(|v| v["id"] == id) {
                selected.push((id.into(), name.into()))
            }
        }
        if selected.is_empty() {
            return Err("No supported GPT Image 2.5 models are available for this key.".into());
        }
    }
    let _ = slot.set(Models {
        chat,
        images: selected,
    });
    Ok(slot.get().unwrap())
}
#[derive(Default)]
pub struct Usage {
    messages: u64,
    images: u64,
}
impl Usage {
    pub fn count(&mut self, image: bool) -> Result<(), String> {
        let (name, default, count, unit) = if image {
            (
                "GRAMLOT_AI_MAX_IMAGES",
                5,
                &mut self.images,
                "generated images",
            )
        } else {
            (
                "GRAMLOT_AI_MAX_MESSAGES",
                20,
                &mut self.messages,
                "AI messages",
            )
        };
        let limit = match env::var(name) {
            Ok(v) => Some(
                v.trim()
                    .parse::<u64>()
                    .map_err(|_| format!("{name} must be a non-negative integer"))?,
            ),
            Err(_) => env::var_os("GRAMLOT_AI_MODELS").map(|_| default),
        };
        if let Some(max) = limit {
            if *count >= max {
                return Err(format!(
                    "This page session has reached its limit of {max} {unit}."
                ));
            }
        }
        *count += 1;
        Ok(())
    }
}
pub fn reply_text(response: &Json) -> Result<String, String> {
    if response["stop_reason"] != "end_turn" {
        return Err("The model did not finish its answer within this trial's output limit. Try a shorter request or lower effort.".into());
    }
    let text = response["content"]
        .as_array()
        .ok_or("Missing reply content")?
        .iter()
        .filter(|b| b["type"] == "text")
        .filter_map(|b| b["text"].as_str())
        .collect::<Vec<_>>()
        .join("\n");
    if text.trim().is_empty() {
        return Err(
            "The model returned no text. Your draft and previous context are preserved.".into(),
        );
    }
    Ok(text)
}
