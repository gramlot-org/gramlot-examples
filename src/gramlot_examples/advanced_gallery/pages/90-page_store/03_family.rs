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
        href: "./02_customer_lookup", target: "_blank", rel: "opener",
        id: "open-family-window",
    })
    .set_text("Open a connected customer window");
    div.h2(kw! {}).set_text("Direct iframe");
    div.iframe(kw! {
        src: "./02_customer_lookup", title: "Direct customer page",
        id: "direct-customer", width: "100%", height: "560px",
    });
    div.h2(kw! {}).set_text("Nested iframe");
    div.iframe(kw! {
        src: "./04_nested_branch", title: "Intermediate page with a customer iframe",
        id: "customer-branch", width: "100%", height: "700px",
    });
    page
}
