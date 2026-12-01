use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use serde_json::json;

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main = page.main(kw! { padding: "20px", max_width: "900px", margin: "auto" });
    let mut div = page_main.div(kw! { class: "grid" });
    let mut section = div.section(kw! { class: "card stack" });
    section.h2(kw! {}).set_text("Default dialog");
    section
        .button(kw! { action: "openBasic", id: "open-basic" })
        .set_text("Open basic dialog");
    let mut section_2 = div.section(kw! { class: "card stack" });
    section_2.h2(kw! {}).set_text("Movable dialog");
    section_2
        .button(kw! { action: "openModal", id: "open-modal" })
        .set_text("Open movable dialog");
    let mut section_3 = div.section(kw! { class: "card stack" });
    section_3.h2(kw! {}).set_text("Floating window");
    section_3
        .button(kw! { action: "openFloating", id: "open-floating" })
        .set_text("Open floating window");
    page_main.input(kw! {
        value: "^windows.background", live: true, id: "background-field", width: "100%",
        margin: "12px 0", lbl: "Background field",
    });
    page_main
        .p(kw! { id: "window-notice" })
        .set_text("^windows.notice");
    let mut page_basic_window = page.dialog(kw! {
        title: "Basic modal dialog", open: "^windows.basic", width: "440px",
        height: "310px", id: "basic-window",
    });
    let mut contents = page_basic_window.framePane(kw! { node_label: "frame" });
    let mut top = contents.contentPane(
        kw! { region: "top", node_label: "top", display: "flex", flex_direction: "column" },
    );
    let mut menu = top.menu(kw! { presentation: "bar", icon_size: 22.0, padding: "4px" });
    menu.menuline(kw! { parameters: json!({"window":"basic"}) })
        .set_text("documenti:save");
    let mut menuline = menu.menuline(kw! { caption: "Actions" });
    let mut menu_2 = menuline.menu(kw! {});
    menu_2
        .menuline(kw! { parameters: json!({"window":"basic"}) })
        .set_text("documenti:save");
    menu.spacer(kw! { flex: 1.0 });
    let mut menuline_2 = menu.menuline(kw! { group: true });
    menuline_2
        .span(kw! { font_size: "12px" })
        .set_text("Frame top");
    let mut content_pane = contents.contentPane(kw! { region: "center", node_label: "center" });
    let mut content_pane_2 = content_pane.contentPane(kw! {
        frameTarget: true, selfsubscribe_save: "save", padding: "12px", overflow: "auto",
    });
    content_pane_2
        .input(kw! { value: "^windows.draft", live: true, width: "100%", lbl: "Window draft" });
    content_pane_2.p(kw! {}).set_text("^windows.notice");
    let mut content_pane_3 = contents.contentPane(kw! {
        region: "bottom", node_label: "bottom", display: "flex",
        flex_direction: "column",
    });
    let mut menu_3 = content_pane_3.menu(kw! { presentation: "bar", padding: "4px" });
    let mut menuline_3 = menu_3.menuline(kw! { group: true });
    menuline_3
        .span(kw! { font_size: "12px" })
        .set_text("Frame bottom");
    menu_3.spacer(kw! { flex: 1.0 });
    menu_3.menuline(kw! { caption: "Close", action: "closeWindow" });
    let mut page_modal_window = page.dialog(kw! {
        title: "Movable modal dialog", open: "^windows.modal",
        collapsed: "^windows.collapsed", movable: true, resizable: true,
        collapsible: true, maximizable: true, maximized: "^windows.modal_maximized",
        beforeClose: "beforeClose", width: "440px", height: "360px", id: "modal-window",
    });
    let mut contents_2 = page_modal_window.framePane(kw! { node_label: "frame" });
    let mut top_2 = contents_2.contentPane(
        kw! { region: "top", node_label: "top", display: "flex", flex_direction: "column" },
    );
    let mut menu_4 = top_2.menu(kw! { presentation: "bar", icon_size: 22.0, padding: "4px" });
    menu_4
        .menuline(kw! { parameters: json!({"window":"modal"}) })
        .set_text("documenti:save");
    let mut menuline_4 = menu_4.menuline(kw! { caption: "Actions" });
    let mut menu_5 = menuline_4.menu(kw! {});
    menu_5
        .menuline(kw! { parameters: json!({"window":"modal"}) })
        .set_text("documenti:save");
    menu_4.spacer(kw! { flex: 1.0 });
    let mut menuline_5 = menu_4.menuline(kw! { group: true });
    menuline_5
        .span(kw! { font_size: "12px" })
        .set_text("Frame top");
    let mut content_pane_4 = contents_2.contentPane(kw! { region: "center", node_label: "center" });
    let mut content_pane_5 = content_pane_4.contentPane(kw! {
        frameTarget: true, selfsubscribe_save: "save", padding: "12px", overflow: "auto",
    });
    content_pane_5
        .input(kw! { value: "^windows.draft", live: true, width: "100%", lbl: "Window draft" });
    let mut div_node = content_pane_5.div(kw! { margin: "12px 0" });
    div_node.input(kw! { r#type: "checkbox", value: "^windows.locked", id: "modal-locked" });
    div_node
        .html_label(kw! { r#for: "modal-locked" })
        .set_text("Prevent closing");
    content_pane_5.p(kw! {}).set_text("^windows.notice");
    let mut content_pane_6 = contents_2.contentPane(kw! {
        region: "bottom", node_label: "bottom", display: "flex",
        flex_direction: "column",
    });
    let mut menu_6 = content_pane_6.menu(kw! { presentation: "bar", padding: "4px" });
    let mut menuline_6 = menu_6.menuline(kw! { group: true });
    menuline_6
        .span(kw! { font_size: "12px" })
        .set_text("Frame bottom");
    menu_6.spacer(kw! { flex: 1.0 });
    menu_6.menuline(kw! { caption: "Close", action: "closeWindow" });
    let mut page_floating_window = page.floatingPane(kw! {
        title: "Floating tools", open: "^windows.floating", maximizable: true,
        maximized: "^windows.floating_maximized", beforeClose: "beforeClose",
        width: "360px", height: "340px", id: "floating-window",
    });
    let mut contents_3 = page_floating_window.framePane(kw! { node_label: "frame" });
    let mut top_3 = contents_3.contentPane(
        kw! { region: "top", node_label: "top", display: "flex", flex_direction: "column" },
    );
    let mut menu_7 = top_3.menu(kw! { presentation: "bar", icon_size: 22.0, padding: "4px" });
    menu_7
        .menuline(kw! { parameters: json!({"window":"floating"}) })
        .set_text("documenti:save");
    let mut menuline_7 = menu_7.menuline(kw! { caption: "Actions" });
    let mut menu_8 = menuline_7.menu(kw! {});
    menu_8
        .menuline(kw! { parameters: json!({"window":"floating"}) })
        .set_text("documenti:save");
    menu_7.spacer(kw! { flex: 1.0 });
    let mut menuline_8 = menu_7.menuline(kw! { group: true });
    menuline_8
        .span(kw! { font_size: "12px" })
        .set_text("Frame top");
    let mut content_pane_7 = contents_3.contentPane(kw! { region: "center", node_label: "center" });
    let mut content_pane_8 = content_pane_7.contentPane(kw! {
        frameTarget: true, selfsubscribe_save: "save", padding: "12px", overflow: "auto",
    });
    content_pane_8
        .input(kw! { value: "^windows.draft", live: true, width: "100%", lbl: "Window draft" });
    let mut div_node_2 = content_pane_8.div(kw! { margin: "12px 0" });
    div_node_2.input(kw! { r#type: "checkbox", value: "^windows.locked", id: "floating-locked" });
    div_node_2
        .html_label(kw! { r#for: "floating-locked" })
        .set_text("Prevent closing");
    content_pane_8.p(kw! {}).set_text("^windows.notice");
    let mut content_pane_9 = contents_3.contentPane(kw! {
        region: "bottom", node_label: "bottom", display: "flex",
        flex_direction: "column",
    });
    let mut menu_9 = content_pane_9.menu(kw! { presentation: "bar", padding: "4px" });
    let mut menuline_9 = menu_9.menuline(kw! { group: true });
    menuline_9
        .span(kw! { font_size: "12px" })
        .set_text("Frame bottom");
    menu_9.spacer(kw! { flex: 1.0 });
    menu_9.menuline(kw! { caption: "Close", action: "closeWindow" });
    page
}
