use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};

pub fn main() -> Vec<El> {
    let mut root = Vec::new();
    let mut pane = root.contentPane(kw! {datapath: "toolbar"});
    let mut tabs = pane.tabContainer(kw! {height: "28rem"});
    placement(&mut tabs.contentPane(kw! {title: "Placement", pageName: "placement"}));
    spacing(&mut tabs.contentPane(kw! {title: "Spacing and widgets", pageName: "spacing"}));
    overflow(&mut tabs.contentPane(kw! {title: "Responsive submenus", pageName: "overflow"}));
    pane.p(kw! {mask: "Last command: {}", role: "status"})
        .set_text("^.selected");
    root
}

fn placement(pane: &mut impl Pane) {
    let mut controls = pane.formlet(kw! {columns: 2});
    controls.filteringSelect(kw! {lbl: "First toolbar", value: "^.first", values: "top:Top,bottom:Bottom,left:Left,right:Right"});
    controls.filteringSelect(kw! {lbl: "Second toolbar", value: "^.second", values: "top:Top,bottom:Bottom,left:Left,right:Right"});
    controls.radioButtonText(kw! {lbl: "Command labels", value: "^.labels", cols: 3, values: "tooltip:Tooltip,beside:Beside,below:Below"});
    let mut frame = pane.framePane(kw! {height: "15rem"});
    let mut first = frame.menu(kw! {region: "^.first", presentation: "bar", aria_label: "Documents", class: "gramlot-toolbar-graphite", labelPosition: "^.labels"});
    command(&mut first, "Open", "open");
    command(&mut first, "Save", "save");
    let mut second = frame.menu(kw! {region: "^.second", presentation: "bar", aria_label: "Navigation", class: "gramlot-toolbar-graphite", labelPosition: "^.labels"});
    command(&mut second, "Home", "home");
    let mut tools_line = second.menuline(kw! {caption: "Tools", icon: "settings"});
    let mut tools = tools_line.menu(kw! {});
    command(&mut tools, "Settings", "settings");
    frame
        .contentPane(kw! {region: "center"})
        .p(kw! {mask: "Workspace: {}"})
        .set_text("^.selected");
}

fn spacing(pane: &mut impl Pane) {
    let mut frame = pane.framePane(kw! {height: "16rem"});
    let mut bar = frame.menu(kw! {region: "top", presentation: "bar", aria_label: "Document tools", class: "gramlot-toolbar-graphite", labelPosition: "tooltip"});
    command(&mut bar, "New", "new");
    bar.menuline(kw! {}).set_text("-");
    command(&mut bar, "Open", "open");
    bar.spacer(kw! {size: 16});
    command(&mut bar, "Save", "save");
    bar.spacer(kw! {flex: 1});
    let mut slot = bar.menuline(kw! {group: true});
    slot.textbox(kw! {value: "^.query", live: true, lbl: "Find", variant: "search", id: "toolbar-search"});
    frame
        .contentPane(kw! {region: "center"})
        .p(kw! {mask: "Search: {}", id: "query-result"})
        .set_text("^.query");
}

fn overflow(pane: &mut impl Pane) {
    let mut form = pane.formlet(kw! {columns: 1});
    form.horizontalSlider(kw! {lbl: "Available width", value: "^.width", min: 140, max: 760, step: 10, live: true, showValue: true});
    let mut frame =
        pane.framePane(kw! {width: "^.width:={} + 'px'", max_width: "100%", height: "14rem"});
    let mut bar = frame.menu(kw! {region: "top", presentation: "bar", aria_label: "Responsive commands", class: "gramlot-toolbar-graphite", labelPosition: "beside"});
    let mut files_line = bar.menuline(kw! {caption: "Files", icon: "folder", expandInBar: 10});
    let mut files = files_line.menu(kw! {});
    command(&mut files, "Open", "open");
    command(&mut files, "Save", "save");
    command(&mut files, "Print", "print");
    let mut editing_line = bar.menuline(kw! {caption: "Editing", icon: "edit", expandInBar: 20});
    let mut editing = editing_line.menu(kw! {});
    command(&mut editing, "Copy", "copy");
    command(&mut editing, "Cut", "cut");
    command(&mut editing, "Paste", "paste");
    frame
        .contentPane(kw! {region: "center"})
        .p(kw! {mask: "Selected: {}"})
        .set_text("^.selected");
}

fn command(menu: &mut impl Pane, caption: &str, icon: &str) {
    menu.menuline(kw! {caption: caption, icon: icon, checked: format!("^.selected:={{}} === '{caption}'"), action: format!("this.SET('.selected', '{caption}')")});
}
