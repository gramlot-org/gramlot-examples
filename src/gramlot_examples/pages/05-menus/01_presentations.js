import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {

    main(root) {
        const pane = root.contentPane({datapath: "document"});
        const tabs = pane.tabContainer({height: "25rem"});
        this.opening(tabs.contentPane({title: "Open a menu", pageName: "opening"}));
        this.hierarchy(tabs.contentPane({title: "Menu hierarchy", pageName: "hierarchy"}));
        this.states(tabs.contentPane({title: "Command states", pageName: "states"}));
        pane.p("^.result", {role: "status", mask: "Last command: {}"});
    }

    opening(pane) {
        const plain = pane.contentPane({lbl: "Click", tabindex: 0, padding: "12px", id: "popup-document"});
        plain.p("Open document commands");
        this.commands(plain.menu({modifiers: "*", id: "popup-menu"}));
        const context = pane.contentPane({lbl: "Right-click or Shift+F10", tabindex: 0, padding: "12px", id: "context-document"});
        context.p("Open the context menu");
        this.commands(context.menu({id: "context-menu"}));
        const modified = pane.contentPane({lbl: "Shift+click", tabindex: 0, padding: "12px"});
        modified.p("Open with a modifier");
        this.commands(modified.menu({modifiers: "Shift"}));
    }

    hierarchy(pane) {
        const frame = pane.framePane({height: "100%"});
        const bar = frame.menu({region: "top", presentation: "bar", aria_label: "Document menu"});
        const file_menu = bar.menuline({caption: "File", id: "file-menu-trigger"}).menu({id: "file-popup"});
        this.commands(file_menu);
        const exportMenu = file_menu.menuline({caption: "Export", icon: "export"}).menu();
        exportMenu.menuline({caption: "PDF", action: "this.SET('.result', 'PDF')"});
        const image = exportMenu.menuline({caption: "Image"}).menu();
        image.menuline({caption: "PNG", action: "this.SET('.result', 'PNG')"});
        const view = bar.menuline({caption: "View"}).menu();
        this.details(view);
        frame.contentPane({region: "center"}).p("Document preview", {hidden: "^.details:=!{}"});
    }

    states(pane) {
        const form = pane.formlet({columns: 1});
        form.checkbox({label: "Lock document", value: "^.locked"});
        form.checkbox({label: "Hide Copy", value: "^.hidden"});
        form.checkbox({label: "Show details", value: "^.details"});
        const bar = pane.menu({presentation: "bar", id: "states-toolbar", aria_label: "Document commands"});
        this.commands(bar);
        pane.p("Document details", {hidden: "^.details:=!{}", id: "states-details"});
    }

    commands(menu) {
        menu.menuline({caption: "Save", icon: "save", disabled: "^.locked", action: "this.SET('.result', 'Saved')"});
        menu.menuline({caption: "Copy", icon: "copy", hidden: "^.hidden", action: "this.SET('.result', 'Copied')"});
        menu.menuline("-");
        this.details(menu);
    }

    details(menu) {
        menu.menuline({caption: "Details", icon: "eye", checked: "^.details", action: "this.SET('.details', !this.GET('.details'))"});
    }
}
