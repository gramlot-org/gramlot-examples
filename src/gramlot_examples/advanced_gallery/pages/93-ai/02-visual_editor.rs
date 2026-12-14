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
    let models = match providers::models(false) {
        Ok(models) => models,
        Err(error) => return providers::unavailable(&error),
    };
    if let Err(error) = documentation::docs() {
        return providers::unavailable(&error);
    }
    let mut editor = page.append_element(
        el("VisualEditor").attrs(kw! { datapath: "__editor", dataRoot: "", height:"100dvh" }),
    );
    {
        let mut pane = editor.append_element(el("pane"));
        pane.dataSetter(kw! { destination_path: ".chatOpen", value: true });
        pane.dataBinder(kw! { destination_path: ".assistant", server_path: "editing" });
        pane.dataController(kw! { func: "assistantApply", operations: "^.assistant.operations" });
        pane.dataController(kw! { func: "assistantState", active: "^.assistant.active" });
    }
    {
        let mut frame = editor.append_element(el("frame"));
        {
            let mut right = frame.contentPane(kw! { region: "right", display: "flex", flex_direction: "row", width: "^.codeOpen:={} === true ? 'min(720px, calc(100vw - 42px))' : 'min(340px, 35vw)'", hidden: "^.chatOpen:=!{}", splitter: true, minSize: 320, title: "Chat", detachable: true, class_: "visual-editor-chat", node_label: "right" });
            {
                let mut frame_pane = right.framePane(kw! { datapath: ".chat", height: "100%", width: "100%", min_width: 0, flex: 1, design: "sidebar", id: "visual-editor-chat" });
                chat_ui::initial_data(&mut frame_pane);
                frame_pane.dataBinder(
                    kw! { destination_path: ".conversation", server_path: "chats.main" },
                );
                frame_pane.dataController(
                    kw! { func: "chatCompleted", response: "^.conversation.response" },
                );
                frame_pane.contentPane(kw! { region: "top", display: "flex", flex_direction: "row", height: "28px", align_items: "center", node_label: "top" });
                {
                    let mut center =
                        frame_pane.contentPane(kw! { region: "center", node_label: "center" });
                    chat_ui::messages(&mut center);
                }
                {
                    let mut bottom = frame_pane.contentPane(kw! { region: "bottom", display: "flex", flex_direction: "column", height: "^.composerHeight", splitter: false, node_label: "bottom" });
                    {
                        let mut frame_pane =
                            bottom.append_element(el("framePane").attrs(kw! { height: "100%" }).a(
                                "data-chat-composer",
                                gramlot_rust_server::recipe::boolean(true),
                            ));
                        {
                            let mut top = frame_pane.append_element(el("contentPane").attrs(kw! { region: "top", display: "flex", flex_direction: "column", height: "22px", node_label: "top" }).a("data-chat-top", gramlot_rust_server::recipe::boolean(true)));
                            top.div(kw! { role: "status", font_size: "11px", padding: "2px 12px", overflow: "hidden", white_space: "nowrap", text_overflow: "ellipsis" }).set_text("^#visualEditor.assistantStatus");
                        }
                        {
                            let mut bottom = frame_pane.contentPane(kw! { region: "bottom", display: "flex", flex_direction: "column", height: "44px", node_label: "bottom" });
                            {
                                let mut div = bottom.append_element(el("div").attrs(kw! { class_: "gramlot-chat-toolbar", role: "toolbar", aria_label: "Chat controls", display: "flex", align_items: "center", gap: "8px", height: "44px", padding: "0 14px", box_sizing: "border-box" }).a("data-chat-toolbar", gramlot_rust_server::recipe::boolean(true)));
                                chat_ui::attachment_button(&mut div);
                                {
                                    let mut div_child = div.div(kw! { display: "flex", align_items: "center", gap: "10px", flex: 1, min_width: 0, overflow_x: "auto" });
                                    {
                                        let mut select = div_child.select(kw! { value: "^#visualEditor.editingMode", aria_label: "Editing target", width: "76px", min_width: 0, title: "Editing target" });
                                        select.option(kw! { value: "source" }).set_text("Source");
                                    }
                                    {
                                        let mut select = div_child.select(kw! { value: "^#visualEditor.assistant.model", aria_label: "Editing model", width: "100px", min_width: 0, title: "Editing model" });
                                        for model in &models.chat {
                                            select
                                                .option(kw! {value:model.id.clone()})
                                                .set_text(model.name.trim_start_matches("Claude "));
                                        }
                                    }
                                }
                                chat_ui::send_button(&mut div);
                            }
                        }
                        chat_ui::composer_center(&mut frame_pane);
                    }
                }
            }
        }
    }
    {
        let mut rail = editor.append_element(el("rail"));
        {
            let mut menuline = rail.menuline(kw! { group: true });
            {
                let mut button = menuline.button(kw! { aria_label: "Chat", action: "this.SET('.chatOpen', !this.GET('.chatOpen'))", class_: "button--quiet visual-editor-tool", title: "^.chatOpen:={} ? 'Hide chat' : 'Show chat'" });
                button.span(kw! { class_: "visual-tool-icon", aria_hidden: "true", style: "mask-image:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M21%2011.5a8.5%208.5%200%200%201-8.5%208.5H4l-3%202V11.5a8.5%208.5%200%200%201%2017-0%22%20transform%3D%22translate%282%20-1%29%20scale%28.9%29%22/%3E%3Cpath%20d%3D%22M7%209h10M7%2013h7%22/%3E%3C/svg%3E\")" });
            }
        }
    }
    page
}

#[path = "../../../trials/visual_editor_chat/documentation.rs"]
mod documentation;
use conversation::{bag, feedback, text};
use gramlot_rust_server::{
    page_store::{Bag, BagError, Factory, PageStore, Value},
    upload::{Upload, SOURCE_IMPORT},
};
use serde_json::Value as Json;
use std::sync::{Arc, Mutex};
pub const UPLOADS: &[Upload] = &[SOURCE_IMPORT];
pub const PAGE_STORE: Option<Factory> = Some(store);
#[derive(Default)]
struct Assistant {
    usage: providers::Usage,
    active: Option<Run>,
    pending: Vec<Json>,
}
struct Run {
    run: Json,
    index: usize,
    model: String,
    instruction: String,
    messages: Vec<Json>,
    call: String,
    reads: usize,
}
fn data_value(b: &Bag, k: &str) -> Json {
    b.get_node(k)
        .and_then(|n| gramlot_rust_server::bag::encode_field(&n.value).ok())
        .unwrap_or(Json::Null)
}
fn outline(source: &str) -> Result<Json, String> {
    fn rows(b: &Bag) -> Vec<Json> {
        b.nodes().iter().map(|n|{
        let attrs:serde_json::Map<_,_>=n.attrs.iter().filter(|(k,_)|k.as_str()!="_meta").map(|(k,v)|(k.clone(),gramlot_rust_server::bag::encode_field(v).unwrap_or(Json::Null))).collect();
        json!({"label":n.label,"tag":n.node_tag,"attributes":attrs,"content":match &n.value {Value::Bag(b)=>json!(rows(b)),v=>gramlot_rust_server::bag::encode_field(v).unwrap_or(Json::Null)}})
    }).collect()
    }
    let b = gramlot_rust_server::bag::read_bag(source)?;
    Ok(json!(rows(&b)))
}
fn store() -> PageStore {
    let attachments = conversation::ChatFiles::default();
    let mut data = conversation::initial();
    if let Ok(models) = providers::models(false) {
        data.set_item(
            "editing",
            bag(&[
                ("context", Bag::new().into()),
                ("operations", Bag::new().into()),
                ("ack", Value::default()),
                ("active", false.into()),
                ("pendingRequest", "[]".into()),
                ("model", models.chat[0].id.clone().into()),
            ]),
        )
        .unwrap();
    }
    let state = Arc::new(Mutex::new(Assistant::default()));
    let ack = state.clone();
    PageStore::new(data, &[]).with_chat_files(attachments.clone())
        .on(conversation::REQUEST, move |data| {
            let mut state = state.lock().unwrap();
            if text(data, "chats.main.request.action") == "reset"
                && conversation::string(data, "chats.main.request.id")
                    != conversation::string(data, "chats.main.response.id")
            {
                state.pending.clear();
                state.active = None;
            }
            conversation::receive(
            &attachments,
                data,
                |d, t, files| {
                    if !files.is_empty() {
                        return Err("Use text instructions for this Source editing trial".into());
                    }
                    if state.active.is_some() {
                        return Err("An edit is already running".into());
                    }
                    let result = state.start(d, t);
                    if result.is_err() {
                        state.active = None;
                        d.set_item("editing.active", false)
                            .map_err(|e| e.to_string())?
                    }
                    result.map(Into::into)
                },
                |d| {
                    d.set_item("editing.operations", Bag::new())?;
                    d.set_item("editing.active", false)?;
                    d.set_item("editing.pendingRequest", "[]")
                },
            )
        })
        .on("editing.ack", move |data| {
            ack.lock().unwrap().acknowledge(data)
        })
}
impl Assistant {
    fn start(&mut self, data: &mut Bag, instruction: &str) -> Result<String, String> {
        let models = providers::models(false)?;
        let model = text(data, "editing.model").to_owned();
        if !models.chat.iter().any(|m| m.id == model) {
            return Err("Choose an available model".into());
        }
        if let Err(e) = self.usage.count(false) {
            return Ok(e);
        }
        let context = data
            .get_node("editing.context")
            .and_then(|n| n.value.as_bag())
            .ok_or("Missing editing context")?;
        let source = outline(text(context, "source"))?;
        let mode = text(context, "mode");
        if !mode.is_empty() && mode != "source" {
            return Err("This lesson edits Source".into());
        }
        let payload = json!({"instruction":instruction,"mode":data_value(context,"mode"),"language":data_value(context,"language"),"code":data_value(context,"code"),"codeWritable":false,"pendingRequest":self.pending,"selected":data_value(context,"selected"),"source":source,"metadata":serde_json::from_str::<Json>(text(context,"schema")).map_err(|_|"Invalid editor schema")?,"documentationIndex":documentation::docs()?.index()});
        self.active = Some(Run {
            run: data_value(context, "run"),
            index: 0,
            model,
            instruction: instruction.into(),
            messages: vec![json!({"role":"user","content":payload.to_string()})],
            call: String::new(),
            reads: 0,
        });
        data.set_item("editing.operations", Bag::new())
            .map_err(|e| e.to_string())?;
        data.set_item("editing.active", true)
            .map_err(|e| e.to_string())?;
        Ok(self.next(data)?.unwrap_or_else(|| {
            "Editing started. Each change is validated in the editor before I continue.".into()
        }))
    }
    fn next(&mut self, data: &mut Bag) -> Result<Option<String>, String> {
        let state = self.active.as_mut().ok_or("Missing editor run")?;
        let protocol: Json = serde_json::from_str(include_str!(
            "../../../trials/visual_editor_chat/assistant.tools.json"
        ))
        .unwrap();
        let mut assessed = state.index > 0;
        feedback(
            data,
            &if assessed {
                format!("Preparing change {}…", state.index + 1)
            } else {
                "Assessing request…".into()
            },
        )?;
        loop {
            let mut allowed = Vec::new();
            if !assessed {
                allowed.push(&protocol["ASSESS_TOOL"])
            } else if state.index < 12 {
                allowed.push(&protocol["EDIT_TOOL"])
            }
            if state.reads < 8 {
                allowed.push(&protocol["READ_TOOL"])
            }
            let choice = if allowed.is_empty() {
                allowed.push(&protocol["EDIT_TOOL"]);
                json!({"type":"none"})
            } else {
                json!({"type":"auto","disable_parallel_tool_use":true})
            };
            let params = json!({"model":state.model,"max_tokens":8192,"system":format!("{}{}",protocol["PREFLIGHT_SYSTEM"].as_str().unwrap(),protocol["SYSTEM"].as_str().unwrap()),"messages":state.messages,"tools":allowed,"tool_choice":choice});
            let answer = providers::api(true, "v1/messages", Some(&params))?;
            let blocks = &answer["content"];
            let mut finish = None;
            if answer["stop_reason"] == "end_turn" {
                finish = Some((providers::reply_text(&answer)?, !assessed))
            } else if answer["stop_reason"] == "tool_use" {
                let calls: Vec<_> = blocks
                    .as_array()
                    .ok_or("Invalid model reply")?
                    .iter()
                    .filter(|b| b["type"] == "tool_use")
                    .collect();
                if calls.len() != 1 {
                    return Err("Expected one tool operation at a time".into());
                }
                let call = calls[0];
                let args = &call["input"];
                let id = call["id"].as_str().ok_or("Missing tool call ID")?;
                let mut failed = false;
                let out = match call["name"].as_str() {
                    Some("assess_request") if !assessed => {
                        let msg = args["message"]
                            .as_str()
                            .filter(|s| !s.trim().is_empty())
                            .ok_or("Missing assessment")?;
                        match args["decision"].as_str() {
                            Some("edit") => assessed = true,
                            Some("clarify") => finish = Some((msg.into(), true)),
                            _ => return Err("Invalid Source assessment".into()),
                        }
                        json!({"mode":"source","editingAllowed":true})
                    }
                    Some("read_gramlot_doc") if state.reads < 8 => {
                        state.reads += 1;
                        match documentation::docs()?.read(args) {
                            Ok(doc) => {
                                feedback(
                                    data,
                                    &format!(
                                        "Reading {}: {}",
                                        doc["title"].as_str().unwrap_or(""),
                                        doc["section"].as_str().unwrap_or("Contents")
                                    ),
                                )?;
                                doc
                            }
                            Err(e) => {
                                failed = true;
                                json!({"error":e})
                            }
                        }
                    }
                    Some("edit_source") if assessed && state.index < 12 => {
                        let attrs = args.get("attributes");
                        if !args.as_object().is_some_and(|v| {
                            v.keys().all(|k| {
                                matches!(
                                    k.as_str(),
                                    "operation"
                                        | "path"
                                        | "parent"
                                        | "tag"
                                        | "label"
                                        | "attributes"
                                        | "text"
                                )
                            })
                        }) || !matches!(
                            args["operation"].as_str(),
                            Some("insert" | "update" | "move" | "remove")
                        ) || !args["path"].is_string()
                            || attrs.is_some_and(|v| {
                                !v.as_object().is_some_and(|a| {
                                    a.values().all(|v| !v.is_array() && !v.is_object())
                                })
                            })
                        {
                            return Err("Invalid Source operation".into());
                        }
                        state
                            .messages
                            .push(json!({"role":"assistant","content":blocks}));
                        state.call = id.into();
                        self.pending.clear();
                        data.set_item("editing.pendingRequest", "[]")
                            .map_err(|e| e.to_string())?;
                        data.set_item_with(
                            &format!("editing.operations.op_{}", state.index),
                            args.to_string(),
                            genro_bag::WriteOptions {
                                attrs: Some(genro_bag::Attrs::from([
                                    ("run".into(), state.run.clone().into()),
                                    ("index".into(), state.index.into()),
                                ])),
                                ..Default::default()
                            },
                        )
                        .map_err(|e| e.to_string())?;
                        return Ok(None);
                    }
                    _ => return Err("Unsupported or exhausted tool request".into()),
                };
                state
                    .messages
                    .push(json!({"role":"assistant","content":blocks}));
                state.messages.push(json!({"role":"user","content":[{"type":"tool_result","tool_use_id":id,"is_error":failed,"content":out.to_string()}]}));
            } else {
                return Err("The model did not complete its reply".into());
            }
            if let Some((message, clarify)) = finish {
                if clarify {
                    self.pending
                        .push(json!({"role":"user","content":state.instruction}));
                    self.pending
                        .push(json!({"role":"assistant","content":message}));
                } else {
                    self.pending.clear()
                }
                data.set_item("editing.pendingRequest", json!(self.pending).to_string())
                    .map_err(|e| e.to_string())?;
                self.active = None;
                data.set_item("editing.active", false)
                    .map_err(|e| e.to_string())?;
                feedback(data, "")?;
                return Ok(Some(message));
            }
        }
    }
    fn acknowledge(&mut self, data: &mut Bag) -> Result<(), BagError> {
        let Some(state) = self.active.as_mut() else {
            return Ok(());
        };
        let Some(Value::Bag(ack)) = data.get_item_static("editing.ack") else {
            return Ok(());
        };
        if data_value(&ack, "run") != state.run || data_value(&ack, "index") != json!(state.index) {
            return Ok(());
        }
        let outcome = if data_value(&ack, "stop") == true {
            Some(format!("Editing stopped: {}", text(&ack, "error")))
        } else {
            let payload = json!({"applied":data_value(&ack,"applied"),"error":text(&ack,"error"),"mode":"source","language":data_value(data,"editing.context.language"),"code":data_value(&ack,"code"),"selected":data_value(&ack,"selected"),"source":outline(text(&ack,"source")).map_err(BagError::Query)?});
            state.messages.push(json!({"role":"user","content":[{"type":"tool_result","tool_use_id":state.call,"is_error":data_value(&ack,"applied")!=true,"content":payload.to_string()}]}));
            state.index += 1;
            self.next(data).unwrap_or_else(|e| {
                Some(format!(
                    "Editing stopped: {e}. Applied changes remain visible."
                ))
            })
        };
        if let Some(message) = outcome {
            self.active = None;
            data.set_item("editing.active", false)?;
            data.set_item("chats.main.feedback", "")?;
            conversation::append(data, "assistant", message.into())?
        }
        Ok(())
    }
}
