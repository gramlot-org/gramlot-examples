use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content =
        page.main(kw! { class: "example-page stack", datapath: "transformDemo" });
    main_content.dataFormula(kw! {
        result_path: ".cardStyle",
        formula: "`transform: translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${zoom});`",
        x: "^.pose.x", y: "^.pose.y", rotate: "^.pose.rotate", zoom: "^.pose.zoom",
        _init: true,
    });
    main_content.p(kw! {}).set_text(
        "Drag anywhere on the stage. On a touch screen, use two fingers to rotate and zoom.",
    );
    let mut stage = main_content.transformPane(kw! {
        id: "transform-stage", x: "^.pose.x", y: "^.pose.y", rotate: "^.pose.rotate",
        zoom: "^.pose.zoom", min: 0.5, max: 3.0, step: 0.01, onEnd: "recordGesture",
        display: "block", overflow: "hidden", height: "270px", border_radius: "8px",
        border: "1px solid var(--gramlot-border-control)",
        background: "var(--gramlot-surface-subtle)",
    });
    let mut center = stage.div(kw! {
        display: "flex", align_items: "center", justify_content: "center",
        height: "100%",
    });
    center
        .div(kw! {
            id: "transform-card", style: "^.cardStyle", padding: "1rem",
            border: "2px solid var(--gramlot-action)", border_radius: "8px",
            background: "var(--gramlot-field-background)", font_weight: "bold",
        })
        .set_text("▲  Sample card");
    let mut controls = main_content.formlet(kw! { col_min_width: "9rem", lbl_position: "TL" });
    for (name, label) in [("x", "X (px)"), ("y", "Y (px)"), ("rotate", "Angle (°)")] {
        controls.numberTextBox(kw! {
            lbl: label, value: format!("^.pose.{}", name), validate_notnull: true,
            width: "100%",
        });
    }
    controls.numberTextBox(kw! {
        lbl: "Zoom", value: "^.pose.zoom", min: 0.5, max: 3.0, validate_notnull: true,
        width: "100%",
    });
    main_content.textbox(kw! {
        lbl: "Card note", value: "^.note", default: "This text survives a pose reset.",
        live: true,
    });
    main_content
        .button(kw! { action: "resetPose" })
        .set_text("Reset pose");
    main_content
        .p(kw! { mask: "Completed gestures: {}" })
        .set_text("^.gestureCount");
    main_content
        .p(kw! { id: "transform-last-gesture" })
        .set_text("^.lastGesture");
    page
}
