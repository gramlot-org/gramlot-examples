from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        pane = root.contentPane(datapath="document")
        tabs = pane.tabContainer(height="25rem")
        self.opening(tabs.contentPane(title="Open a menu", pageName="opening"))
        self.hierarchy(tabs.contentPane(title="Menu hierarchy", pageName="hierarchy"))
        self.states(tabs.contentPane(title="Command states", pageName="states"))
        pane.p("^.result", role="status", mask="Last command: {}")

    def opening(self, pane):
        plain = pane.contentPane(lbl="Click", tabindex=0, padding="12px", id="popup-document")
        plain.p("Open document commands")
        self.commands(plain.menu(modifiers="*", id="popup-menu"))
        context = pane.contentPane(lbl="Right-click or Shift+F10", tabindex=0, padding="12px", id="context-document")
        context.p("Open the context menu")
        self.commands(context.menu(id="context-menu"))
        modified = pane.contentPane(lbl="Shift+click", tabindex=0, padding="12px")
        modified.p("Open with a modifier")
        self.commands(modified.menu(modifiers="Shift"))

    def hierarchy(self, pane):
        frame = pane.framePane(height="100%")
        bar = frame.menu(region="top", presentation="bar", aria_label="Document menu")
        file_menu = bar.menuline(caption="File", id="file-menu-trigger").menu(id="file-popup")
        self.commands(file_menu)
        export_menu = file_menu.menuline(caption="Export", icon="export").menu()
        export_menu.menuline(caption="PDF", action="this.SET('.result', 'PDF')")
        image = export_menu.menuline(caption="Image").menu()
        image.menuline(caption="PNG", action="this.SET('.result', 'PNG')")
        view = bar.menuline(caption="View").menu()
        self.details(view)
        frame.contentPane(region="center").p("Document preview", hidden="^.details:=!{}")

    def states(self, pane):
        form = pane.formlet(columns=1)
        form.checkbox(label="Lock document", value="^.locked")
        form.checkbox(label="Hide Copy", value="^.hidden")
        form.checkbox(label="Show details", value="^.details")
        bar = pane.menu(presentation="bar", id="states-toolbar", aria_label="Document commands")
        self.commands(bar)
        pane.p("Document details", hidden="^.details:=!{}", id="states-details")

    def commands(self, menu):
        menu.menuline(caption="Save", icon="save", disabled="^.locked", action="this.SET('.result', 'Saved')")
        menu.menuline(caption="Copy", icon="copy", hidden="^.hidden", action="this.SET('.result', 'Copied')")
        menu.menuline("-")
        self.details(menu)

    def details(self, menu):
        menu.menuline(caption="Details", icon="eye", checked="^.details",
                      action="this.SET('.details', !this.GET('.details'))")
