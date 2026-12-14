use gramlot_rust_server::{kw, recipe::Pane};
use gramlot_rust_server::{
    page_store::{Factory, PageStore},
    recipe::El,
};

pub const PAGE_STORE: Option<Factory> = Some(PageStore::default);

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut div = page.contentPane(kw! { class: "stack", padding: "24px", gap: "16px" });
    div.a(kw! {
        href: "./02_customer_lookup", target: "_blank", rel: "opener", id: "open-sender",
    })
    .set_text("Open sender window");
    div.h2(kw! {}).set_text("Recipient page");
    div.iframe(kw! {
        src: "./02_customer_lookup", id: "recipient-page",
        title: "Recipient customer page", width: "100%", height: "650px",
    });
    page
}
