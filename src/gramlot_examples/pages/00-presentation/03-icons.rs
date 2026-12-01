use gramlot_rust_server::{kw, recipe::{El, Pane}};

const FAMILIES: &[(&str, &str)] = &[
    ("Documents", "new document open folder save archive attachment bookmark book print"),
    ("Editing", "edit copy cut paste duplicate delete undo redo confirm cancel"),
    ("Navigation", "applications home navigation panel-top panel-bottom panel-right panel-left first previous next last expand collapse detach pin"),
    ("Data and views", "database table tree chart columns layers list group filter search sort-ascending sort-descending"),
    ("Transfer and communication", "import export upload download link chat send"),
    ("Playback and scale", "play pause stop zoom-in zoom-out"),
    ("Workspace", "eye inspector settings palette refresh user lock unlock logout help info warning calendar clock code"),
];

fn bar_key(name: &str) -> String {
    name.to_lowercase().replace(' ', "_")
}

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut tabs = page.tabContainer(kw!{datapath:"catalogue", height:"100dvh"});
    shared_icon(&mut tabs.contentPane(kw!{title:"Use an icon", pageName:"usage", padding:"12px"}));
    catalogue(&mut tabs.contentPane(kw!{title:"Catalogue", pageName:"catalogue"}));
    page
}

fn shared_icon(pane: &mut impl Pane) {
    let mut bar = pane.menu(kw!{presentation:"bar", aria_label:"Views", labelPosition:"tooltip",
        class:"gramlot-toolbar-graphite"});
    for (key, caption) in [("table", "Table"), ("tree", "Tree"), ("chart", "Chart")] {
        choice(&mut bar, key, caption);
    }
    let mut form = pane.formlet(kw!{columns:1, max_width:"24rem"});
    form.horizontalSlider(kw!{lbl:"Icon size (px)", value:"^.size", min:12, max:40, step:1, live:true});
    form.colorpicker(kw!{lbl:"Stroke", value:"^.stroke"});
    form.horizontalSlider(kw!{lbl:"Opacity", value:"^.opacity", min:0, max:1, step:0.05, live:true});

    let mut preview = pane.contentPane(kw!{icon_size:"^.size", icon_color:"^.stroke", icon_opacity:"^.opacity"});
    preview.h3(kw!{icon:"^.selected"}).set_text("Selected view");
    preview.button(kw!{icon:"^.selected", action:"this.SET('.used', this.GET('.selected'))"}).set_text("Use this view");
    preview.p(kw!{mask:"View in use: {}", role:"status"}).set_text("^.used");
}

fn catalogue(pane: &mut impl Pane) {
    let mut frame = pane.framePane(kw!{height:"100%"});
    let mut content = frame.contentPane(kw!{region:"center", overflow:"auto", height:"100%", padding:"12px 16px"});
    let bars = std::iter::once(("Responsive submenus", "")).chain(FAMILIES.iter().copied());
    let choices = bars.clone().map(|(name, _)| format!(".bars.{}:{name}", bar_key(name))).collect::<Vec<_>>().join(",");
    settings(&mut content, choices);
    let mut canvas = content.contentPane(kw!{style:"^.zoom:zoom: {}%"});
    let mut preview = canvas.framePane(kw!{height:"max(39rem, 65dvh)", icon_color:"^.stroke", icon_opacity:"^.opacity"});
    for (name, keys) in bars {
        let position = format!("^.bars.{}.position", bar_key(name));
        let label = format!("{position}:={{}} === 'center' ? '{name}' : ''");
        let mut bar = preview.menu(kw!{presentation:"bar", region:position, aria_label:name, lbl:label,
            labelPosition:"^.labels", showTooltip:"^.hover", icon_size:"^.height:={} - 10",
            padding:"1px 4px", class:"gramlot-toolbar-graphite"});
        if name == "Responsive submenus" {
            responsive(&mut bar);
        } else {
            commands(&mut bar, name, keys);
        }
    }
    let mut footer = frame.contentPane(kw!{region:"bottom"});
    let mut status = footer.menu(kw!{presentation:"bar", aria_label:"Selected icon"});
    let mut zoom = status.menuline(kw!{caption:"^.zoom:{}%", icon:"search", tooltip:"Zoom"});
    zoom.menu(kw!{}).contentPane(kw!{padding:"0.5rem 2.5rem 0.5rem 0.5rem"}).verticalSlider(
        kw!{lbl:"Zoom (%)", value:"^.zoom", min:50, max:150, step:1, thin:true, showValue:true, autofocus:true, live:true});
    status.menuline(kw!{}).set_text("-");
    status.menuline(kw!{group:true})
        .span(kw!{mask:"Selected icon: {}", role:"status"}).set_text("^.selected");
}

fn settings(pane: &mut impl Pane, choices: String) {
    let mut form = pane.formlet(kw!{columns:3, max_width:"60rem"});
    form.filteringSelect(kw!{lbl:"Toolbar", value:"^.editingBar", values:choices});
    form.contentPane(kw!{datapath:"^.editingBar"}).filteringSelect(
        kw!{lbl:"Position", value:"^.position", values:"center:Center,top:Top,bottom:Bottom,left:Left,right:Right"});
    form.radioButtonText(kw!{lbl:"Desktop height (px)", value:"^.height", values:"24,28,32,36,40", cols:5});
    form.radioButtonText(kw!{lbl:"Labels", value:"^.labels", values:"tooltip:Icons,below:Below", cols:2});
    form.checkbox(kw!{lbl:"Show names on hover", value:"^.hover"});
    form.colorpicker(kw!{lbl:"Icon stroke", value:"^.stroke"});
    form.horizontalSlider(kw!{lbl:"Icon and label opacity", value:"^.opacity", min:0, max:1, step:0.05, live:true});
    form.horizontalSlider(kw!{lbl:"Problems badge", value:"^.problems", min:0, max:99, step:1, live:true});
}

fn responsive(bar: &mut impl Pane) {
    for (caption, key, family, priority) in [
        ("Transfer", "export", "Transfer and communication", 10), ("Editing", "edit", "Editing", 20),
    ] {
        let mut line = bar.menuline(kw!{caption:caption, icon:key, expandInBar:priority});
        let keys = FAMILIES.iter().find(|(name, _)| *name == family).unwrap().1;
        commands(&mut line.menu(kw!{}), family, keys);
    }
    choice(bar, "open", "Open");
    choice(bar, "save", "Save");
}

fn commands(bar: &mut impl Pane, family: &str, keys: &str) {
    for key in keys.split_whitespace() {
        if family == "Documents" {
            match key {
                "open" => bar.menuline(kw!{}).set_text("-"),
                "save" => { bar.spacer(kw!{size:16}); },
                "print" => { bar.spacer(kw!{flex:1}); },
                _ => {}
            }
        }
        match key {
            "new" | "navigation" => {
                let (caption, children) = if key == "new" {
                    ("New", [("document", "New document"), ("folder", "New folder")])
                } else {
                    ("Navigate", [("first", "First page"), ("last", "Last page")])
                };
                let mut line = bar.menuline(kw!{caption:caption, icon:key});
                let mut popup = line.menu(kw!{});
                for (child, label) in children { choice(&mut popup, child, label); }
            },
            "warning" => choice(bar, key, "Problems"),
            _ => choice(bar, key, key),
        }
    }
}

fn choice(menu: &mut impl Pane, key: &str, caption: &str) {
    let mut attrs = kw!{caption:caption, icon:key,
        checked:format!("^.selected:={{}} === '{key}'"), action:format!("this.SET('.selected', '{key}')")};
    if key == "warning" {
        attrs.extend(kw!{icon_color:"var(--gramlot-error)", badge:"^.problems"});
    }
    menu.menuline(attrs);
}
