use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page
        .main(kw! { datapath: "sample", padding: "20px", max_width: "1000px", margin: "0 auto" });
    main_content
        .button(kw! { action: "this.SET('.open', true)" })
        .set_text("Open floating grid");
    let mut window = main_content.floatingPane(kw! {
        id: "grid-floating-window", title: "1,000 resident rows", open: "^.open",
        width: "780px", height: "460px", movable: true, resizable: true,
        maximizable: true,
    });
    let mut frame_pane = window.framePane(kw! { node_label: "frame" });
    let mut content_pane = frame_pane.contentPane(kw! {
        region: "center", node_label: "center", display: "flex",
        flex_direction: "column", min_height: 0, min_width: 0, overflow: "hidden",
        padding: "5px",
    });
    let mut frame = content_pane.frameGrid(kw! {
        storepath: ".rows", rowMode: "attributes", searchOn: true,
        id: "grid-floating-frame", flex: 1, min_height: 0, min_width: 0,
        border: "1px solid var(--gramlot-border)", overflow: "hidden",
        grid_id: "grid-floating-demo", grid_rowHeaders: true, grid_rowResize: true,
        grid_selfDragRows: true,
    });
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! { field: "code", name: "Code", width: "90px" });
    columns.column(kw! { field: "description", name: "Description", width: "180px" });
    columns.column(kw! {
        field: "notes", name: "Delivery notes", width: "260px", white_space: "pre-wrap",
    });
    page
}
