#[path = "../../../trials/chat/chat_ui.rs"]
mod chat_ui;
#[path = "../../../trials/chat/conversation.rs"]
mod conversation;
use gramlot_rust_server::{
    bag::{Bag as DataBag, BagNode},
    kw,
    recipe::{el, source, El, Pane},
};
use serde_json::json;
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
                    let mut root = Vec::new();
                    order_panel(&mut root);
                    return source(root).map(Into::into);
                }
                Ok(text.into())
            },
            |_| Ok(()),
        )
    })
}

fn order_panel(root: &mut impl Pane) {
    let mut panel = root.div(kw! { class_: "order-panel", datapath: ".order" });
    panel.dataSetter(kw! { destination_path: ".confirmed", value: false });
    panel.dataSetter(kw! { destination_path: ".vat", value: 22 });
    panel.dataSetter(kw! { destination_path: ".customer.shipping", value: "standard" });
    panel.dataSetter(kw! { destination_path: ".items.rows", value: initial_rows() });
    let mut tabs = panel.tabContainer(kw! { height: "320px" });
    customer_tab(&mut tabs.contentPane(kw! { node_label: "customer", title: "Customer", padding: "12px" }));
    items_tab(&mut tabs.contentPane(kw! { node_label: "items", title: "Items" }));
    summary_tab(&mut tabs.contentPane(kw! { node_label: "summary", title: "Summary", padding: "12px" }));
}

fn initial_rows() -> DataBag {
    [("r1", "Notebook", 2, 4.5), ("r2", "Pen", 10, 1.2), ("r3", "Folder", 3, 2.75)]
        .into_iter()
        .map(|(label, product, quantity, price)| {
            BagNode::new(
                label,
                DataBag::from([
                    BagNode::new("product", json!(product)),
                    BagNode::new("quantity", json!(quantity)),
                    BagNode::new("price", json!(price)),
                ]),
            )
        })
        .collect()
}

fn customer_tab(pane: &mut impl Pane) {
    let mut form = pane.formlet(kw! { col_min_width: "12rem" });
    let locked = "^.confirmed";
    form.textbox(kw! { value: "^.customer.name", lbl: "Name", validate_notnull: true,
        validate_notnull_error: "The name is required.", disabled: locked });
    form.textbox(kw! { value: "^.customer.email", lbl: "Email", validate_email: true, disabled: locked });
    form.dateTextBox(kw! { value: "^.customer.delivery", lbl: "Delivery date", disabled: locked });
    form.filteringSelect(kw! { value: "^.customer.shipping", lbl: "Shipping", disabled: locked,
        values: "standard:Standard,express:Express,pickup:Pickup" });
    form.textBoxArea(kw! { value: "^.customer.notes", lbl: "Notes", rows: 2, disabled: locked });
}

fn items_tab(pane: &mut impl Pane) {
    let mut frame = pane.frameGrid(kw! {
        datapath: ".items", storepath: ".rows", rowMode: "values", footer: true,
        selectionMode: "multi", addrow: true, addrow_defaults: json!({"quantity": 1, "price": 0}),
        delrow: true, height: "270px",
    });
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { name: "Product", width: "150px", edit: true, field: "product" });
    columns.column(kw! { name: "Qty", dtype: "L", width: "70px", edit: true, field: "quantity" });
    columns.column(kw! { name: "Price", dtype: "N", format: "0.00", width: "90px", edit: true, field: "price" });
    columns.column(kw! { name: "Total", dtype: "N", format: "0.00", width: "100px",
        formula: "quantity * price", calculated: true, totalize: true, field: "total" });
}

fn summary_tab(pane: &mut impl Pane) {
    pane.dataFormula(kw! { rows: "^.items.rows", _onBuilt: true,
        result_path: ".summary.rows", formula: "rows.getNodes().length" });
    pane.dataFormula(kw! { total: "^.items.totalize.total", vat: "^.vat", _onBuilt: true,
        result_path: ".summary.gross", formula: "Math.round(total * (1 + vat / 100) * 100) / 100" });
    let mut form = pane.formlet(kw! { col_min_width: "12rem" });
    form.span(kw! { lbl: "Customer" }).set_text("^.customer.name");
    form.span(kw! { lbl: "Rows" }).set_text("^.summary.rows");
    form.span(kw! { lbl: "Total" }).set_text("^.items.totalize.total");
    form.numberTextBox(kw! { value: "^.vat", lbl: "VAT %", disabled: "^.confirmed" });
    form.span(kw! { lbl: "Gross" }).set_text("^.summary.gross");
    form.span(kw! { lbl: "Confirmed" }).set_text("^.confirmed");
    let mut button = pane.button(kw! { disabled: "^.confirmed" });
    button.set_text("Confirm");
    button.dataController(kw! { func: "confirmOrder" });
}
