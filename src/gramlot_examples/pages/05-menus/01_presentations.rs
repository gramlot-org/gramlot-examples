use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};

pub fn main() -> Vec<El> {
    let mut root = Vec::new();
    let mut pane = root.contentPane(kw! {datapath: "document"});
    let mut tabs = pane.tabContainer(kw! {height: "25rem"});
    opening(&mut tabs.contentPane(kw! {title: "Open a menu", pageName: "opening"}));
    hierarchy(&mut tabs.contentPane(kw! {title: "Menu hierarchy", pageName: "hierarchy"}));
    states(&mut tabs.contentPane(kw! {title: "Command states", pageName: "states"}));
    pane.p(kw! {role: "status", mask: "Last command: {}"})
        .set_text("^.result");
    root
}

fn opening(pane: &mut impl Pane) {
    let mut plain =
        pane.contentPane(kw! {lbl: "Click", tabindex: 0, padding: "12px", id: "popup-document"});
    plain.p(kw! {}).set_text("Open document commands");
    commands(&mut plain.menu(kw! {modifiers: "*", id: "popup-menu"}));
    let mut context = pane.contentPane(
        kw! {lbl: "Right-click or Shift+F10", tabindex: 0, padding: "12px", id: "context-document"},
    );
    context.p(kw! {}).set_text("Open the context menu");
    commands(&mut context.menu(kw! {id: "context-menu"}));
    let mut modified = pane.contentPane(kw! {lbl: "Shift+click", tabindex: 0, padding: "12px"});
    modified.p(kw! {}).set_text("Open with a modifier");
    commands(&mut modified.menu(kw! {modifiers: "Shift"}));
}

fn hierarchy(pane: &mut impl Pane) {
    let mut frame = pane.framePane(kw! {height: "100%"});
    let mut bar = frame.menu(kw! {region: "top", presentation: "bar", aria_label: "Document menu"});
    let mut file_menu_line = bar.menuline(kw! {caption: "File", id: "file-menu-trigger"});
    let mut file_menu = file_menu_line.menu(kw! {id: "file-popup"});
    commands(&mut file_menu);
    let mut export_menu_line = file_menu.menuline(kw! {caption: "Export", icon: "export"});
    let mut export_menu = export_menu_line.menu(kw! {});
    export_menu.menuline(kw! {caption: "PDF", action: "this.SET('.result', 'PDF')"});
    let mut image_line = export_menu.menuline(kw! {caption: "Image"});
    let mut image = image_line.menu(kw! {});
    image.menuline(kw! {caption: "PNG", action: "this.SET('.result', 'PNG')"});
    let mut view_line = bar.menuline(kw! {caption: "View"});
    let mut view = view_line.menu(kw! {});
    details(&mut view);
    frame
        .contentPane(kw! {region: "center"})
        .p(kw! {hidden: "^.details:=!{}"})
        .set_text("Document preview");
}

fn states(pane: &mut impl Pane) {
    let mut form = pane.formlet(kw! {columns: 1});
    form.checkbox(kw! {label: "Lock document", value: "^.locked"});
    form.checkbox(kw! {label: "Hide Copy", value: "^.hidden"});
    form.checkbox(kw! {label: "Show details", value: "^.details"});
    let mut bar =
        pane.menu(kw! {presentation: "bar", id: "states-toolbar", aria_label: "Document commands"});
    commands(&mut bar);
    pane.p(kw! {hidden: "^.details:=!{}", id: "states-details"})
        .set_text("Document details");
}

fn commands(menu: &mut impl Pane) {
    menu.menuline(kw! {caption: "Save", icon: "save", disabled: "^.locked", action: "this.SET('.result', 'Saved')"});
    menu.menuline(kw! {caption: "Copy", icon: "copy", hidden: "^.hidden", action: "this.SET('.result', 'Copied')"});
    menu.menuline(kw! {}).set_text("-");
    details(menu);
}

fn details(menu: &mut impl Pane) {
    menu.menuline(kw! {caption: "Details", icon: "eye", checked: "^.details", action: "this.SET('.details', !this.GET('.details'))"});
}
