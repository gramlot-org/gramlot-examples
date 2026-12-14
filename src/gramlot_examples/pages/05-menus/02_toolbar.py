from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        pane = root.contentPane(datapath="toolbar")
        tabs = pane.tabContainer(height="28rem")
        self.placement(tabs.contentPane(title="Placement", pageName="placement"))
        self.spacing(tabs.contentPane(title="Spacing and widgets", pageName="spacing"))
        self.overflow(tabs.contentPane(title="Responsive submenus", pageName="overflow"))
        pane.p("^.selected", mask="Last command: {}", role="status")

    def placement(self, pane):
        controls = pane.formlet(columns=2)
        controls.filteringSelect(lbl="First toolbar", value="^.first",
                                 values="top:Top,bottom:Bottom,left:Left,right:Right")
        controls.filteringSelect(lbl="Second toolbar", value="^.second",
                                 values="top:Top,bottom:Bottom,left:Left,right:Right")
        controls.radioButtonText(lbl="Command labels", value="^.labels", cols=3,
                                 values="tooltip:Tooltip,beside:Beside,below:Below")
        frame = pane.framePane(height="15rem")
        first = frame.menu(region="^.first", presentation="bar", aria_label="Documents",
                           class_="gramlot-toolbar-graphite", labelPosition="^.labels")
        self.command(first, "Open", "open")
        self.command(first, "Save", "save")
        second = frame.menu(region="^.second", presentation="bar", aria_label="Navigation",
                            class_="gramlot-toolbar-graphite", labelPosition="^.labels")
        self.command(second, "Home", "home")
        tools = second.menuline(caption="Tools", icon="settings").menu()
        self.command(tools, "Settings", "settings")
        frame.contentPane(region="center").p("^.selected", mask="Workspace: {}")

    def spacing(self, pane):
        frame = pane.framePane(height="16rem")
        bar = frame.menu(region="top", presentation="bar", aria_label="Document tools",
                         class_="gramlot-toolbar-graphite", labelPosition="tooltip")
        self.command(bar, "New", "new")
        bar.menuline("-")
        self.command(bar, "Open", "open")
        bar.spacer(size=16)
        self.command(bar, "Save", "save")
        bar.spacer(flex=1)
        slot = bar.menuline(group=True)
        slot.textbox(value="^.query", live=True, lbl="Find", variant="search", id="toolbar-search")
        frame.contentPane(region="center").p("^.query", mask="Search: {}", id="query-result")

    def overflow(self, pane):
        form = pane.formlet(columns=1)
        form.horizontalSlider(lbl="Available width", value="^.width", min=140, max=760,
                              step=10, live=True, showValue=True)
        frame = pane.framePane(width="^.width:={} + 'px'", max_width="100%", height="14rem")
        bar = frame.menu(region="top", presentation="bar", aria_label="Responsive commands",
                         class_="gramlot-toolbar-graphite", labelPosition="beside")
        files = bar.menuline(caption="Files", icon="folder", expandInBar=10).menu()
        self.command(files, "Open", "open")
        self.command(files, "Save", "save")
        self.command(files, "Print", "print")
        editing = bar.menuline(caption="Editing", icon="edit", expandInBar=20).menu()
        self.command(editing, "Copy", "copy")
        self.command(editing, "Cut", "cut")
        self.command(editing, "Paste", "paste")
        frame.contentPane(region="center").p("^.selected", mask="Selected: {}")

    def command(self, menu, caption, icon):
        menu.menuline(caption=caption, icon=icon, checked=f"^.selected:={{}} === '{caption}'",
                      action=f"this.SET('.selected', '{caption}')")
