use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
use serde_json::json;

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut page_main = page.main(kw! {
        class: "example-page stack", max_width: "1000px", gap: "var(--gramlot-space-4)",
    });
    page_main.h1(kw! {}).set_text("Appearances · workspace");
    page_main.p(kw! { class: "muted" }).set_text("Change the appearance and compare forms, menus, tables and windows.");
    let mut nav = page_main.nav(kw! {
        display: "flex", gap: "var(--gramlot-space-3)", flex_wrap: "wrap",
        aria_label: "Compare the presentation settings",
    });
    for (label, href) in [
        ("Theme profiles", "11_theme_profiles"),
        ("Appearances", "12_appearances"),
        ("Spacing density", "13_density"),
    ] {
        nav.a(kw! { href: href }).set_text(label);
    }
    let mut look = page_main.formlet(kw! {
        datapath: "look", columns: 1, lbl_position: "L", id: "look-settings",
    });
    look.filteringSelect(kw! {
        id: "look-appearance", lbl: "Appearance", value: "^.appearance",
        values: "base:Filled,tonal:Tonal,outlined:Outlined,elevated:Elevated", validate_notnull: true,
    });
    page_main.dataController(kw! { func: "mountLook", _onStart: true });
    page_main.p(kw! { class: "muted" }).set_text("The setting changes this page. In the gallery it also changes the gallery Settings. Save is local only.");
    let mut frame_pane = page_main.framePane(kw! {
        height: "360px", border: "1px solid var(--gramlot-border)",
        border_radius: "var(--gramlot-radius-lg)", overflow: "hidden",
    });
    let mut top = frame_pane.contentPane(
        kw! { region: "top", node_label: "top", display: "flex", flex_direction: "column" },
    );
    let mut theme_toolbar = top.menu(kw! {
        presentation: "bar", icon_size: 18.0, padding: "2px 4px",
        background: "var(--gramlot-surface-subtle)",
        border_bottom: "1px solid var(--gramlot-border)", id: "theme-toolbar",
    });
    theme_toolbar.menuline(kw! {
        icon: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%237c899c%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M5%203h12l4%204v14H3V3h2ZM7%203v6h9V3M7%2021v-8h10v8%22%2F%3E%3C%2Fsvg%3E",
        disabled: "^preview.locked",
    }).set_text("documenti:save");
    theme_toolbar.menuline(kw! {
        icon: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%237c899c%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3%2010a9%209%200%201%201%202.6%208.4M3%204v6h6%22%2F%3E%3C%2Fsvg%3E",
    }).set_text("documenti:undo");
    theme_toolbar.spacer(kw! { flex: 1.0 });
    let mut menuline = theme_toolbar.menuline(kw! { caption: "View" });
    let mut menu = menuline.menu(kw! {});
    menu.menuline(kw! { caption: "Details", checked: "^preview.details" })
        .set_text("documenti:toggleDetails");
    menu.menuline(kw! {}).set_text("-");
    menu.menuline(kw! {
        disabled: "^preview.locked",
        icon: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%237c899c%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M5%203h12l4%204v14H3V3h2ZM7%203v6h9V3M7%2021v-8h10v8%22%2F%3E%3C%2Fsvg%3E",
    }).set_text("documenti:save");
    let mut center = frame_pane.contentPane(kw! { region: "center", node_label: "center" });
    let mut content_pane = center.contentPane(kw! {
        frameTarget: true, selfsubscribe_save: "save", selfsubscribe_undo: "reset",
        selfsubscribe_toggleDetails: "toggleDetails", overflow: "auto",
        padding: "var(--gramlot-space-4)",
    });
    let mut theme_tabs = content_pane
        .tabContainer(kw! { height: "100%", selectedPage: "^preview.selected", id: "theme-tabs" });
    let mut record = theme_tabs.contentPane(kw! {
        title: "Record", pageName: "record", padding: "var(--gramlot-space-3)",
        overflow: "auto",
    });
    let mut div = record.div(kw! {
        display: "grid",
        grid_template_columns: "repeat(auto-fit,minmax(min(100%,220px),1fr))",
        gap: "var(--gramlot-space-3)", align_items: "start",
    });
    let mut div_node = div.div(kw! {});
    div_node
        .html_label(kw! { r#for: "theme-native", display: "block" })
        .set_text("Customer · native input");
    div_node.input(kw! { value: "^preview.name", live: true, id: "theme-native" });
    let mut div_node_2 = div.div(kw! {});
    div_node_2.textbox(kw! {
        value: "^preview.reference", lbl: "Reference · component", live: true,
        width: "100%", id: "theme-component",
    });
    let mut div_node_3 = div.div(kw! {});
    div_node_3
        .html_label(kw! { r#for: "theme-status", display: "block" })
        .set_text("Status");
    let mut select = div_node_3.select(kw! { value: "^preview.status", id: "theme-status" });
    for (label, value) in [
        ("Ready", "Ready"),
        ("In progress", "In progress"),
        ("Done", "Done"),
    ] {
        select.option(kw! { value: value }).set_text(label);
    }
    let mut div_node_4 = div.div(kw! {});
    div_node_4
        .html_label(kw! { r#for: "theme-readonly", display: "block" })
        .set_text("Read only");
    div_node_4.input(kw! { value: "Assigned automatically", readonly: true, id: "theme-readonly" });
    record.checkbox(kw! {
        value: "^preview.locked", label: "Disable Save",
        margin_top: "var(--gramlot-space-3)",
    });
    let mut div_node_5 =
        record.div(kw! { hidden: "^preview.details:=!{}", margin_top: "var(--gramlot-space-3)" });
    div_node_5
        .html_label(kw! { r#for: "theme-notes", display: "block" })
        .set_text("Notes");
    div_node_5.textarea(kw! {
        value: "^preview.notes", placeholder: "Add a short note…", rows: 2,
        id: "theme-notes",
    });
    let mut div_node_6 = record.div(kw! { margin_top: "var(--gramlot-space-3)" });
    div_node_6
        .html_label(kw! { r#for: "theme-invalid", display: "block" })
        .set_text("Validation state");
    div_node_6.input(kw! {
        value: "Check this value", aria_invalid: "true", aria_describedby: "theme-error",
        id: "theme-invalid",
    });
    div_node_6
        .p(kw! { color: "var(--gramlot-error)", id: "theme-error", margin: "3px 0 0" })
        .set_text("Example error: enter a valid reference.");
    let mut items = theme_tabs.contentPane(kw! {
        title: "Items", pageName: "items", padding: "var(--gramlot-space-3)",
        overflow: "auto",
    });
    let mut table = items.table(kw! { min_width: "420px" });
    let mut thead = table.thead(kw! {});
    let mut tr = thead.tr(kw! {});
    for label in ["Reference", "Description", "Status"] {
        tr.th(kw! {}).set_text(label);
    }
    let mut tbody = table.tbody(kw! {});
    let mut tr_2 = tbody.tr(kw! {});
    for label in ["PO-1048", "Workspace review", "Ready"] {
        tr_2.td(kw! {}).set_text(label);
    }
    let mut tr_3 = tbody.tr(kw! {});
    for label in ["PO-1049", "Toolbar alignment", "In progress"] {
        tr_3.td(kw! {}).set_text(label);
    }
    let mut tr_4 = tbody.tr(kw! {});
    for label in ["PO-1050", "Focus and contrast", "Ready"] {
        tr_4.td(kw! {}).set_text(label);
    }
    let mut tr_5 = tbody.tr(kw! {});
    for label in ["PO-1051", "Short form", "Done"] {
        tr_5.td(kw! {}).set_text(label);
    }
    let mut content_pane_node = frame_pane.contentPane(kw! {
        region: "bottom", node_label: "bottom", display: "flex",
        flex_direction: "column",
    });
    let mut menu_2 = content_pane_node.menu(kw! {
        presentation: "bar", padding: "2px 4px", icon_size: 18.0,
        background: "var(--gramlot-surface-subtle)",
        border_top: "1px solid var(--gramlot-border)",
    });
    let mut menuline_2 = menu_2.menuline(kw! { group: true });
    menuline_2
        .span(kw! { class: "muted" })
        .set_text("^preview.notice");
    menu_2.spacer(kw! { flex: 1.0 });
    menu_2.menuline(kw! { caption: "Open dialog", action: "openDialog" });
    menu_2.menuline(kw! { caption: "Floating", action: "openFloating" });
    let mut page_dialog = page.dialog(kw! {
        title: "Appearances · Edit record", open: "^preview.open", width: "440px",
        height: "200px", movable: true, resizable: true, collapsible: true,
        maximizable: true,
    });
    let mut window = page_dialog.framePane(kw! { node_label: "frame" });
    let mut content_pane_node_2 = window.contentPane(
        kw! { region: "top", node_label: "top", display: "flex", flex_direction: "column" },
    );
    let mut menu_3 = content_pane_node_2.menu(kw! {
        presentation: "bar", icon_size: 18.0, padding: "2px 4px",
        background: "var(--gramlot-surface-subtle)",
        border_bottom: "1px solid var(--gramlot-border)",
    });
    menu_3.menuline(kw! {
        caption: "Reset",
        icon: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%237c899c%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3%2010a9%209%200%201%201%202.6%208.4M3%204v6h6%22%2F%3E%3C%2Fsvg%3E",
    }).set_text("documenti:undo");
    let mut content_pane_node_3 =
        window.contentPane(kw! { region: "center", node_label: "center" });
    let mut content_pane_node_4 = content_pane_node_3.contentPane(kw! {
        frameTarget: true, selfsubscribe_save: "save", selfsubscribe_undo: "reset",
        padding: "var(--gramlot-space-4)", overflow: "auto",
    });
    content_pane_node_4
        .textbox(kw! { value: "^preview.name", lbl: "Customer", live: true, width: "100%" });
    content_pane_node_4
        .p(kw! { role: "status", margin_top: "var(--gramlot-space-3)" })
        .set_text("^preview.notice");
    let mut content_pane_node_5 = window.contentPane(kw! {
        region: "bottom", node_label: "bottom", display: "flex",
        flex_direction: "column",
    });
    let mut menu_4 = content_pane_node_5.menu(kw! {
        presentation: "bar", icon_size: 18.0, padding: "2px 4px",
        background: "var(--gramlot-surface-subtle)",
        border_top: "1px solid var(--gramlot-border)",
    });
    menu_4.spacer(kw! { flex: 1.0 });
    menu_4.menuline(kw! {
        caption: "Close", action: "closeWindow",
        parameters: json!({"path":"preview.open"}),
    });
    menu_4.menuline(kw! {
        disabled: "^preview.locked",
        icon: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%237c899c%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M5%203h12l4%204v14H3V3h2ZM7%203v6h9V3M7%2021v-8h10v8%22%2F%3E%3C%2Fsvg%3E",
    }).set_text("documenti:save");
    let mut page_floating_pane = page.floatingPane(kw! {
        title: "Appearances · Tools", open: "^preview.floating", width: "320px",
        height: "200px", maximizable: true,
    });
    let mut window_2 = page_floating_pane.framePane(kw! { node_label: "frame" });
    let mut content_pane_node_6 = window_2.contentPane(
        kw! { region: "top", node_label: "top", display: "flex", flex_direction: "column" },
    );
    let mut menu_5 = content_pane_node_6.menu(kw! {
        presentation: "bar", icon_size: 18.0, padding: "2px 4px",
        background: "var(--gramlot-surface-subtle)",
        border_bottom: "1px solid var(--gramlot-border)",
    });
    menu_5.menuline(kw! {
        caption: "Reset",
        icon: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%237c899c%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3%2010a9%209%200%201%201%202.6%208.4M3%204v6h6%22%2F%3E%3C%2Fsvg%3E",
    }).set_text("documenti:undo");
    let mut content_pane_node_7 =
        window_2.contentPane(kw! { region: "center", node_label: "center" });
    let mut content_pane_node_8 = content_pane_node_7.contentPane(kw! {
        frameTarget: true, selfsubscribe_save: "save", selfsubscribe_undo: "reset",
        padding: "var(--gramlot-space-4)", overflow: "auto",
    });
    content_pane_node_8
        .textbox(kw! { value: "^preview.name", lbl: "Customer", live: true, width: "100%" });
    content_pane_node_8
        .p(kw! { role: "status", margin_top: "var(--gramlot-space-3)" })
        .set_text("^preview.notice");
    let mut content_pane_node_9 = window_2.contentPane(kw! {
        region: "bottom", node_label: "bottom", display: "flex",
        flex_direction: "column",
    });
    let mut menu_6 = content_pane_node_9.menu(kw! {
        presentation: "bar", icon_size: 18.0, padding: "2px 4px",
        background: "var(--gramlot-surface-subtle)",
        border_top: "1px solid var(--gramlot-border)",
    });
    menu_6.spacer(kw! { flex: 1.0 });
    menu_6.menuline(kw! {
        caption: "Close", action: "closeWindow",
        parameters: json!({"path":"preview.floating"}),
    });
    menu_6.menuline(kw! {
        disabled: "^preview.locked",
        icon: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%237c899c%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M5%203h12l4%204v14H3V3h2ZM7%203v6h9V3M7%2021v-8h10v8%22%2F%3E%3C%2Fsvg%3E",
    }).set_text("documenti:save");
    page
}
