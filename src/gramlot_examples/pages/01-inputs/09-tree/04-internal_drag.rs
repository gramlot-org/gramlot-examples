use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { class: "example-page stack", datapath: "treeDrag" });
    let mut columns = main_content.div(kw! { class: "drag-columns" });
    let mut origin = columns.section(kw! { class: "drag-panel" });
    origin.h2(kw! {}).set_text("Documents");
    origin.tree(kw! {
        storepath: ".documents", hideValues: true, labelAttribute: "caption",
        draggable: true, dragTags: "document", effectAllowed: "copy",
        onDrag: "prepareDocument", onDragEnd: "dragFinished", id: "drag-documents",
    });
    let mut target = columns.section(kw! { class: "drag-panel" });
    target.h2(kw! {}).set_text("Folders");
    target.tree(kw! {
        storepath: ".folders", hideValues: true, labelAttribute: "caption",
        dropTargetCb: "acceptDocument", dropTypes: "app/document", dropTags: "document",
        dropEffect: "copy", onDrop: "copyDocument", id: "drop-folders",
    });
    main_content
        .p(kw! { id: "last-drop" })
        .set_text("^.lastDrop");
    main_content
        .p(kw! { id: "last-drag-end" })
        .set_text("^.lastEnd");
    page
}
