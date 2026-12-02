use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { class: "example-page stack", datapath: "treeStyle" });
    main_content.tree(kw! {
        storepath: ".nodes", labelAttribute: "caption", hideValues: true,
        selectedPath: "^.selection", selectedLabelClass: "caption-selected",
        id: "styled-tree", class: "styled-tree",
    });
    main_content.code(kw! { lbl: "Selected path", id: "styled-selection" }).set_text("^.selection");
    main_content
        .button(kw! {
            id: "styled-rename",
            action: "this.SET('.nodes.documents.notes?caption', 'Updated notes')",
        })
        .set_text("Rename notes");
    page
}
