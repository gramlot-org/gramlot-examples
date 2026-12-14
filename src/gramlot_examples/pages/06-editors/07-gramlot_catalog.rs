use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { datapath: "explorer", padding: "1rem" });
    main_content.button(kw! {
        icon: "palette", icon_color: "var(--gramlot-ink)",
        title: "Open catalog", aria_label: "Open catalog",
        action: "this.SET('.open', true)",
    });
    let mut window = main_content.floatingPane(kw! {
        title: "Catalog", open: "^.open", width: "min(840px, 94vw)", height: "min(560px, 80dvh)",
        closable: true, movable: true, resizable: true,
    });
    let mut frame = window.framePane(kw! { node_label: "frame" });
    let mut center = frame.contentPane(kw! {
        region: "center", node_label: "center", min_width: 0, min_height: 0,
        padding: 0, overflow: "hidden",
    });
    let mut catalog = center.gramlotCatalog(kw! {
        datapath: ".catalog", width: "100%", height: "100%",
    });
    catalog
        .dataSetter(kw! { destination_path: ".components.selectedPath", value: "buttons.button" });
    page
}
