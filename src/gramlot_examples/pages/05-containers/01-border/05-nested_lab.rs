use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut content = page.main(kw! { class: "example-page stack" });
    let mut details = content.details(kw! {});
    details
        .summary(kw! {})
        .set_text("Options · sizes, design and drawer captions");
    let mut size_controls = details
        .section(kw! { display: "flex", flex_wrap: "wrap", gap: "12px", align_items: "end" });
    size_controls.filteringSelect(kw! {
        default: "headline", id: "lab-design", value: "^design", lbl: "Outer design",
        width: "10rem", values: "headline:Headline,sidebar:Sidebar",
    });
    size_controls.checkbox(kw! {
        default: true, id: "lab-minimize", value: "^minimize", lbl: "Drawer captions",
        label: "Minimize",
    });
    size_controls.horizontalSlider(kw! {
        default: 12, id: "lab-radius", value: "^radius", lbl: "Corner radius", min: 0.0,
        max: 28.0, live: true, width: "12rem",
    });
    let mut section = details.section(kw! { display: "flex", flex_wrap: "wrap", gap: "12px" });
    section.horizontalSlider(kw! {
        id: "size-outer-top", value: "^regions.outer.top",
        lbl: "^regions.outer.top:Header height · {} px", min: 40.0, max: 110.0,
        step: 1.0, live: true, width: "12rem",
    });
    section.horizontalSlider(kw! {
        id: "size-outer-bottom", value: "^regions.outer.bottom",
        lbl: "^regions.outer.bottom:Footer height · {} px", min: 35.0, max: 130.0,
        step: 1.0, live: true, width: "12rem",
    });
    section.horizontalSlider(kw! {
        id: "size-outer-left", value: "^regions.outer.left",
        lbl: "^regions.outer.left:Navigation width · {} px", min: 90.0, max: 240.0,
        step: 1.0, live: true, width: "12rem",
    });
    section.horizontalSlider(kw! {
        id: "size-outer-right", value: "^regions.outer.right",
        lbl: "^regions.outer.right:Details width · {} px", min: 90.0, max: 240.0,
        step: 1.0, live: true, width: "12rem",
    });
    section.horizontalSlider(kw! {
        id: "size-workspace-left", value: "^regions.workspace.left",
        lbl: "^regions.workspace.left:Tools width · {} px", min: 70.0, max: 200.0,
        step: 1.0, live: true, width: "12rem",
    });
    section.horizontalSlider(kw! {
        id: "size-workspace-bottom", value: "^regions.workspace.bottom",
        lbl: "^regions.workspace.bottom:Preview height · {} px", min: 50.0, max: 180.0,
        step: 1.0, live: true, width: "12rem",
    });
    section.horizontalSlider(kw! {
        id: "size-editor-bottom", value: "^regions.editor.bottom",
        lbl: "^regions.editor.bottom:Notes height · {} px", min: 60.0, max: 180.0,
        step: 1.0, live: true, width: "12rem",
    });
    let mut workspace = content.div(kw! { class: "layout-canvas" });
    let mut lab_outer = workspace.borderContainer(kw! {
        id: "lab-outer", height: "700px", max_width: "78rem", design: "^design",
        rounded: "^radius", border: "1px solid var(--gramlot-border-control, #8192aa)",
        background: "var(--gramlot-surface, #fff)",
    });
    let mut content_pane = lab_outer.contentPane(kw! {
        default_height: 58, region: "top", height: "^regions.outer.top", minSize: 40,
        maxSize: 110, drawer_label: "Header", padding: "10px",
        background: "color-mix(in srgb, var(--gramlot-surface, #fff) 90%, #4488cc)",
        splitter: true, drawer: true, drawer_minimize: "^minimize",
    });
    content_pane
        .strong(kw! {})
        .set_text("Customer workspace · ");
    content_pane.span(kw! {}).set_text("^customer");
    let mut content_pane_2 = lab_outer.contentPane(kw! {
        default_height: 46, region: "bottom", height: "^regions.outer.bottom",
        minSize: 35, maxSize: 130, drawer_label: "Status", padding: "10px",
        background: "color-mix(in srgb, var(--gramlot-surface, #fff) 90%, #9977bb)",
        splitter: true, drawer: true, drawer_minimize: "^minimize",
    });
    content_pane_2
        .span(kw! { mask: "Customer: {}" })
        .set_text("^customer");
    content_pane_2
        .span(kw! { mask: " · Delivery: {}" })
        .set_text("^delivery");
    let mut border_container = lab_outer.borderContainer(kw! {
        default_width: 150, id: "lab-navigation", region: "left",
        width: "^regions.outer.left", minSize: 90, maxSize: 240,
        drawer_label: "Navigation",
        background: "color-mix(in srgb, var(--gramlot-surface, #fff) 90%, #4488cc)",
        splitter: true, drawer: true, drawer_minimize: "^minimize",
    });
    let mut content_pane_3 =
        border_container.contentPane(kw! { region: "top", height: "40px", padding: "10px" });
    content_pane_3.strong(kw! {}).set_text("Navigation");
    let mut content_pane_4 =
        border_container.contentPane(kw! { region: "center", padding: "12px" });
    content_pane_4.textbox(
        kw! { default: "", variant: "search", id: "lab-search", value: "^search", lbl: "Search", width: "100%" },
    );
    content_pane_4.radioButtonText(kw! {
        default: "profile", value: "^section", lbl: "Section",
        values: "profile:Profile,orders:Orders,history:History", cols: 1,
    });
    let mut content_pane_5 =
        border_container.contentPane(kw! { region: "bottom", height: "54px", padding: "10px" });
    content_pane_5
        .span(kw! { mask: "Section: {}" })
        .set_text("^section");
    let mut border_container_2 = lab_outer.borderContainer(kw! {
        default_width: 170, id: "lab-details", region: "right",
        width: "^regions.outer.right", minSize: 90, maxSize: 240,
        drawer_label: "Details",
        background: "color-mix(in srgb, var(--gramlot-surface, #fff) 90%, #bb8844)",
        splitter: true, drawer: true, drawer_minimize: "^minimize",
    });
    let mut content_pane_6 =
        border_container_2.contentPane(kw! { region: "top", height: "40px", padding: "10px" });
    content_pane_6.strong(kw! {}).set_text("Details");
    let mut content_pane_7 =
        border_container_2.contentPane(kw! { region: "center", padding: "12px" });
    let mut formlet = content_pane_7.formlet(kw! { columns: 1 });
    formlet.checkbox(kw! { value: "^active", lbl: "Active", mode: "switch" });
    formlet.textbox(kw! { value: "^customer", lbl: "Same customer", width: "100%" });
    formlet.dateTextBox(
        kw! { id: "lab-date", value: "^appointment", lbl: "Appointment", width: "100%" },
    );
    let mut lab_workspace = lab_outer.borderContainer(kw! {
        id: "lab-workspace", region: "center", rounded: "^radius",
        border: "1px solid var(--gramlot-border-control, #8192aa)",
    });
    let mut content_pane_8 = lab_workspace.contentPane(kw! {
        default_width: 105, region: "left", width: "^regions.workspace.left",
        minSize: 70, maxSize: 200, drawer_label: "Tools", padding: "10px",
        background: "color-mix(in srgb, var(--gramlot-surface, #fff) 90%, #32a880)",
        splitter: true, drawer: true, drawer_minimize: "^minimize",
    });
    content_pane_8.strong(kw! {}).set_text("Tools");
    content_pane_8.checkbox(kw! { value: "^active", lbl: "Enabled", mode: "switch" });
    content_pane_8
        .checkbox(kw! { default: false, value: "^readonly", lbl: "Editor", label: "Read only" });
    let mut content_pane_9 = lab_workspace.contentPane(kw! {
        default_height: 90, region: "bottom", height: "^regions.workspace.bottom",
        minSize: 50, maxSize: 180, drawer_label: "Preview", padding: "12px",
        background: "color-mix(in srgb, var(--gramlot-surface, #fff) 90%, #9977bb)",
        splitter: true, drawer: true, drawer_minimize: "^minimize",
    });
    content_pane_9.strong(kw! {}).set_text("Shared note");
    content_pane_9.p(kw! {}).set_text("^note");
    let mut lab_editor = lab_workspace.borderContainer(kw! {
        id: "lab-editor", region: "center", rounded: "^radius",
        border: "1px solid var(--gramlot-border-control, #8192aa)",
        background: "var(--gramlot-surface, #fff)",
    });
    let mut content_pane_10 =
        lab_editor.contentPane(kw! { region: "top", height: "40px", padding: "10px" });
    content_pane_10
        .strong(kw! {})
        .set_text("Editor · third nesting level");
    let mut content_pane_11 =
        lab_editor.contentPane(kw! { region: "center", padding: "16px 24px" });
    let mut formlet_2 = content_pane_11.formlet(kw! { columns: 1, max_width: "22rem" });
    formlet_2.textbox(kw! {
        id: "lab-customer", value: "^customer", lbl: "Customer (2–24 characters)",
        validate_len: "2:24", readonly: "^readonly", width: "100%",
    });
    formlet_2.filteringSelect(kw! {
        id: "lab-delivery", value: "^delivery", lbl: "Delivery", width: "100%",
        values: "standard:Standard,express:Express,pickup:Pick up",
    });
    formlet_2.numberTextBox(
        kw! { id: "lab-quantity", value: "^quantity", lbl: "Quantity", width: "100%" },
    );
    let mut content_pane_12 = lab_editor.contentPane(kw! {
        default_height: 100, region: "bottom", height: "^regions.editor.bottom",
        minSize: 60, maxSize: 180, drawer_label: "Notes", padding: "10px 24px",
        background: "color-mix(in srgb, var(--gramlot-surface, #fff) 90%, #32a880)",
        splitter: true, drawer: true, drawer_minimize: "^minimize",
    });
    content_pane_12.textBoxArea(kw! {
        id: "lab-note", value: "^note", lbl: "Retained draft", rows: 2, live: true,
        width: "100%",
    });
    page
}
