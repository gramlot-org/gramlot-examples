import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {

    main(root) {
        const pane = root.contentPane({datapath: "toolbar"});
        const tabs = pane.tabContainer({height: "28rem"});
        this.placement(tabs.contentPane({title: "Placement", pageName: "placement"}));
        this.spacing(tabs.contentPane({title: "Spacing and widgets", pageName: "spacing"}));
        this.overflow(tabs.contentPane({title: "Responsive submenus", pageName: "overflow"}));
        pane.p("^.selected", {mask: "Last command: {}", role: "status"});
    }

    placement(pane) {
        const controls = pane.formlet({columns: 2});
        controls.filteringSelect({lbl: "First toolbar", value: "^.first", values: "top:Top,bottom:Bottom,left:Left,right:Right"});
        controls.filteringSelect({lbl: "Second toolbar", value: "^.second", values: "top:Top,bottom:Bottom,left:Left,right:Right"});
        controls.radioButtonText({lbl: "Command labels", value: "^.labels", cols: 3, values: "tooltip:Tooltip,beside:Beside,below:Below"});
        const frame = pane.framePane({height: "15rem"});
        const first = frame.menu({region: "^.first", presentation: "bar", aria_label: "Documents", class: "gramlot-toolbar-graphite", labelPosition: "^.labels"});
        this.command(first, "Open", "open");
        this.command(first, "Save", "save");
        const second = frame.menu({region: "^.second", presentation: "bar", aria_label: "Navigation", class: "gramlot-toolbar-graphite", labelPosition: "^.labels"});
        this.command(second, "Home", "home");
        const tools = second.menuline({caption: "Tools", icon: "settings"}).menu();
        this.command(tools, "Settings", "settings");
        frame.contentPane({region: "center"}).p("^.selected", {mask: "Workspace: {}"});
    }

    spacing(pane) {
        const frame = pane.framePane({height: "16rem"});
        const bar = frame.menu({region: "top", presentation: "bar", aria_label: "Document tools", class: "gramlot-toolbar-graphite", labelPosition: "tooltip"});
        this.command(bar, "New", "new");
        bar.menuline("-");
        this.command(bar, "Open", "open");
        bar.spacer({size: 16});
        this.command(bar, "Save", "save");
        bar.spacer({flex: 1});
        const slot = bar.menuline({group: true});
        slot.textbox({value: "^.query", live: true, lbl: "Find", variant: "search", id: "toolbar-search"});
        frame.contentPane({region: "center"}).p("^.query", {mask: "Search: {}", id: "query-result"});
    }

    overflow(pane) {
        const form = pane.formlet({columns: 1});
        form.horizontalSlider({lbl: "Available width", value: "^.width", min: 140, max: 760, step: 10, live: true, showValue: true});
        const frame = pane.framePane({width: "^.width:={} + 'px'", max_width: "100%", height: "14rem"});
        const bar = frame.menu({region: "top", presentation: "bar", aria_label: "Responsive commands", class: "gramlot-toolbar-graphite", labelPosition: "beside"});
        const files = bar.menuline({caption: "Files", icon: "folder", expandInBar: 10}).menu();
        this.command(files, "Open", "open");
        this.command(files, "Save", "save");
        this.command(files, "Print", "print");
        const editing = bar.menuline({caption: "Editing", icon: "edit", expandInBar: 20}).menu();
        this.command(editing, "Copy", "copy");
        this.command(editing, "Cut", "cut");
        this.command(editing, "Paste", "paste");
        frame.contentPane({region: "center"}).p("^.selected", {mask: "Selected: {}"});
    }

    command(menu, caption, icon) {
        menu.menuline({caption: caption, icon: icon, checked: `^.selected:={} === '${caption}'`, action: `this.SET('.selected', '${caption}')`});
    }
}
