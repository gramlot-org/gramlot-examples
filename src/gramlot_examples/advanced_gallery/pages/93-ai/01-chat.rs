#[path = "../../../trials/chat/chat_ui.rs"]
mod chat_ui;
#[path = "../../../trials/chat/conversation.rs"]
mod conversation;
#[path = "../../../trials/chat/providers.rs"]
mod providers;
use gramlot_rust_server::{
    kw,
    recipe::{el, El, Pane},
};
use serde_json::json;
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let models = match providers::models(true) {
        Ok(models) => models,
        Err(error) => return providers::unavailable(&error),
    };
    {
        let mut frame_pane =
            page.framePane(kw! { datapath: "chat", height: "100dvh", id: "chat-frame" });
        chat_ui::initial_data(&mut frame_pane);
        frame_pane.dataBinder(kw! { destination_path: ".conversation", server_path: "chats.main" });
        frame_pane
            .dataController(kw! { func: "chatCompleted", response: "^.conversation.response" });
        {
            let mut top = frame_pane.contentPane(kw! { region: "top", display: "flex", flex_direction: "column", height: "52px", node_label: "top" });
            {
                let mut bar = top.menu(kw! { presentation: "bar", aria_label: "Conversation commands" });
                bar.menuline(kw! { group: true }).strong(kw! {}).set_text("Conversation lab");
                bar.spacer(kw! { flex: 1 });
                let mut commands = bar.menuline(kw! { group: true });
                {
                    let mut button = commands.button(kw! { disabled: "^.pending" });
                    button.set_text("New conversation");
                    button.dataController(kw! { func: "chatReset" });
                }
                {
                    let mut button = commands.button(kw! { aria_label: "Chat settings" });
                    button.set_text("⚙");
                    button.dataController(kw! { func: "toggleContext" });
                }
            }
        }
        {
            let mut center = frame_pane.contentPane(kw! { region: "center", node_label: "center" });
            chat_ui::messages(&mut center);
        }
        {
            let mut bottom = frame_pane.contentPane(kw! { region: "bottom", display: "flex", flex_direction: "column", height: "^.composerHeight", splitter: false, node_label: "bottom" });
            {
                let mut frame_pane = bottom.append_element(
                    el("framePane")
                        .attrs(kw! { height: "100%" })
                        .a(
                            "data-chat-composer",
                            gramlot_rust_server::recipe::boolean(true),
                        ),
                );
                {
                    let mut top = frame_pane.append_element(el("contentPane").attrs(kw! { region: "top", display: "flex", flex_direction: "column", height: "^.notice:={} ? \"26px\" : \"2px\"", node_label: "top" }).a("data-chat-top", gramlot_rust_server::recipe::boolean(true)));
                    top.div(kw! { role: "status", padding: "6px 16px", hidden: "^.notice:=!{}" }).set_text("^.notice");
                }
                {
                    let mut bottom = frame_pane.contentPane(kw! { region: "bottom", display: "flex", flex_direction: "column", height: "44px", node_label: "bottom" });
                    {
                        let mut div = bottom.append_element(el("div").attrs(kw! { class_: "gramlot-chat-toolbar", role: "toolbar", aria_label: "Chat controls", display: "flex", align_items: "center", gap: "8px", height: "44px", padding: "0 14px", box_sizing: "border-box" }).a("data-chat-toolbar", gramlot_rust_server::recipe::boolean(true)));
                        chat_ui::attachment_button(&mut div);
                        {
                            let mut div_child = div.div(kw! { display: "flex", align_items: "center", gap: "10px", flex: 1, min_width: 0, overflow_x: "auto" });
                            let mut settings = div_child.formlet(kw! { columns: 3, lbl_position: "L", flex_shrink: 0 });
                            {
                                let mut select = settings.select(kw! { lbl: "Chat", value: "^.settings.model", id: "chat-model", aria_label: "Chat model", disabled: "^.pending" });
                                for model in &models.chat {
                                    select
                                        .option(kw! {value:model.id.clone()})
                                        .set_text(&model.name);
                                }
                            }
                            {
                                let mut select = settings.select(kw! { lbl: "Image", value: "^.settings.imageModel", id: "image-model", aria_label: "Image model", disabled: "^.pending" });
                                for (id, name) in &models.images {
                                    select.option(kw! {value:id.clone()}).set_text(name);
                                }
                            }
                            {
                                let mut select = settings.select(kw! { lbl: "Effort", value: "^.settings.effort", id: "chat-effort", aria_label: "Effort", disabled: "^.pending" });
                                select.option(kw! { value: "default" }).set_text("Auto");
                                select.option(kw! { value: "low", disabled: models.effort_binding("low") }).set_text("low");
                                select.option(kw! { value: "medium", disabled: models.effort_binding("medium") }).set_text("medium");
                                select.option(kw! { value: "high", disabled: models.effort_binding("high") }).set_text("high");
                                select.option(kw! { value: "xhigh", disabled: models.effort_binding("xhigh") }).set_text("xhigh");
                                select.option(kw! { value: "max", disabled: models.effort_binding("max") }).set_text("max");
                            }
                            {
                                let mut button = div_child.button(kw! { icon: "cancel", aria_label: "Clear draft", title: "Clear draft", class_: "button--quiet", disabled: "^.pending" });
                                button.dataController(kw! { func: "clearDraft" });
                            }
                        }
                        chat_ui::send_button(&mut div);
                    }
                }
                chat_ui::composer_center(&mut frame_pane);
            }
        }
        frame_pane.dataBinder(kw! { destination_path: ".settings", server_path: "settings" });
        frame_pane.dataController(kw! { func: "modelChanged", model: "^.settings.model" });
        frame_pane
            .dataSetter(kw! { destination_path: ".basePrompt", value: providers::BASE_PROMPT });
        frame_pane
            .dataBinder(kw! { destination_path: ".configuration", server_path: "configuration" });
        frame_pane.dataBinder(kw! { destination_path: ".notice", server_path: "notice" });
        frame_pane.dataBinder(kw! { destination_path: ".turns", server_path: "turns" });
        {
            let mut right = frame_pane.contentPane(kw! { region: "right", display: "flex", flex_direction: "row", width: "340px", drawer: "^.contextOpen:={} ? true : 'close'", drawer_label: "Settings", drawer_icon: "settings", drawer_onclick: "this.SET('.contextOpen', show);", node_label: "right" });
            {
                let mut content_pane = right
                    .contentPane(kw! { padding: "22px", overflow: "auto" });
                content_pane.h3(kw! {}).set_text("Chat settings");
                content_pane.p(kw! {  }).set_text("Applied to the next message when you leave a field. New conversation resets these settings.");
                let mut fields = content_pane.formlet(kw! { columns: 1 });
                fields.input(kw! { lbl: "Chat title", value: "^.configuration.title", id: "chat-title", aria_label: "Chat title", maxlength: 160, disabled: "^.pending" });
                fields.textarea(kw! { lbl: "Instructions for this chat", value: "^.configuration.instructions", id: "chat-instructions", aria_label: "Instructions for this chat", height: "150px", maxlength: 12000, disabled: "^.pending", placeholder: "Role, tone, objectives and preferences…" });
                fields.textarea(kw! { lbl: "Background notes", value: "^.configuration.notes", id: "chat-notes", aria_label: "Background notes", height: "100px", maxlength: 8000, disabled: "^.pending", placeholder: "Useful information for this conversation…" });
                {
                    let mut details = content_pane.details(kw! {});
                    details
                        .summary(kw! {})
                        .set_text("Common application prompt · read only");
                    details.textarea(kw! { value: "^.basePrompt", readonly: true, aria_label: "Common application prompt", height: "260px" });
                }
                content_pane.div(kw! { lbl: "Completed turns", id: "turn-count" }).set_text("^.turns");
                content_pane.p(kw! {  }).set_text("The server sends all completed turns and their attachments with each message. New conversation clears the history.");
                content_pane.h4(kw! {}).set_text("Attachments");
                content_pane.p(kw! {  }).set_text("Use + for images, PDF and UTF-8 text/code. Up to 5 files; 2 MiB per file, 1 MiB for text, 4 MiB total. Attachments are sent to Claude when you send the message.");
                content_pane.h4(kw! {}).set_text("Images");
                content_pane.p(kw! {  }).set_text("Ask naturally to draw or generate an image. The assistant uses the selected image model. /image is also available.");
                content_pane.p(kw! {  }).set_text("Output: 1024 × 1024 PNG, draft quality. Claude receives the description, not the image pixels.");
                content_pane.h4(kw! {}).set_text("Temperature");
                content_pane.input(kw! { r#type: "number", id: "chat-temperature", aria_label: "Temperature", disabled: true, placeholder: "Unavailable", title: "The current Anthropic API does not accept temperature." });
                content_pane
                    .p(kw! {})
                    .set_text("Unavailable in the current Anthropic API.");
                content_pane.p(kw! {}).set_text(
                    "The chat waits for the complete answer. History lasts for this page only.",
                );
            }
        }
    }
    page
}

use base64::{engine::general_purpose::STANDARD, Engine};
use conversation::{bag, feedback, File};
use gramlot_rust_server::page_store::{Bag, Factory, PageStore, Value};
use serde_json::Value as Json;
pub const PAGE_STORE: Option<Factory> = Some(store);
fn config() -> Bag {
    bag(&[
        ("title", "".into()),
        ("instructions", "".into()),
        ("notes", "".into()),
    ])
}
fn store() -> PageStore {
    let attachments = conversation::ChatFiles::default();
    let mut data = conversation::initial();
    // main and store see the same account model catalogue.
    if let Ok(models) = providers::models(true) {
        data.set_item(
            "settings",
            bag(&[
                ("model", models.chat[0].id.clone().into()),
                ("imageModel", models.images[0].0.clone().into()),
                ("effort", "default".into()),
            ]),
        )
        .unwrap();
        data.set_item("configuration", config()).unwrap();
        data.set_item("notice", "").unwrap();
        data.set_item("turns", 0).unwrap();
    }
    let mut history = Vec::new();
    let mut usage = providers::Usage::default();
    PageStore::new(data, &[]).with_chat_files(attachments.clone()).on(conversation::REQUEST, move |data| {
        let reset = conversation::text(data, "chats.main.request.action") == "reset"
            && conversation::string(data, "chats.main.request.id")
                != conversation::string(data, "chats.main.response.id");
        if reset {
            history.clear()
        }
        conversation::receive(
            &attachments,
            data,
            |data, text, files| {
                let result = answer(&attachments, data, text, files, &mut history, &mut usage);
                if let Err(message) = &result {
                    data.set_item("notice", message.clone())
                        .map_err(|e| e.to_string())?
                }
                result
            },
            |d| {
                d.set_item("configuration", config())?;
                d.set_item("turns", 0)?;
                d.set_item("notice", "")
            },
        )
    })
}
fn content(text: &str, files: &[File]) -> Result<Json,String> {
    if files.is_empty() {
        return Ok(json!(text));
    }
    if files.iter().map(|f| f.size as u128).sum::<u128>() > 24 << 20 {
        return Err("The attachments exceed the model context budget.".into());
    }
    let mut blocks = Vec::new();
    for f in files {
        let bytes = f.read()?;
        blocks.push(match f.media.as_str(){
            "text/plain"=>json!({"type":"text","text":format!("Attached file: {}\n{}",f.name,String::from_utf8_lossy(&bytes))}),
            "application/pdf"=>json!({"type":"document","title":f.name,"source":{"type":"base64","media_type":f.media,"data":STANDARD.encode(&bytes)}}),
            _=>json!({"type":"image","source":{"type":"base64","media_type":f.media,"data":STANDARD.encode(&bytes)}}),
        });
    }
    blocks.push(json!({"type":"text","text":if text.trim().is_empty(){"Describe the attached files."}else{text.trim()}}));
    Ok(json!(blocks))
}
fn answer(
    attachments: &conversation::ChatFiles,
    data: &mut Bag,
    text: &str,
    files: &[File],
    history: &mut Vec<Json>,
    usage: &mut providers::Usage,
) -> conversation::Reply {
    let models = providers::models(true)?;
    if text.chars().count() > 8000 {
        return Err("Enter a message between 1 and 8000 characters.".into());
    }
    let mut system = providers::BASE_PROMPT.to_string();
    for (k, label, max) in [
        ("title", "Chat title", 160),
        ("instructions", "Instructions for this chat", 12000),
        ("notes", "Background notes supplied by the user", 8000),
    ] {
        let value = conversation::string(data, &format!("configuration.{k}"))
            .filter(|v| v.chars().count() <= max)
            .ok_or_else(|| format!("Chat {k} must be text no longer than {max} characters."))?;
        system.push_str(&format!("\n{label}:\n{value}"));
    }
    let model = conversation::text(data, "settings.model").to_owned();
    let effort = conversation::text(data, "settings.effort").to_owned();
    let image_model = conversation::text(data, "settings.imageModel").to_owned();
    let user = json!({"role":"user","content":content(text,files)?});
    let mut messages = history.clone();
    messages.push(user.clone());
    let mut warning = String::new();
    let mut image = None;
    usage.count(false)?;
    let mut generate = |data: &mut Bag, prompt: &str| -> Result<String, String> {
        usage.count(true)?;
        if !models.images.iter().any(|(id, _)| id == &image_model) {
            return Err("Select an available image model.".into());
        }
        if prompt.trim().is_empty() {
            return Err("Write a description after /image.".into());
        }
        feedback(data, "Generating your image with OpenAI…")?;
        let response = providers::api(
            false,
            "images/generations",
            Some(
                &json!({"model":image_model,"prompt":prompt,"n":1,"size":"1024x1024","quality":"low","output_format":"png"}),
            ),
        )?;
        let png = response["data"][0]["b64_json"]
            .as_str()
            .ok_or("OpenAI returned no image.")?;
        if !STANDARD
            .decode(png)
            .is_ok_and(|b| b.starts_with(b"\x89PNG\r\n\x1a\n"))
        {
            return Err("OpenAI returned an unexpected image format.".into());
        }
        feedback(data, "Image ready · completing the reply…")?;
        attachments.image_url(&STANDARD.decode(png).map_err(|e|e.to_string())?)
    };
    let (command, prompt) = text.trim().split_once(' ').unwrap_or((text.trim(), ""));
    let response = if command == "/image" {
        if !files.is_empty() {
            return Err("Use a chat message to read attachments. /image creates a new image without editing attachments.".into());
        }
        image = Some(generate(data, prompt)?);
        format!("Generated image: {prompt}")
    } else {
        let model = models
            .chat
            .iter()
            .find(|m| m.id == model)
            .ok_or("Select an available model.")?;
        if effort != "default" && !model.efforts.contains(&effort) {
            return Err("The selected model does not support this effort level.".into());
        }
        if serde_json::to_vec(&messages).unwrap().len() > 24 << 20 {
            return Err(
                "This conversation exceeds the attachment context limit. Start a new conversation."
                    .into(),
            );
        }
        let tools: Json =
            serde_json::from_str(include_str!("../../../trials/chat/anthropic_chat.tools.json")).unwrap();
        let mut params = json!({"model":model.id,"max_tokens":4096,"messages":messages,"system":system,"tools":[tools["IMAGE_TOOL"]],"tool_choice":{"type":"auto","disable_parallel_tool_use":true}});
        if effort != "default" {
            params["output_config"] = json!({"effort":effort})
        }
        feedback(data, "Thinking with Anthropic…")?;
        let first = providers::api(true, "v1/messages", Some(&params))?;
        if first["stop_reason"] == "tool_use" {
            let calls: Vec<_> = first["content"]
                .as_array()
                .ok_or("Missing tool call")?
                .iter()
                .filter(|c| c["type"] == "tool_use")
                .collect();
            if calls.len() != 1 || calls[0]["name"] != "generate_image" {
                return Err("The model requested an unsupported tool operation.".into());
            }
            if !calls[0]["input"]
                .as_object()
                .is_some_and(|args| args.len() == 1 && args.contains_key("prompt"))
            {
                return Err("The image tool returned invalid arguments.".into());
            }
            let prompt = calls[0]["input"]["prompt"]
                .as_str()
                .filter(|s| !s.trim().is_empty() && s.chars().count() <= 8000)
                .ok_or("The image description must contain between 1 and 8000 characters.")?;
            image = Some(generate(data, prompt)?);
            messages.push(json!({"role":"assistant","content":first["content"]}));
            messages.push(json!({"role":"user","content":[{"type":"tool_result","tool_use_id":calls[0]["id"],"content":format!("Success: the image was generated and embedded in the chat. Description: {prompt}")}]}));
            params["messages"] = json!(messages);
            params["tool_choice"] = json!({"type":"none"});
            match providers::api(true, "v1/messages", Some(&params))
                .and_then(|r| providers::reply_text(&r))
            {
                Ok(s) => format!("{s}\n\nImage: {prompt}"),
                Err(_) => {
                    warning = "Image created. The assistant could not complete its text follow-up."
                        .into();
                    format!("Generated image: {prompt}")
                }
            }
        } else {
            providers::reply_text(&first)?
        }
    };
    feedback(data, "Preparing the response…")?;
    history.push(user);
    history.push(json!({"role":"assistant","content":response}));
    data.set_item("turns", history.len() / 2)
        .map_err(|e| e.to_string())?;
    data.set_item("notice", warning)
        .map_err(|e| e.to_string())?;
    Ok(image.map_or_else(
        || Value::from(response.clone()),
        |png| conversation::image_reply(&response, &png),
    ))
}
