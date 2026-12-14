from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    def main(self, root):
        main_content = root.main(padding="20px", max_width="900px", margin="auto")
        main_content.button("Open floating editor", action="this.SET('editor.open', true)", id="open-editor")
        main_content.textbox(lbl="Background note", value="^editor.background", live=True, id="background-note")
        main_content.p("^editor.background", role="status", id="background-result")
        self.saved_document(main_content)
        window = root.floatingPane(title="Floating document editor", open="^editor.open", beforeClose="discardOnClose",
                             form=True, datapath="editor.draft",
                             movable=True, resizable=True, collapsible=True, collapsed="^editor.collapsed",
                             maximizable=True, maximized="^editor.maximized", width="620px", height="380px",
                             id="editor-window")
        frame = window.frame
        self.side_tools(frame)
        self.top_toolbar(frame)
        self.draft_fields(frame)
        self.footer(frame)

    def saved_document(self, main_content):
        summary = main_content.section(margin_top="20px", padding="16px", border="1px solid var(--gramlot-border-control)", border_radius="8px")
        summary.h2("Saved document")
        summary.h3("^editor.saved.title", id="saved-title")
        summary.p("^editor.saved.author", id="saved-author")
        summary.p("^editor.saved.notes", id="saved-notes", white_space="pre-wrap")
        main_content.p("^editor.notice", role="status", id="editor-result")

    def side_tools(self, frame):
        frame.left.set_attr(dict(width="44px", background="var(--gramlot-surface-subtle)", border_right="1px solid var(--gramlot-border)"))
        tools = frame.left.menu(presentation="bar", orientation="vertical", labelPosition="tooltip", icon_size=20)
        tools.menuline("documenti:toggleDetails", caption="Details", checked="^editor.details")
        tools.menuline("documenti:undo", caption="Reset draft", parameters=dict(close=False))
        tools.spacer(flex=1)
        tools.menuline("documenti:save")

    def top_toolbar(self, frame):
        toolbar = frame.top.menu(presentation="bar", padding="2px 6px", icon_size=18, background="var(--gramlot-surface-subtle)", border_bottom="1px solid var(--gramlot-border-control)", id="editor-toolbar")
        self.draft_commands(toolbar)
        toolbar.spacer(flex=1)
        commands = toolbar.menuline(caption="Document").menu()
        self.draft_commands(commands)

    def draft_commands(self, menu):
        menu.menuline("documenti:undo", caption="Reset draft", parameters=dict(close=False))
        menu.menuline("documenti:toggleDetails", caption="Details", checked="^editor.details")

    def draft_fields(self, frame):
        center = frame.center.contentPane(frameTarget=True, node_label="document_editor", padding="var(--gramlot-space-4)", overflow="auto",
                                          selfsubscribe_save="save", selfsubscribe_undo="undo",
                                          selfsubscribe_toggleDetails="toggleDetails")
        fields = center.formlet(columns=1)
        fields.textbox(lbl="Title (required)", value="^.title", validate_notnull=True,
                       validate_regex=r"\S", validate_regex_error="Enter a title.", id="editor-title")
        fields.textBoxArea(lbl="Notes", value="^.notes", rows=4, id="editor-notes")
        fields.textbox(lbl="Author", value="^.author", hidden="^editor.details:=!{}", id="editor-author")

    def footer(self, frame):
        footer = frame.bottom.menu(presentation="bar", padding="2px 8px", icon_size=18, background="var(--gramlot-surface-subtle)", border_top="1px solid var(--gramlot-border-control)", id="editor-footer")
        footer.spacer(flex=1)
        actions = footer.menuline(group=True)
        actions.menuline("documenti:undo", caption="Cancel", parameters=dict(close=True), id="editor-cancel")
        actions.menuline("documenti:save", caption="Save", id="editor-save")
