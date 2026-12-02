use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { class: "example-page stack", datapath: "treeLabels" });
    main_content.h2(kw! {}).set_text("labelCb: computed text");
    main_content.tree(kw! {
        storepath: ".nodes", hideValues: true, labelCb: "plainCaption",
        id: "text-callback-tree", class: "callback-tree",
    });
    main_content
        .h2(kw! {})
        .set_text("getLabel: explicit text or HTML");
    main_content.tree(kw! {
        storepath: ".nodes", hideValues: true, labelAttribute: "caption",
        getLabel: "richCaption", getIconClass: "rowIcon", getLabelClass: "rowClass",
        selectedLabelClass: "selected-caption", selectedPath: "^.selection",
        id: "rich-callback-tree", class: "callback-tree",
    });
    main_content
        .button(kw! {
            id: "toggle-rich",
            action: "this.SET('.nodes.documents?rich', !this.GET('.nodes.documents?rich'))",
        })
        .set_text("Toggle rich Documents");
    main_content.code(kw! { lbl: "Selected path", id: "callback-selection" }).set_text("^.selection");
    page
}
