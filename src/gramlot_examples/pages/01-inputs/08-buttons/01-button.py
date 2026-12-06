from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    devices = ("desktop", "tablet", "phone")

    def main(self, root):
        tabs = root.tabContainer(height="min(38rem, 70vh)", tabMode="underline")
        self.commands(tabs.contentPane(title="Actions and timing", pageName="commands", datapath="commands", padding="12px", class_="example-page stack"))
        self.toggle(tabs.contentPane(title="Toggle", pageName="toggle", datapath="toggle", padding="12px", class_="example-page stack"))
        self.dropdown(tabs.contentPane(title="Dropdown", pageName="dropdown", datapath="export", padding="12px", class_="example-page stack"))

    def commands(self, page):
        actions = page.formlet(columns=2, max_width="32rem")
        actions.button("Add one", id="command-add", icon="new",
                       disabled="^.paused", action="this.SET('.total', this.GET('.total') + 1)")
        actions.toggleButton("Pause counting", id="command-pause", value="^.paused")

        choices = actions.dropDownButton("Add five", id="command-more", disabled="^.paused",
                                         action="this.SET('.total', this.GET('.total') + 5)")
        menu = choices.menu()
        menu.menuline(id="command-ten", caption="Add ten", code="ten",
                      action="this.SET('.total', this.GET('.total') + 10)")
        actions.div("^.total", lbl="Total", id="command-total")

        actions.button("Confirm action", id="command-confirm", icon="confirm",
                       ask="Run this command?", action="this.SET('.result', 'Confirmed')")
        actions.button("Delayed command", id="command-delay", _delay=300,
                       action="this.SET('.result', 'Delayed: ' + _counter)")
        actions.html_button("Plain HTML", type="button", id="command-native", width="fit-content",
                            connect_onclick="this.SET('.result', 'Explicit HTML event')")
        page.p("^.result", id="command-result")

    def toggle(self, main_content):
        fields = main_content.formlet(columns=1, max_width="26rem", lbl_position="L")
        fields.toggleButton("Enabled", id="toggle-command", value="^.enabled", readonly="^.readonly", disabled="^.disabled", action="this.SET('.result', this.GET('.enabled') ? 'Enabled' : 'Disabled')", default=False)
        fields.checkbox(value="^.enabled", lbl="Same Data", id="toggle-checkbox")
        fields.checkbox(value="^.readonly", lbl="Read only", default=False)
        fields.checkbox(value="^.disabled", lbl="Disabled", default=False)
        main_content.p("^.result", id="toggle-result")

    def dropdown(self, main_content):
        actions = main_content.div(class_="card stack", max_width="26rem")
        dropdown = actions.dropDownButton("Export", id="export-command", icon="download", persist=True, action="this.SET('.result', 'Default export')")
        menu = dropdown.menu()
        menu.menuline(caption="Export CSV", code="csv", id="export-csv", action="this.SET('.result', 'CSV export')")
        menu.menuline(caption="Export PDF", code="pdf", id="export-pdf", action="this.SET('.result', 'PDF export')")
        menu.menuline("-")
        menu.menuline(caption="Unavailable", code="unavailable", disabled=True, action="this.SET('.result', 'Unavailable')")
        main_content.p("^.result", id="dropdown-result")
