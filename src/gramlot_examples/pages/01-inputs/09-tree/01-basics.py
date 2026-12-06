from gramlot_examples.gallery import GalleryPage


class Page(GalleryPage):
    devices = ("desktop", "tablet", "phone")

    def main(self, root):
        tabs = root.tabContainer(height="min(38rem, 70vh)", tabMode="underline")
        self.navigation(tabs.contentPane(title="Navigation", pageName="navigation", datapath="treeDemo", padding="12px", class_="example-page stack"))
        self.styles(tabs.contentPane(title="Row styles", pageName="styles", datapath="treeStyle", padding="12px", class_="example-page stack"))
        self.labels(tabs.contentPane(title="Labels and icons", pageName="labels", datapath="treeLabels", padding="12px", class_="example-page stack"))
        self.drag(tabs.contentPane(title="Drag and drop", pageName="drag", datapath="treeDrag", padding="12px", class_="example-page stack"))
        self.checks(tabs.contentPane(title="Checkboxes", pageName="checks", datapath="checks", padding="12px", class_="example-page stack"))
        self.row_actions(tabs.contentPane(title="Row actions", pageName="row_actions", datapath="rowActionsDemo", padding="12px", class_="example-page stack"))

    def navigation(self, main_content):
        main_content.checkbox(value="^.hideValues", lbl="Hide scalar values", id="tree-hide-values", default=False)
        main_content.tree(storepath=".nodes", hideValues="^.hideValues", labelAttribute="caption", selectedPath="^.selection",
                  id="example-tree", class_="example-bag-tree")
        main_content.code("^.selection", lbl="Selected path", id="tree-selected-path")
        actions = main_content.formlet(columns=3, col_min_width="8rem")
        actions.button("Select notes", id="tree-select-notes", action="this.SET('.selection', 'documents.notes')")
        actions.button("Add document", id="tree-add", action="this.SET('.nodes.documents.new_document', 'New text')")
        actions.button("Rename notes", id="tree-rename", action="this.SET('.nodes.documents.notes?caption', 'Meeting notes')")

    def styles(self, main_content):
        main_content.tree(storepath=".nodes", labelAttribute="caption", hideValues=True,
                  selectedPath="^.selection", selectedLabelClass="caption-selected",
                  id="styled-tree", class_="styled-tree")
        main_content.code("^.selection", lbl="Selected path", id="styled-selection")
        main_content.button("Rename notes", id="styled-rename", action="this.SET('.nodes.documents.notes?caption', 'Updated notes')")

    def labels(self, main_content):
        main_content.h2("labelCb: computed text")
        main_content.tree(storepath=".nodes", hideValues=True, labelCb="plainCaption", id="text-callback-tree", class_="callback-tree")
        main_content.h2("getLabel: explicit text or HTML")
        main_content.tree(storepath=".nodes", hideValues=True, labelAttribute="caption", getLabel="richCaption",
                  getIconClass="rowIcon", getLabelClass="rowClass", selectedLabelClass="selected-caption",
                  selectedPath="^.selection", id="rich-callback-tree", class_="callback-tree")
        main_content.button("Toggle rich Documents", id="toggle-rich", action="this.SET('.nodes.documents?rich', !this.GET('.nodes.documents?rich'))")
        main_content.code("^.selection", lbl="Selected path", id="callback-selection")

    def drag(self, main_content):
        columns = main_content.formlet(columns=2, col_min_width="13rem")
        origin = columns.contentPane()
        origin.h2("Documents")
        origin.tree(storepath=".documents", hideValues=True, labelAttribute="caption", draggable=True,
                    dragTags="document", effectAllowed="copy", onDrag="prepareDocument", onDragEnd="dragFinished", id="drag-documents")
        target = columns.contentPane()
        target.h2("Folders")
        target.tree(storepath=".folders", hideValues=True, labelAttribute="caption", dropTargetCb="acceptDocument",
                    dropTypes="app/document", dropTags="document", dropEffect="copy", onDrop="copyDocument", id="drop-folders")
        main_content.p("^.lastDrop", id="last-drop")
        main_content.p("^.lastEnd", id="last-drag-end")

    def checks(self, main_content):
        main_content.tree(storepath=".nodes", checkedPaths="^.checked", checkChildren=True,
                  labelAttribute="caption", hideValues=True, id="checkbox-tree")
        main_content.button("Clear checks", action="this.SET('.checked', '')")
        main_content.div("Checked paths", class_="muted")
        main_content.code("^.checked", id="checked-paths")

    def row_actions(self, content):
        content.h2("Act on a row without selecting it")
        tree = content.tree(
            storepath=".nodes",
            labelAttribute="caption",
            hideValues=True,
            selectedPath="^.selected",
            id="row-actions-tree",
            class_="row-actions-demo-tree",
        )
        actions = tree.rowActions(position="end", actionState="presentRowAction")
        actions.button(
            icon="info", rowAction="inspect", action="inspectRow", id="inspect-row"
        )
        more = actions.dropDownButton("More", action="inspectRow", id="row-more")
        more.menu().menuline(caption="Record row path", code="record").dataController(
            func="recordRow"
        )

        results = content.formlet(columns=3, col_min_width="10rem")
        results.code("^.selected", lbl="Selected path", id="selected-row-path")
        results.code("^.acted", lbl="Last acted-on path", id="acted-row-path")
        results.div("^.message", lbl="Last action", id="row-action-message")
