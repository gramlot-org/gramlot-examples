use gramlot_rust_server::{
    kw,
    recipe::{El, Pane, SourceReference},
};
use serde_json::json;

pub fn main() -> Vec<El> {
    let target_1 = SourceReference::new();
    let target_2 = SourceReference::new();

    let mut page = Vec::new();
    let mut page_main = page.main(kw! { class: "example-page stack", datapath: "messages" });
    page_main.textbox(kw! { lbl: "Message", id: "message", value: "^.text", live: true });
    let mut button = page_main.button(kw! { id: "direct" });
    button.set_text("Direct controller");
    button.dataController(kw! { func: "save", text: "=.text" });
    let mut button_2 = page_main.button(kw! { id: "publish" });
    button_2.set_text("Publish");
    button_2.dataController(kw! { func: "publishMessage", text: "=.text" });
    page_main.dataController(kw! { func: "save", subscribe_saved: true });
    page_main.p(kw! { id: "summary" }).set_text("^.summary");
    let mut button_3 = page_main.button(kw! { id: "ask" });
    button_3.set_text("Ask, then publish");
    button_3.dataController(kw! {
        func: "publishMessage",
        _ask: json!({"title":"Message","fields":[{"name":"text","lbl":"Message","required":true}]}),
        text: "=.text",
    });
    page_main.h2(kw! {}).set_text("Two independent receivers");
    let mut section = page_main.section(kw! { class: "card stack", datapath: ".left" });
    section.h3(kw! {}).set_text("Left");
    section
        .dataController(kw! { func: "receive", selfsubscribe_refresh: true })
        .with_reference(&target_1);
    let mut button_4 = section.button(kw! { id: "send-left" });
    button_4.set_text("Send to left");
    button_4.dataController(kw! {
        func: "sendToNode", target: target_1.node_attr(),
        text: "=.text",
    });
    section
        .p(kw! { id: "received-left" })
        .set_text("^.received");
    let mut section_2 = page_main.section(kw! { class: "card stack", datapath: ".right" });
    section_2.h3(kw! {}).set_text("Right");
    section_2
        .dataController(kw! { func: "receive", selfsubscribe_refresh: true })
        .with_reference(&target_2);
    let mut button_5 = section_2.button(kw! { id: "send-right" });
    button_5.set_text("Send to right");
    button_5.dataController(kw! {
        func: "sendToNode", target: target_2.node_attr(),
        text: "=.text",
    });
    section_2
        .p(kw! { id: "received-right" })
        .set_text("^.received");
    page
}
