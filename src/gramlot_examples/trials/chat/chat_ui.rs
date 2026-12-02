use gramlot_rust_server::{
    bag::{Bag as DataBag, BagNode},
    kw,
    recipe::{el, Pane},
};
use serde_json::json;
pub fn messages(parent: &mut impl Pane) {
    {
        let mut chat_messages = parent.chatMessages(kw! { height: "100%", min_height: 0 });
        chat_messages.dataController(
            kw! { func: "chatRender", messages: "^.conversation.messages", _onBuilt: true },
        );
    }
}
pub fn attachment_button(parent: &mut impl Pane) {
    {
        let mut button = parent.button(kw! { icon: "new", aria_label: "Add files or images", title: "Add files or images", class_: "button--quiet", font_size: "24px", width: "36px", height: "36px", style: "--gramlot-touch-target:36px;--gramlot-button-padding:0;--gramlot-field-height:36px;", picking: "^.picking", disabled: "^.pending:={} || {picking}" });
        button.dataController(kw! { func: "chatPickAttachments" });
    }
}
pub fn send_button(parent: &mut impl Pane) {
    {
        let mut button = parent.button(kw! { aria_label: "Send", title: "Send message", class_: "gramlot-chat-send", font_size: "16px", flex_shrink: 0, style: "--gramlot-radius-sm:50%;--gramlot-button-padding:9px;--gramlot-button-gap:0px;--gramlot-field-height:36px;--gramlot-touch-target:36px;", width: "36px", height: "36px", chat_id: "main", ready: "^.conversation.ready", draft: "^.draft", attachments: "^.attachments", picking: "^.picking", disabled: "^.pending:={} || {picking} || !{ready} || (!{draft}.trim() && !{attachments}.length)" });
        button.span(kw! { class_: "gramlot-chat-send-icon", aria_hidden: "true" });
        button.dataController(kw! { func: "chatSend", chat_id: "main" });
    }
}
pub fn composer_center(parent: &mut impl Pane) {
    {
        let mut center = parent.contentPane(kw! { region: "center", node_label: "center" });
        {
            let mut content_pane = center.contentPane(kw! { overflow: "hidden" });
            {
                let mut div = content_pane.div(kw! { display: "flex", flex_direction: "column", padding: "4px 10px", gap: "4px" });
                div.dataFormula(kw! { pending: "^.pending", feedback: "^.conversation.feedback", _init: true, result_path: ".status", formula: "pending ? (feedback || \"Sending to the server…\") : \"\"" });
                div.append_element(el("div").attrs(kw! { class_: "gramlot-chat-status", role: "status", aria_live: "polite", display: "^.status:={} ? \"flex\" : \"none\"", height: "22px", min_height: "22px", overflow: "hidden", white_space: "nowrap", text_overflow: "ellipsis", font_size: "13px", node_label: "chatFeedback" }).a("data-pending", "^.pending")).set_text("^.status");
                div.textarea(kw! { value: "^.draft", live: true, aria_label: "Message", placeholder: "Write a message…", class_: "gramlot-chat-editor", connect_onkeydown: "chatDraftKey", rows: 1, min_height: "44px", height: "44px", line_height: "20px", resize: "none", width: "100%", box_sizing: "border-box", border_radius: "18px", padding: "10px 14px" });
                {
                    let mut div_child = div.div(
                        kw! { display: "flex", gap: "6px", overflow_x: "auto", max_height: "76px" },
                    );
                    div_child.dataController(kw! { func: "chatRenderAttachments", attachments: "^.attachments", _onBuilt: true });
                }
                div.dataController(kw! { func: "chatResize", draft: "^.draft", status: "^.status", error: "^.error", attachments: "^.attachments", _onBuilt: true });
                div.span(kw! { role: "alert", hidden: "^.error:=!{}", font_size: "12px" })
                    .set_text("^.error");
            }
        }
    }
}
pub fn initial_data(parent: &mut impl Pane) {
    parent.dataSetter(kw! { destination_path: ".conversation", value: DataBag::from([BagNode::new("messages", DataBag::default()), BagNode::new("ready", json!(false)), BagNode::new("request", serde_json::Value::Null), BagNode::new("response", serde_json::Value::Null), BagNode::new("feedback", json!(""))]) });
    parent.dataSetter(kw! { destination_path: ".messageData", value: DataBag::default() });
    parent.dataSetter(kw! { destination_path: ".draft", value: "" });
    parent.dataSetter(kw! { destination_path: ".pending", value: false });
    parent.dataSetter(kw! { destination_path: ".requestId", value: "" });
    parent.dataSetter(kw! { destination_path: ".error", value: "" });
    parent.dataSetter(kw! { destination_path: ".attachments", value: DataBag::default() });
    parent.dataSetter(kw! { destination_path: ".picking", value: false });
    parent.dataSetter(kw! { destination_path: ".composerHeight", value: 96 });
}
