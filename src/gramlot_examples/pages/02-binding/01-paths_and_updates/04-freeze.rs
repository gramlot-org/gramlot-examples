use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut pane = page.div(kw! { class: "example-page stack", datapath: "board" });
    let mut actions = pane.menu(kw! { presentation: "bar" });
    for (label, method) in [
        ("Freeze", "freeze"),
        ("Increment Data count", "add"),
        ("Remove last item", "removeLast"),
        ("Thaw", "thaw"),
    ] {
        actions.menuline(kw! { caption: label, id: method, action: method });
    }
    pane.p(kw! { id: "frozen", mask: "Structural updates frozen: {}", class: "muted" })
        .set_text("^.frozen");
    let mut board = pane.section(kw! { nodeId: "board", class: "card stack" });
    board.h2(kw! {}).set_text("A branch that can be frozen");
    board.p(kw! { id: "count" }).set_text("^.count");
    let mut items = board.ul(kw! { nodeId: "items", id: "items" });
    for number in [1, 2, 3] {
        items.li(kw! {}).set_text(format!("Item {}", number));
    }
    page
}
