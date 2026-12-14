use gramlot_rust_server::{kw, recipe::Pane};
use gramlot_rust_server::{
    page_store::{Factory, PageStore},
    recipe::El,
};

pub const PAGE_STORE: Option<Factory> = Some(PageStore::default);

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut div = page.contentPane(kw! { class: "stack", padding: "12px", gap: "12px" });
    div.h2(kw! {}).set_text("Nested customer branch");
    div.p(kw! {}).set_text("This frame has a child of its own. The child uses the same publish API and needs no knowledge of the parent chain.");
    div.a(kw! {
        href: "./02_customer_lookup", target: "_blank", rel: "opener",
        id: "open-branch-window",
    })
    .set_text("Open a window from this branch");
    div.iframe(kw! {
        src: "./02_customer_lookup", title: "Nested customer page",
        id: "nested-customer", width: "100%", height: "560px",
    });
    page
}
