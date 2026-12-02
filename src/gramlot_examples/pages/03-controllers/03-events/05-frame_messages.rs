use gramlot_rust_server::{
    kw,
    recipe::{El, Pane, SourceReference},
};

pub fn main() -> Vec<El> {
    let target_1 = SourceReference::new();

    let mut page = Vec::new();
    let mut page_main = page.main(kw! { class: "example-page stack", datapath: "frames" });
    page_main.textbox(kw! { lbl: "Message", id: "message", value: "^.text", live: true });
    let mut section = page_main.section(kw! { hidden: "^.child", class: "stack" });
    section
        .iframe(
            kw! { id: "detail", title: "Child page", src: "^.frame_url", class: "frame-preview" },
        )
        .with_reference(&target_1);
    let mut button = section.button(kw! { id: "send-child" });
    button.set_text("Send to child");
    button.dataController(kw! {
        func: "sendChild", target: target_1.node_attr(), text: "=.text",
    });
    let mut button_2 = page_main.button(kw! { id: "reply", visible: "^.child" });
    button_2.set_text("Reply to parent");
    button_2.dataController(kw! { func: "reply", text: "=.text", child: "=.child" });
    page_main.p(kw! { id: "received" }).set_text("^.received");
    page_main.dataController(kw! { func: "receive", subscribe_message: true });
    page_main.dataController(kw! { func: "setup", _onStart: true });
    page
}
