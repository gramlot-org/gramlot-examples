#[path = "../../../trials/chat/chat_ui.rs"]
mod chat_ui;
#[path = "../../../trials/chat/conversation.rs"]
mod conversation;
use gramlot_rust_server::{
    kw,
    recipe::{el, El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    {
        let mut frame_pane =
            page.framePane(kw! { datapath: "chat", height: "100dvh", id: "base-chat" });
        chat_ui::initial_data(&mut frame_pane);
        frame_pane.dataBinder(kw! { destination_path: ".conversation", server_path: "chats.main" });
        frame_pane
            .dataController(kw! { func: "chatCompleted", response: "^.conversation.response" });
        {
            let mut top = frame_pane.contentPane(kw! { region: "top", display: "flex", flex_direction: "column", height: "44px", node_label: "top" });
            {
                let mut bar = top.menu(kw! { presentation: "bar", aria_label: "Conversation commands" });
                bar.menuline(kw! { group: true }).strong(kw! {}).set_text("Gramlot chat");
                bar.spacer(kw! { flex: 1 });
                let mut commands = bar.menuline(kw! { group: true });
                {
                    let mut button = commands.button(kw! { disabled: "^.pending" });
                    button.set_text("New conversation");
                    button.dataController(kw! { func: "chatReset", chat_id: "main" });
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
                let mut frame_pane =
                    bottom.append_element(el("framePane").attrs(kw! { height: "100%" }).a(
                        "data-chat-composer",
                        gramlot_rust_server::recipe::boolean(true),
                    ));
                {
                    let mut top = frame_pane.append_element(el("contentPane").attrs(kw! { region: "top", display: "flex", flex_direction: "column", height: "26px", node_label: "top" }).a("data-chat-top", gramlot_rust_server::recipe::boolean(true)));
                    top.div(kw! { padding: "4px 16px", font_size: "13px" })
                        .set_text("Echo server · Use “Source example” for an interactive reply");
                }
                {
                    let mut bottom = frame_pane.contentPane(kw! { region: "bottom", display: "flex", flex_direction: "column", height: "44px", node_label: "bottom" });
                    {
                        let mut div = bottom.append_element(el("div").attrs(kw! { class_: "gramlot-chat-toolbar", role: "toolbar", aria_label: "Chat controls", display: "flex", align_items: "center", gap: "8px", height: "44px", padding: "0 14px", box_sizing: "border-box" }).a("data-chat-toolbar", gramlot_rust_server::recipe::boolean(true)));
                        chat_ui::attachment_button(&mut div);
                        {
                            let mut div_child = div.div(kw! { display: "flex", align_items: "center", gap: "10px", flex: 1, min_width: 0, overflow_x: "auto" });
                            {
                                let mut button =
                                    div_child.button(kw! { disabled: "^.pending" });
                                button.set_text("Source example");
                                button.dataController(kw! { func: "sendExample", chat_id: "main" });
                            }
                            div_child
                                .span(kw! { font_size: "12px", opacity: 0.7 })
                                .set_text("No API keys · Source + PageStore + WebSocket");
                        }
                        chat_ui::send_button(&mut div);
                    }
                }
                chat_ui::composer_center(&mut frame_pane);
            }
        }
    }
    page
}

use gramlot_rust_server::page_store::{Factory, PageStore};
pub const PAGE_STORE: Option<Factory> = Some(store);
fn store() -> PageStore {
    let attachments = conversation::ChatFiles::default();
    PageStore::new(conversation::initial(), &[]).with_chat_files(attachments.clone()).on(conversation::REQUEST, move |data| {
        conversation::receive(
            &attachments,
            data,
            |data, text, _| {
                use std::{thread::sleep, time::Duration};
                conversation::feedback(
                    data,
                    &format!(
                        "Processing your {} character message…",
                        text.chars().count()
                    ),
                )?;
                sleep(Duration::from_millis(600));
                conversation::feedback(data, "Working on it…")?;
                sleep(Duration::from_millis(600));
                conversation::feedback(data, "Finishing…")?;
                sleep(Duration::from_millis(400));
                if text.trim() == "/source" {
                    let wire = include_str!(env!("GRAMLOT_ORDER_SOURCE"));
                    return gramlot_rust_server::bag::read_bag(wire.trim())
                        .map(Into::into);
                }
                Ok(text.into())
            },
            |_| Ok(()),
        )
    })
}
