from genro_bag import Bag
from gramlot import IndexPage, OptionsPane
from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage, IndexPage):
    title = "Repository workspace"
    navigation = Bag()
    left = None

    def command_bar(self, frame):
        for path, value in {".details": False, ".name": "Alex", ".branch": "main",
                            ".server": "git.example.org"}.items():
            frame.dataSetter(path, value, datapath=self.datapath)
        frame.top.menu(presentation="bar", slots="*,settings,details", datapath=self.datapath,
                       labelPosition="tooltip", aria_label="Workspace")

    def slot_settings(self, bar):
        bar.menuline(caption="Settings", icon="settings", checked="^.settingsOpen",
                     action="gramlot_index.indexToggleSettings")

    def slot_details(self, bar):
        bar.menuline(caption="Details", icon="panel-right", checked="^.details",
                     action="this.SET('.details', !this.GET('.details'))")

    def center(self, pane):
        preview = pane.groupBox(lbl="Repository profile", margin="1rem")
        preview.p("Open Settings to change the profile. Open Details to see the connection.")
        fields = preview.formlet(columns=1)
        fields.div("^.name", lbl="Display name")
        fields.div("^.branch", lbl="Default branch")
        fields.div("^.model", lbl="Model")

    def right(self, pane):
        pane.set_attr(dict(width="14rem", hidden="^.details:=!{}", padding="1rem"))
        details = OptionsPane(pane, datapath="connectionPreview", title="Connection details")
        fields = details.section("connection", "Connection").formlet(columns=1)
        fields.div("^index.server", lbl="Server")
        fields.div("^index.proxy", lbl="Proxy host")
        details.section("branch", "Branch").div("^index.branch", lbl="Default branch")

    def settings(self, options):
        options.section("general", "General").formlet().textbox(
            lbl="Display name", value="^.name", live=True)
        options.section("connections", "Connections").formlet().textbox(
            lbl="Server", value="^.server", live=True)
        options.section("connections.proxy", "Proxy").formlet().textbox(
            lbl="Proxy host", value="^.proxy", live=True)
        options.section("llm", "LLM").formlet().textbox(lbl="Model", value="^.model", live=True)
        options.section("repository", "Repository").formlet().textbox(
            lbl="Default branch", value="^.branch", live=True)
