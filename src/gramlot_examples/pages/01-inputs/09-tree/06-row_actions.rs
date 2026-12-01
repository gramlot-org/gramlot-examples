use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut content = page.main(kw! { class: "example-page stack", datapath: "rowActionsDemo" });
    content
        .h2(kw! {})
        .set_text("Act on a row without selecting it");
    let mut tree = content.tree(kw! {
        storepath: ".nodes", labelAttribute: "caption", hideValues: true,
        selectedPath: "^.selected", id: "row-actions-tree",
        class: "row-actions-demo-tree",
    });
    let mut actions = tree.rowActions(kw! { position: "end", actionState: "presentRowAction" });
    actions
        .button(kw! { icon: "info", rowAction: "inspect", action: "inspectRow", id: "inspect-row" });
    let mut more = actions.dropDownButton(kw! { action: "inspectRow", id: "row-more" });
    more.set_text("More");
    let mut menu = more.menu(kw! {});
    let mut menuline = menu.menuline(kw! { caption: "Record row path", code: "record" });
    menuline.dataController(kw! { func: "recordRow" });
    let mut results = content.formlet(kw! { columns: 3, col_min_width: "10rem" });
    results.code(kw! { lbl: "Selected path", id: "selected-row-path" }).set_text("^.selected");
    results.code(kw! { lbl: "Last acted-on path", id: "acted-row-path" }).set_text("^.acted");
    results.div(kw! { lbl: "Last action", id: "row-action-message" }).set_text("^.message");
    page
}
